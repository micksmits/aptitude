import "server-only"

import { mkdirSync } from "node:fs"
import { homedir } from "node:os"
import path from "node:path"
import { DatabaseSync } from "node:sqlite"

import type { SavedSession } from "@/lib/session"

export type Status = "not-started" | "in-progress" | "done"

type Row = { code: string | null; messages: string | null; done: number }

// Outside the project, so cleaning up or cloning it never touches progress.
const file =
  process.env.APTITUDE_DB ??
  path.join(homedir(), "Library/Application Support/Aptitude/aptitude.db")

const shared = globalThis as typeof globalThis & { progressDb?: DatabaseSync }

function open() {
  if (shared.progressDb) return shared.progressDb
  mkdirSync(path.dirname(file), { recursive: true })
  const db = new DatabaseSync(file)
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 2000;
    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      code TEXT,
      messages TEXT,
      done INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) STRICT;
  `)
  return (shared.progressDb = db)
}

export function getSession(id: string): SavedSession {
  const row = open()
    .prepare("SELECT code, messages, done FROM sessions WHERE id = ?")
    .get(id) as Row | undefined
  return {
    code: row?.code ?? undefined,
    messages: row?.messages ? JSON.parse(row.messages) : undefined,
    done: row?.done === 1,
  }
}

/** Only changes what is given. A session that is done stays done. */
export function saveSession(
  id: string,
  { code, messages, done }: Partial<SavedSession>
) {
  open()
    .prepare(
      `INSERT INTO sessions (id, code, messages, done) VALUES (?, ?, ?, ?)
       ON CONFLICT (id) DO UPDATE SET
         code = coalesce(excluded.code, code),
         messages = coalesce(excluded.messages, messages),
         done = max(excluded.done, done),
         updated_at = CURRENT_TIMESTAMP`
    )
    .run(
      id,
      code ?? null,
      messages ? JSON.stringify(messages) : null,
      done ? 1 : 0
    )
}

/** Looks up the status of every lesson and challenge by its ID. */
export function getStatuses() {
  const rows = open().prepare("SELECT id, done FROM sessions").all() as {
    id: string
    done: number
  }[]
  const statuses = new Map(rows.map(({ id, done }) => [id, done === 1]))
  return (id: string): Status => {
    const done = statuses.get(id)
    if (done === undefined) return "not-started"
    return done ? "done" : "in-progress"
  }
}
