"use client"

import { Container } from "@/components/ui/container"
import { CommitChomp } from "commitchomp/react"
import "commitchomp/style.css"

export default function Page() {
  return (
    <Container>
      <CommitChomp
        username="akkaldhami"
        theme={"violet"}
        showTotal
        year={2026}
        wrap
        controls={{
          keyboard: true,
          swipe: true,
          buttons: "touch",
        }}
        showMonths
        showWeekdays
        showBest
      />
    </Container>
  )
}
