import { notFound } from "next/navigation"
import { connection } from "next/server"

import { LabPage } from "@/components/lab/lab-page"
import { LessonPlayer } from "@/components/lesson/lesson-player"
import { PageHeader } from "@/components/page-header"
import { PageTransition } from "@/components/page-transitions"
import { getCodeAnimation } from "@/lib/code-animation"
import { getNextItem } from "@/lib/next-item"
import { getSession } from "@/lib/progress"
import { findSession, getItemId } from "@/lib/roadmaps"

export default async function ItemPage({
  params,
}: PageProps<"/lab/[track]/[topic]/[item]">) {
  await connection()
  const slugs = await params
  const id = getItemId(slugs.track, slugs.topic, slugs.item)
  const session = findSession(id)
  if (!session) notFound()

  const { track, lesson, challenge } = session
  const saved = getSession(id)
  const next = getNextItem(track.slug, id)

  if (challenge) {
    // Only what the learner may see, so without the solution.
    const { title, assignment, starter } = challenge
    return (
      <LabPage
        id={id}
        track={track}
        challenge={{ title, assignment }}
        starter={starter}
        saved={saved}
        next={next}
      />
    )
  }
  if (!lesson) notFound()

  const animation = await getCodeAnimation(
    lesson.steps.map(({ code }) => code),
    track.language
  )
  return (
    <PageTransition key={id}>
      <div className="flex min-h-svh flex-col">
        <PageHeader
          title={lesson.title}
          backHref={`/roadmap/${track.slug}`}
          backLabel="Back to roadmap"
        />
        <main className="flex flex-1 items-center justify-center p-4 sm:p-8">
          <LessonPlayer
            id={id}
            done={saved.done}
            next={next}
            steps={lesson.steps}
            animation={animation}
          />
        </main>
      </div>
    </PageTransition>
  )
}
