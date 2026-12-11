import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import { createElement } from "react"
import { NAME, PORTFOLIO_URL } from "@/lib/constants"
import { getWebsiteHostname } from "@/lib/site"

export const runtime = "nodejs"

const avatarSrc = `data:image/png;base64,${await readFile(
  path.join(process.cwd(), "public", "images", "profile.png"),
  "base64"
)}`

export function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams
  const title = getText(
    searchParams.get("title"),
    "Akkal Dhami | Full-Stack Developer",
    100
  )
  const description = getText(
    searchParams.get("description"),
    "Akkal Dhami is a full-stack developer in Kathmandu, Nepal.",
    240
  )
  const label = getText(searchParams.get("label"), "Full-stack developer", 60)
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
          backgroundColor: "#09090b",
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
            backgroundColor: "#111113",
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
              width: 56,
              height: 56,
              borderRadius: "50%",
              objectFit: "cover",
            },
          }),
          createElement(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: 4 } },
            createElement(
              "div",
              { style: { fontSize: 20, fontWeight: 700 } },
              NAME
            ),
            createElement(
              "div",
              {
                style: {
                  color: "#bdbdbe",
                  fontSize: 14,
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
                  fontSize: 13,
                  letterSpacing: "2px",
                },
              },
              "Author"
            ),
            createElement(
              "div",
              { style: { fontSize: 21, fontWeight: 600 } },
              NAME
            )
          ),
          createElement(
            "div",
            { style: { color: "#71717a", fontSize: 16 } },
            getWebsiteHostname(PORTFOLIO_URL)
          )
        )
      )
    ),
    { width: 1200, height: 630 }
  )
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
