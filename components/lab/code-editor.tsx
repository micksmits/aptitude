"use client"

import { indentWithTab } from "@codemirror/commands"
import { go } from "@codemirror/lang-go"
import { javascript } from "@codemirror/lang-javascript"
import { rust } from "@codemirror/lang-rust"
import {
  HighlightStyle,
  indentUnit,
  syntaxHighlighting,
} from "@codemirror/language"
import { EditorState, Prec, type Extension } from "@codemirror/state"
import { EditorView, keymap } from "@codemirror/view"
import { tags } from "@lezer/highlight"
import { basicSetup } from "codemirror"
import * as React from "react"

import type { Language } from "@/lib/tracks"
import { cn } from "@/lib/utils"

const extensions: Record<Language, () => Extension> = {
  rust: () => [rust(), indentUnit.of("    ")],
  go: () => [go(), indentUnit.of("\t")],
  // Blood has no CodeMirror grammar. Its syntax is close enough to Rust's.
  blood: () => [rust(), indentUnit.of("    ")],
  typescript: () => [javascript({ typescript: true }), indentUnit.of("  ")],
}

// The same GitHub colors as code in the chat.
const highlighting = HighlightStyle.define([
  {
    tag: [tags.keyword, tags.operator, tags.modifier],
    color: "light-dark(#d73a49, #f97583)",
  },
  {
    tag: [tags.string, tags.special(tags.string), tags.character],
    color: "light-dark(#032f62, #9ecbff)",
  },
  {
    tag: [
      tags.number,
      tags.bool,
      tags.null,
      tags.escape,
      tags.constant(tags.name),
    ],
    color: "light-dark(#005cc5, #79b8ff)",
  },
  {
    tag: [
      tags.function(tags.variableName),
      tags.function(tags.propertyName),
      tags.macroName,
      tags.typeName,
      tags.className,
      tags.namespace,
    ],
    color: "light-dark(#6f42c1, #b392f0)",
  },
  { tag: tags.comment, color: "light-dark(#6a737d, #8b949e)" },
])

const theme = EditorView.theme({
  "&": { height: "100%", fontSize: "13px", backgroundColor: "transparent" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--font-mono)", lineHeight: "1.6" },
  ".cm-content": { padding: "12px 0", caretColor: "var(--foreground)" },
  ".cm-cursor, .cm-dropCursor": { borderLeftColor: "var(--foreground)" },
  ".cm-gutters": {
    backgroundColor: "var(--background)",
    color: "var(--muted-foreground)",
    border: "none",
  },
  ".cm-activeLine, .cm-activeLineGutter": {
    backgroundColor: "color-mix(in oklab, var(--muted) 50%, transparent)",
  },
  "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground":
    { backgroundColor: "light-dark(#c8e1ff, #264f78)" },
  "&.cm-focused .cm-matchingBracket": { backgroundColor: "var(--accent)" },
  ".cm-panels, .cm-tooltip": {
    backgroundColor: "var(--popover)",
    color: "var(--popover-foreground)",
    borderColor: "var(--border)",
  },
  ".cm-tooltip-autocomplete > ul > li[aria-selected]": {
    backgroundColor: "var(--accent)",
    color: "var(--accent-foreground)",
  },
})

/** Reads `initialCode` once, when it mounts. */
export function CodeEditor({
  language,
  initialCode,
  onChange,
  onRun,
  className,
}: {
  language: Language
  initialCode: () => string
  onChange: (code: string) => void
  onRun: () => void
  className?: string
}) {
  const parentRef = React.useRef<HTMLDivElement>(null)
  const getInitialCode = React.useEffectEvent(initialCode)
  const handleChange = React.useEffectEvent(onChange)
  const handleRun = React.useEffectEvent(onRun)

  React.useEffect(() => {
    const view = new EditorView({
      parent: parentRef.current!,
      state: EditorState.create({
        doc: getInitialCode(),
        extensions: [
          // Before basicSetup, which uses Mod-Enter to insert a line.
          Prec.highest(
            keymap.of([
              {
                key: "Mod-Enter",
                run: () => {
                  handleRun()
                  return true
                },
              },
            ])
          ),
          basicSetup,
          keymap.of([indentWithTab]),
          extensions[language](),
          syntaxHighlighting(highlighting),
          theme,
          EditorView.contentAttributes.of({ "aria-label": "Code editor" }),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) handleChange(update.state.doc.toString())
          }),
        ],
      }),
    })
    return () => view.destroy()
  }, [language])

  return <div ref={parentRef} className={cn("min-h-0", className)} />
}
