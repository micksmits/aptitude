import { notFound } from "next/navigation"
import { connection } from "next/server"

import { LabPage } from "@/components/lab/lab-page"
import { getSession } from "@/lib/progress"
import { languages, tracks } from "@/lib/tracks"

/** Free practice, without an assignment. */
export default async function PracticePage({
  params,
}: PageProps<"/lab/[track]">) {
  await connection()
  const { track: slug } = await params
  const track = tracks.find((track) => track.slug === slug)
  if (!track) notFound()

  return (
    <LabPage
      id={slug}
      track={track}
      starter={languages[track.language].starter}
      saved={getSession(slug)}
    />
  )
}
