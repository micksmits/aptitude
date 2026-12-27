"use client"

import { Streamdown, type Components } from "streamdown"

import { CodeSnippet } from "@/components/chat/code-snippet"

const components: Components = {
  // Only code blocks: code within a sentence is `inlineCode`.
  code: ({ className, children }) => {
    const language = /language-(\S+)/.exec(className ?? "")?.[1] ?? "text"
    return (
      <CodeSnippet
        title={language}
        language={language}
        code={String(children).replace(/\n$/, "")}
      />
    )
  },
  inlineCode: ({ children }) => (
    <code className="rounded bg-muted px-1 py-0.5 font-mono text-[0.9em]">
      {children}
    </code>
  ),
}

/** The tutor's text, which can still be streaming in. */
export function Markdown({ children }: { children: string }) {
  return (
    <Streamdown
      components={components}
      // Loading an image could send something to its server.
      disallowedElements={["img"]}
      className="space-y-3 leading-relaxed"
    >
      {children}
    </Streamdown>
  )
}
