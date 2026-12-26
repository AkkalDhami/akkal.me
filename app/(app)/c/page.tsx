"use client"

import { Container } from "@/components/ui/container"
import { CommitChomp } from "commitchomp/react"
import "commitchomp/style.css"
import { redirect } from "next/navigation"
import React from "react"

export default function Page() {
  return redirect("/docs/cybersecurity")
  const [prevScore, setPrevScore] = React.useState(0)
  return (
    <Container>
      <CommitChomp
        username="akkaldhami"
        theme="github-dark"
        wrap
        controls={{
          keyboard: true,
          swipe: true,
          buttons: "touch",
        }}
        onGameOver={({ score }) => {
          setPrevScore(score)
        }}
      />

      <div className="mt-4 text-center text-sm text-muted-foreground">
        <p>Score: {prevScore}</p>
      </div>
    </Container>
  )
}
