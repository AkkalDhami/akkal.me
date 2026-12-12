import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import { createElement } from "react"
import { NAME, PORTFOLIO_URL } from "@/lib/constants"
import { getWebsiteHostname } from "@/lib/site"

export const runtime = "nodejs"

type OgImageParams = {
  title: string | null
  description: string | null
  label: string | null
}

const avatarSrc = `data:image/png;base64,${await readFile(
  path.join(process.cwd(), "public", "images", "profile.png"),
  "base64"
)}`

export function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams
  const imageParams = getOgImageParams(searchParams)
  if (!imageParams) {
    return new Response("Invalid OG image data", { status: 400 })
  }

  const title = getText(
    imageParams.title,
    "Akkal Dhami | Full-Stack Developer",
    100
  )
  const description = getText(
    imageParams.description,
    "Akkal Dhami is a full-stack developer in Kathmandu, Nepal.",
    240
  )
  const label = getText(imageParams.label, "Full-stack developer", 60)
  const titleSize = title.length > 54 ? 52 : title.length > 32 ? 60 : 68

  return new ImageResponse(
    createElement(
      "div",
      {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 24,
          // backgroundColor: "#09090b",
          backgroundImage:
            "linear-gradient(to bottom, #000000, #111113, #121212, #09090b, #000000)",
          color: "#fafafa",
          fontFamily: "Arial, sans-serif",
        },
      },
      createElement(
        "div",
        {
          style: {
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "48px 56px",
            border: "1px solid #27272a",
            borderRadius: 28,
            backgroundImage:
              "linear-gradient(to bottom, #111113, #09090b, #27272a, #121212, #09090b)",
          },
        },
        createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: 14,
            },
          },
          createElement("img", {
            src: avatarSrc,
            alt: NAME,
            style: {
              width: 80,
              height: 80,
              borderRadius: "50%",
              objectFit: "cover",
            },
          }),
          createElement(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 4 } },
            createElement(
              "div",
              { style: { fontSize: 26, fontWeight: 700 } },
              NAME
            ),
            createElement(
              "div",
              {
                style: {
                  color: "#bdbdbe",
                  fontSize: 20,
                  letterSpacing: "1.5px",
                },
              },
              label
            )
          )
        ),
        createElement(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 20,
              marginTop: 32,
              marginBottom: 32,
            },
          },
          createElement(
            "div",
            {
              style: {
                maxWidth: 1000,
                fontSize: titleSize,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-2px",
              },
            },
            title
          ),
          createElement(
            "div",
            {
              style: {
                maxWidth: 1000,
                color: "#a1a1aa",
                fontSize: 25,
                lineHeight: 1.4,
              },
            },
            description
          )
        ),
        createElement(
          "div",
          {
            style: {
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              paddingTop: 20,
              borderTop: "1px solid #27272a",
            },
          },
          createElement(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 4 } },
            createElement(
              "div",
              {
                style: {
                  color: "#71717a",
                  fontSize: 16,
                  letterSpacing: "2px",
                },
              },
              "Author"
            ),
            createElement(
              "div",
              { style: { fontSize: 22, fontWeight: 600 } },
              NAME
            )
          ),
          createElement(
            "div",
            { style: { color: "#71717a", fontSize: 18 } },
            getWebsiteHostname(PORTFOLIO_URL)
          )
        )
      )
    ),
    { width: 1200, height: 630 }
  )
}

function getOgImageParams(searchParams: URLSearchParams): OgImageParams | null {
  const data = searchParams.get("data")
  if (data === null) {
    return {
      title: searchParams.get("title"),
      description: searchParams.get("description"),
      label: searchParams.get("label"),
    }
  }

  let parsedData: unknown
  try {
    parsedData = JSON.parse(data)
  } catch {
    return null
  }

  if (
    typeof parsedData !== "object" ||
    parsedData === null ||
    Array.isArray(parsedData)
  ) {
    return null
  }

  const { title, description, label } = parsedData as Record<string, unknown>
  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    typeof label !== "string"
  ) {
    return null
  }

  return { title, description, label }
}

function getText(value: string | null, fallback: string, limit: number) {
  const text = value?.replace(/\s+/g, " ").trim()
  if (!text) {
    return fallback
  }

  const characters = Array.from(text)
  return characters.length > limit
    ? `${characters.slice(0, limit - 1).join("")}…`
    : text
}
