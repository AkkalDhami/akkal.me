import { Container } from "@/components/ui/container"
import React from "react"

export default function layout({ children }: { children: React.ReactNode }) {
  return <Container>{children}</Container>
}
