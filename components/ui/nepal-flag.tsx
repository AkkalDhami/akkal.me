"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type RGB = [number, number, number]
type Peak = { x: number; w: number; h: number; p: number }
type Layer = {
  base: number // ridge baseline, as a fraction of the height
  amp: number // how far the ridge noise can rise above the baseline
  f: number // ridge frequency across the width
  off: number
  peaks?: Peak[] // named summits stacked on top of the noise
  rock: [RGB, RGB] // [shade, lit]
  snow: [RGB, RGB]
  sd: number // snow depth
  haze: number // atmospheric haze, far layers are hazier
}

// far to near: a faint range, the hero range, and the dark ridge in front
const LAYERS: Layer[] = [
  {
    base: 0.6,
    amp: 0.24,
    f: 4,
    off: 3,
    rock: [
      [150, 176, 208],
      [182, 206, 232],
    ],
    snow: [
      [214, 227, 242],
      [255, 255, 255],
    ],
    sd: 0.14,
    haze: 0.62,
  },
  {
    // Lhotse and Everest
    base: 0.76,
    amp: 0.3,
    f: 2.2,
    off: 40,
    peaks: [
      { x: 0.5, w: 0.14, h: 0.14, p: 1.15 },
      { x: 0.68, w: 0.17, h: 0.26, p: 1.05 },
    ],
    rock: [
      [44, 54, 78],
      [118, 134, 164],
    ],
    snow: [
      [160, 182, 214],
      [255, 255, 255],
    ],
    sd: 0.34,
    haze: 0.26,
  },
  {
    base: 0.9,
    amp: 0.24,
    f: 3,
    off: 80,
    rock: [
      [22, 27, 40],
      [72, 84, 106],
    ],
    snow: [
      [140, 160, 190],
      [244, 249, 255],
    ],
    sd: 0.1,
    haze: 0.05,
  },
]
const HERO = 1 // layer holding the named summits
const EVEREST = 1 // index of Everest in that layer's peaks, it gets the plume

const HZ: RGB = [196, 224, 246]
const MAX_DPR = 3 // the flag and pole render at up to 3x, so zooming stays sharp
const MOUNTAIN_DPR = 2 // soft, noisy scenery does not need more
const TEXTURE_SCALE = 2 // the flag texture is supersampled and filtered down

const seed = (s: number) => () =>
  (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296
const rand = seed(11)
const P = Array.from({ length: 512 }, rand)
const vn = (x: number) => {
  const i = Math.floor(x)
  const f = x - i
  const u = f * f * (3 - 2 * f)
  const a = P[i & 511]
  const b = P[(i + 1) & 511]
  return a + (b - a) * u
}
// ridged noise: sharp crests instead of rolling hills
const ridge = (x: number, octaves: number) => {
  let s = 0,
    a = 1,
    f = 1,
    n = 0
  for (let i = 0; i < octaves; i++) {
    const v = 1 - Math.abs(vn(x * f + i * 31.7) * 2 - 1)
    s += v * v * a
    n += a
    a *= 0.5
    f *= 2.03
  }
  return s / n
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))

export type NepalFlagProps = React.ComponentProps<"div"> & {
  /** 1 is a steady breeze, 0 is calm, 2 is a gale */
  wind?: number
  /** moving the pointer over the scene makes a gust */
  interactive?: boolean
}

export function NepalFlag({
  className,
  wind = 1,
  interactive = true,
  ...props
}: NepalFlagProps) {
  const boxRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const windRef = React.useRef(wind)
  // eslint-disable-next-line react-hooks/refs
  windRef.current = wind

  React.useEffect(() => {
    const box = boxRef.current
    const cv = canvasRef.current
    const ctx = cv?.getContext("2d")
    if (!box || !cv || !ctx) return

    const mk = () => document.createElement("canvas")
    const bg = mk(),
      fgc = mk(),
      lay = mk(),
      tex = mk(),
      fl = mk(),
      cloud = mk(),
      pc = mk()
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches

    // W,H are device pixels of the visible canvas; MW,MH the (smaller) scenery canvases
    let W = 0,
      H = 0,
      MW = 0,
      MH = 0,
      dpr = 1
    let poleX = 0,
      poleLen = 0,
      poleW = 0,
      S = 0,
      amp = 0,
      margin = 0
    let poleDrawX = 0,
      poleDrawY = 0,
      flagTop = 0
    let gust = 0
    let clouds: { x: number; y: number; s: number; v: number; a: number }[] = []
    let raf = 0,
      last = 0,
      visible = true,
      ready = false

    const paint = (
      c: CanvasRenderingContext2D,
      o: Layer,
      w: number,
      h: number
    ) => {
      const ys = new Float32Array(w + 8)
      const reach = o.amp + Math.max(0, ...(o.peaks?.map((p) => p.h) ?? [0]))
      for (let x = 0; x < w + 8; x++) {
        const u = x / w
        let y = o.base * h - o.amp * h * ridge(u * o.f + o.off, 6)
        for (const p of o.peaks ?? []) {
          y -=
            p.h *
            h *
            Math.pow(Math.max(0, 1 - Math.abs(u - p.x) / p.w), p.p) *
            (0.8 + 0.4 * ridge(u * 28 + o.off, 3))
        }
        ys[x] = y
      }

      const lc = lay.getContext("2d")!
      const img = lc.createImageData(w, h)
      const d = img.data
      for (let x = 0; x < w; x++) {
        const y = ys[x]
        const sl = (ys[x + 3] - ys[Math.max(0, x - 3)]) / 6
        const lit = clamp(0.5 - sl * 0.6) // light comes from the upper left
        const hn = clamp((o.base * h - y) / (reach * h))
        for (let row = Math.max(0, Math.floor(y)); row < h; row++) {
          const dd = row - y
          // gullies run down the flank, perpendicular to the ridge line
          const uu = x + sl * dd
          const n =
            vn(uu * 0.045 + o.off) * 0.55 +
            vn(uu * 0.15 + o.off * 2) * 0.3 +
            vn(uu * 0.5 + o.off * 3) * 0.15
          // valley mist thickens toward the foot of each range
          const fog = clamp(o.haze + clamp(dd / (h * 0.55)) * 0.22)
          const snowDepth =
            o.sd * h * clamp((hn - 0.28) * 2.4) * (0.3 + 1.5 * n)
          let a: RGB, b: RGB, t: number
          if (dd < snowDepth) {
            a = o.snow[0]
            b = o.snow[1]
            t = clamp(lit * (0.55 + 0.6 * n) + 0.05)
          } else {
            a = o.rock[0]
            b = o.rock[1]
            t = clamp(
              lit *
                (0.55 + 0.9 * n) *
                (0.9 + 0.2 * vn(row * 0.08 + uu * 0.01 + o.off))
            )
          }
          const i = (row * w + x) * 4
          for (let k = 0; k < 3; k++) {
            const v = a[k] + (b[k] - a[k]) * t
            d[i + k] = v + (HZ[k] - v) * fog
          }
          d[i + 3] = (dd < 0 ? 1 + dd : 1) * 255 // antialiased ridge line
        }
      }
      lc.putImageData(img, 0, 0)
      c.drawImage(lay, 0, 0)
      return ys
    }

    const summit = (
      c: CanvasRenderingContext2D,
      w: number,
      h: number,
      px: number
    ) => {
      const ys = new Float32Array(w + 8)
      const sy = h * 0.86
      for (let x = 0; x < w + 8; x++) {
        const d = (x - px) / w
        const k = d < 0 ? 1.15 : 0.85
        ys[x] =
          sy +
          Math.pow(Math.abs(d), 0.8) * h * k * 0.9 +
          (vn(x * 0.012) - 0.5) * h * 0.05 +
          (vn(x * 0.06) - 0.5) * h * 0.014
      }
      const mixc = (a: RGB, b: RGB, t: number) =>
        `rgb(${a.map((v, i) => (v + (b[i] - v) * t) | 0)})`
      for (let x = 0; x < w; x++) {
        const y = ys[x]
        const sl = (ys[x + 3] - ys[Math.max(0, x - 3)]) / 6
        const lit = clamp(0.5 - sl * 0.5)
        c.fillStyle = mixc(
          [16, 19, 27],
          [84, 94, 114],
          lit * (0.85 + 0.3 * vn(x * 0.2))
        )
        c.fillRect(x, y, 1, h - y)
        const d =
          h *
          0.05 *
          clamp(1 - Math.abs(x - px) / (w * 0.17)) *
          (0.5 + vn(x * 0.04))
        if (d > 0.5) {
          c.fillStyle = mixc([138, 158, 190], [250, 252, 255], lit)
          c.fillRect(x, y, 1, d)
        }
      }
      return ys[Math.round(px)]
    }

    // the pole is drawn once at full resolution into its own small canvas
    const drawPole = () => {
      const r = poleW * 0.95
      const pad = Math.ceil(r * 1.2) + 2
      const len = poleLen + 4
      pc.width = Math.ceil(Math.max(poleW, 2 * r)) + 4
      pc.height = pad + len + 2
      const c = pc.getContext("2d")!
      const cx = pc.width / 2
      const g = c.createLinearGradient(cx - poleW / 2, 0, cx + poleW / 2, 0)
      g.addColorStop(0, "#f3f6fa")
      g.addColorStop(0.5, "#b5bdc9")
      g.addColorStop(1, "#6f7888")
      c.fillStyle = g
      c.fillRect(cx - poleW / 2, pad, poleW, len)
      const k = c.createRadialGradient(
        cx - r * 0.3,
        pad - r * 0.5,
        0,
        cx,
        pad - r * 0.2,
        r
      )
      k.addColorStop(0, "#fff")
      k.addColorStop(1, "#8d96a6")
      c.fillStyle = k
      c.beginPath()
      c.arc(cx, pad - r * 0.2, r, 0, 7)
      c.fill()
      poleDrawX = poleX - cx
    }

    // the flag is drawn flat in official proportions (hoist 1.375, width 1),
    // at 2x so it can be filtered down to clean, antialiased edges
    const drawTexture = () => {
      const ts = S * TEXTURE_SCALE
      const pad = 2
      tex.width = Math.ceil(ts) + 2 * pad
      tex.height = Math.ceil(1.375 * ts) + 2 * pad
      const t = tex.getContext("2d")!
      t.setTransform(ts, 0, 0, ts, pad, pad)
      const poly = () => {
        t.beginPath()
        t.moveTo(0, 0)
        t.lineTo(1, 0.6679)
        t.lineTo(0.2929, 0.6679)
        t.lineTo(1, 1.375)
        t.lineTo(0, 1.375)
        t.closePath()
      }
      poly()
      t.fillStyle = "#dc143c"
      t.fill()
      t.save()
      poly()
      t.clip()
      poly()
      t.lineWidth = 0.08
      t.strokeStyle = "#003893"
      t.lineJoin = "miter"
      t.miterLimit = 40
      t.stroke()
      t.restore()
      t.fillStyle = "#fff"
      const star = (
        cx: number,
        cy: number,
        n: number,
        ro: number,
        ri: number,
        s: number
      ) => {
        t.beginPath()
        for (let i = 0; i < 2 * n; i++) {
          const a = s + (i * Math.PI) / n
          const r = i % 2 ? ri : ro
          const px = cx + r * Math.cos(a)
          const py = cy - r * Math.sin(a)
          if (i) t.lineTo(px, py)
          else t.moveTo(px, py)
        }
        t.closePath()
        t.fill()
      }
      // upper emblem: crescent moon holding the rays of a half sun.
      // It sits clear of the notch edge, the moon never touches the border.
      t.save()
      t.beginPath()
      t.arc(0.275, 0.393, 0.182, 0, 7)
      t.clip()
      t.beginPath()
      t.rect(0, 0, 2, 2)
      t.moveTo(0.4605, 0.348)
      t.arc(0.275, 0.348, 0.1855, 0, 7)
      t.fill("evenodd")
      t.restore()
      t.save()
      t.beginPath()
      t.rect(0, 0, 2, 0.48)
      t.clip()
      star(0.275, 0.48, 16, 0.128, 0.085, Math.PI / 16)
      t.restore()
      t.beginPath()
      t.arc(0.275, 0.48, 0.075, 0, 7)
      t.fill()
      // lower emblem: twelve-pointed sun, centred in the lower pennant
      star(0.2929, 1.082, 12, 0.198, 0.122, Math.PI / 2)
    }

    const build = () => {
      const r = box.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      const w = Math.round(r.width * dpr)
      const h = Math.round(r.height * dpr)
      if (w < 8 || h < 8) return
      W = cv.width = w
      H = cv.height = h
      const k = Math.min(1, MOUNTAIN_DPR / dpr)
      MW = Math.max(8, Math.round(W * k))
      MH = Math.max(8, Math.round(H * k))
      bg.width = fgc.width = lay.width = MW
      bg.height = fgc.height = lay.height = MH

      poleX = W * (W < H ? 0.34 : 0.3)
      poleLen = H * 0.76
      poleW = Math.max(4, H * 0.009)
      S = Math.min(poleLen * 0.66, (W - poleX) * 0.9 * 1.375) / 1.375
      amp = S * 0.11
      margin = Math.ceil(amp * 2) + 4

      // sky
      const b = bg.getContext("2d")!
      let g = b.createLinearGradient(0, 0, 0, MH * 0.7)
      g.addColorStop(0, "#1c5db0")
      g.addColorStop(0.55, "#5aa2e0")
      g.addColorStop(1, "#c9e5f7")
      b.fillStyle = g
      b.fillRect(0, 0, MW, MH)
      g = b.createRadialGradient(
        MW * 0.78,
        MH * 0.2,
        0,
        MW * 0.78,
        MH * 0.2,
        MH * 0.6
      )
      g.addColorStop(0, "rgba(255,247,222,.65)")
      g.addColorStop(1, "rgba(255,247,222,0)")
      b.fillStyle = g
      b.fillRect(0, 0, MW, MH)

      // mountains
      let hero = new Float32Array(0)
      LAYERS.slice(0, 2).forEach((layer, i) => {
        const ys = paint(b, layer, MW, MH)
        if (i === HERO) hero = ys
      })

      // wind-blown snow streaming off the summit of Everest
      const ev = LAYERS[HERO].peaks![EVEREST]
      let sx = ev.x * MW
      let sy = MH
      for (let x = Math.round(sx - MW * 0.04); x < sx + MW * 0.04; x++) {
        if (hero[x] < sy) {
          sy = hero[x]
          sx = x
        }
      }
      b.save()
      b.translate(sx, sy + MH * 0.004)
      b.rotate(-0.1)
      b.scale(1, 0.14)
      for (let i = 0; i < 6; i++) {
        const rad = MH * 0.13 * (1 + i * 0.55)
        const px = i * MH * 0.07
        const kk = b.createRadialGradient(px, 0, 0, px, 0, rad)
        kk.addColorStop(0, `rgba(255,255,255,${0.6 - i * 0.08})`)
        kk.addColorStop(1, "rgba(255,255,255,0)")
        b.fillStyle = kk
        b.fillRect(px - rad, -rad, rad * 2, rad * 2)
      }
      b.restore()

      // foreground: near ridge and the rocky summit the pole stands on
      const c = fgc.getContext("2d")!
      c.clearRect(0, 0, MW, MH)
      paint(c, LAYERS[2], MW, MH)
      const base = (summit(c, MW, MH, (poleX * MW) / W) * H) / MH
      const top = base - poleLen
      drawPole()
      poleDrawY = top - Math.ceil(poleW * 0.95 * 1.2) - 2
      flagTop = top + poleLen * 0.03

      drawTexture()
      fl.width = Math.ceil(tex.width / TEXTURE_SCALE) + 4
      fl.height = Math.ceil(tex.height / TEXTURE_SCALE) + 2 * margin

      cloud.width = 420
      cloud.height = 150
      const q = cloud.getContext("2d")!
      ;[
        [90, 90, 60],
        [160, 70, 70],
        [240, 80, 65],
        [310, 95, 50],
        [200, 100, 80],
      ].forEach(([x, y, rad]) => {
        const kk = q.createRadialGradient(x, y, 0, x, y, rad)
        kk.addColorStop(0, "rgba(255,255,255,.7)")
        kk.addColorStop(1, "rgba(255,255,255,0)")
        q.fillStyle = kk
        q.fillRect(x - rad, y - rad, 2 * rad, 2 * rad)
      })
      const rr = seed(5)
      clouds = Array.from({ length: 6 }, () => ({
        x: rr() * W,
        y: H * (0.1 + 0.3 * rr()),
        s: ((0.6 + rr()) * H) / 700,
        v: (6 + 10 * rr()) * dpr,
        a: 0.3 + 0.35 * rr(),
      }))
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = "high"
      ready = true
    }

    const flag = (t: number) => {
      const f = fl.getContext("2d")!
      f.imageSmoothingEnabled = true
      f.imageSmoothingQuality = "high"
      f.clearRect(0, 0, fl.width, fl.height)
      const ts = TEXTURE_SCALE
      const wDev = tex.width / ts // flag width in device pixels
      const hDev = tex.height / ts
      const A =
        amp * windRef.current * (1 + 0.22 * Math.sin(t * 0.5) + 0.5 * gust)

      // pass 1: one device pixel wide slices of the cloth, shifted by the wave
      const slices: { x: number; w: number; sl: number }[] = []
      let x = 0
      for (let sx = 0; sx < tex.width; sx += ts) {
        const u = sx / tex.width
        const env = 0.35 * u + 0.65 * u * u // the hoist is pinned, the free end flaps most
        const p1 = u * 9 - t * 5.4
        const p2 = u * 17 - t * 9.1 + 1.3
        const dy = A * env * (Math.sin(p1) + 0.26 * Math.sin(p2))
        const sl =
          A *
          env *
          ((9 / wDev) * Math.cos(p1) + ((0.26 * 17) / wDev) * Math.cos(p2))
        const dw = 1 / Math.sqrt(1 + sl * sl) // cloth keeps its length, so it bunches up
        f.drawImage(tex, sx, 0, ts, tex.height, x, margin + dy, dw + 0.5, hDev)
        slices.push({ x, w: dw + 0.5, sl })
        x += dw
      }

      // pass 2: light and shadow from the slope of each slice
      f.globalCompositeOperation = "source-atop"
      for (const s of slices) {
        const a = Math.min(0.42, Math.abs(s.sl) * 0.55)
        f.fillStyle =
          s.sl > 0 ? `rgba(0,0,40,${a})` : `rgba(255,255,255,${a * 0.55})`
        f.fillRect(s.x, 0, s.w, fl.height)
      }
      f.globalCompositeOperation = "source-over"

      ctx.drawImage(fl, poleX + poleW / 2 - 1, flagTop - margin)
    }

    const frame = (ms: number) => {
      raf = 0
      if (!ready) return
      const t = ms / 1000
      const dt = Math.min(0.05, t - last)
      last = t
      ctx.drawImage(bg, 0, 0, W, H)
      for (const c of clouds) {
        const w = cloud.width * c.s
        c.x += c.v * dt
        if (c.x > W) c.x = -w
        ctx.globalAlpha = c.a
        ctx.drawImage(cloud, c.x, c.y, w, cloud.height * c.s)
      }
      ctx.globalAlpha = 1
      ctx.drawImage(fgc, 0, 0, W, H)
      ctx.drawImage(pc, poleDrawX, poleDrawY)
      flag(t)
      gust *= 0.97
      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }

    const kick = () => {
      if (!raf && (visible || reduce)) raf = requestAnimationFrame(frame)
    }

    // rebuild after a resize settles, so dragging the window stays smooth
    let timer = 0
    const rebuild = (delay: number) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        build()
        if (reduce) frame(1200)
        else kick()
      }, delay)
    }
    const ro = new ResizeObserver(() => rebuild(ready ? 150 : 0))
    ro.observe(box)

    // browser zoom changes the pixel ratio without always changing the box size
    let mq: MediaQueryList | undefined
    const onDpr = () => {
      rebuild(150)
      watchDpr()
    }
    const watchDpr = () => {
      mq?.removeEventListener("change", onDpr)
      mq = matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
      mq.addEventListener("change", onDpr)
    }
    watchDpr()

    // no point animating a scene nobody can see
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) kick()
    })
    io.observe(box)

    const onMove = (e: PointerEvent) => {
      gust = Math.min(1.5, gust + Math.abs(e.movementX || 0) / 500)
    }
    const onDown = () => {
      gust = 1.5
    }
    if (interactive) {
      box.addEventListener("pointermove", onMove)
      box.addEventListener("pointerdown", onDown)
    }

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(timer)
      ro.disconnect()
      io.disconnect()
      mq?.removeEventListener("change", onDpr)
      box.removeEventListener("pointermove", onMove)
      box.removeEventListener("pointerdown", onDown)
    }
  }, [interactive])

  return (
    <div
      ref={boxRef}
      data-slot="nepal-flag"
      className={cn(
        "relative aspect-video w-full overflow-hidden rounded-xl bg-[#c9e5f7]",
        className
      )}
      {...props}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="The flag of Nepal waving on a pole in front of snow-capped Himalayan mountains"
        className="absolute inset-0 block size-full"
      />
    </div>
  )
}
