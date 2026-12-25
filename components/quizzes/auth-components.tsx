"use client"

import {
  ArrowCounterClockwiseIcon,
  CheckCircleIcon,
  DatabaseIcon,
  FingerprintIcon,
  PaperPlaneTiltIcon,
  ShieldCheckIcon,
  XCircleIcon,
} from "@phosphor-icons/react"
import { useState } from "react"

const box = "not-prose my-6 rounded-xl border p-5"
const button =
  "min-h-11 rounded-lg border px-4 py-2 text-sm aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"

export function AuthFlowDiagram() {
  const steps = [
    [PaperPlaneTiltIcon, "Request", "A user asks for a resource"],
    [FingerprintIcon, "Authentication", "Who are you? Failure gives 401"],
    [ShieldCheckIcon, "Authorization", "Are you allowed? Failure gives 403"],
    [DatabaseIcon, "Resource", "Access is granted"],
  ]

  return (
    <figure className={box}>
      <ol className="grid gap-3 sm:grid-cols-4">
        {steps.map(([Icon, title, text], index) => (
          <li key={title} className="rounded-lg bg-muted p-3">
            <div className="mb-2 flex items-center justify-between">
              <Icon
                aria-hidden
                size={28}
                weight="duotone"
                className="text-primary"
              />
              <span className="text-sm text-muted-foreground">{index + 1}</span>
            </div>
            <p className="font-semibold">{title}</p>
            <p className="text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        Every protected request passes both checks, in this order.
      </figcaption>
    </figure>
  )
}

const users = ["Guest", "Member", "Admin"] as const
const actions = ["View profile", "Delete user"] as const

export function AccessSimulator() {
  const [user, setUser] = useState<(typeof users)[number]>("Guest")
  const [action, setAction] = useState<(typeof actions)[number]>("View profile")

  const result =
    user === "Guest"
      ? "401: the server does not know who you are."
      : action === "Delete user" && user !== "Admin"
        ? "403: you are signed in, but only admins can delete users."
        : "200: access granted."

  return (
    <div className={`${box} space-y-4`}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="User">
        {users.map((item) => (
          <button
            key={item}
            type="button"
            className={button}
            aria-pressed={user === item}
            onClick={() => setUser(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Action">
        {actions.map((item) => (
          <button
            key={item}
            type="button"
            className={button}
            aria-pressed={action === item}
            onClick={() => setAction(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <p
        aria-live="polite"
        className="flex items-center gap-2 font-mono text-sm"
      >
        {result.startsWith("200") ? (
          <CheckCircleIcon aria-hidden size={20} weight="fill" />
        ) : (
          <XCircleIcon aria-hidden size={20} weight="fill" />
        )}
        {result}
      </p>
    </div>
  )
}

const questions = [
  {
    question: "Entering a one-time code to prove your identity is part of:",
    options: ["Authorization", "Authentication", "Accounting"],
    answer: 1,
    why: "It proves who you are.",
  },
  {
    question: "Which combination is MFA?",
    options: [
      "Password and PIN",
      "Password and security question",
      "Password and security key",
    ],
    answer: 2,
    why: "It combines something you know with something you have.",
  },
  {
    question: "A signed-in member opens an admin page. Best response?",
    options: ["403", "401", "200"],
    answer: 0,
    why: "The user is known but not allowed.",
  },
  {
    question: "Changing /orders/10 to /orders/11 shows another user's order.",
    options: ["Weak password", "Missing encryption", "IDOR (BOLA)"],
    answer: 2,
    why: "The server did not check who owns the object.",
  },
]

export function AuthQuiz() {
  const [picked, setPicked] = useState<Record<number, number>>({})
  const answered = Object.keys(picked).length
  const score = questions.filter((q, i) => picked[i] === q.answer).length

  return (
    <div className={`${box} space-y-6`}>
      {questions.map((q, i) => (
        <fieldset key={q.question} className="space-y-2">
          <legend className="mb-2 font-semibold">
            {i + 1}. {q.question}
          </legend>
          <div className="flex flex-wrap gap-2">
            {q.options.map((option, j) => (
              <button
                key={option}
                type="button"
                className={button}
                aria-pressed={picked[i] === j}
                disabled={i in picked}
                onClick={() => setPicked({ ...picked, [i]: j })}
              >
                {option}
              </button>
            ))}
          </div>
          {i in picked && (
            <p aria-live="polite" className="flex items-center gap-2 text-sm">
              {picked[i] === q.answer ? (
                <CheckCircleIcon aria-hidden size={20} weight="fill" />
              ) : (
                <XCircleIcon aria-hidden size={20} weight="fill" />
              )}
              {picked[i] === q.answer
                ? "Correct. "
                : `Not quite. The answer is ${q.options[q.answer]}. `}
              {q.why}
            </p>
          )}
        </fieldset>
      ))}

      {answered === questions.length && (
        <div className="flex items-center justify-between gap-3">
          <p className="font-semibold">
            Score: {score}/{questions.length}
          </p>
          <button
            type="button"
            className={`${button} flex items-center gap-2`}
            onClick={() => setPicked({})}
          >
            <ArrowCounterClockwiseIcon aria-hidden size={16} />
            Try again
          </button>
        </div>
      )}
    </div>
  )
}
