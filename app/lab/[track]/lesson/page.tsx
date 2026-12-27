import { notFound } from "next/navigation"

import { ModeSwitch } from "@/components/lab/mode-switch"
import { LessonPlayer } from "@/components/lesson/lesson-player"
import { PageHeader } from "@/components/page-header"
import { PageTransition } from "@/components/page-transitions"
import { getCodeAnimation } from "@/lib/code-animation"
import { lessons } from "@/lib/lessons"

export function generateStaticParams() {
  return Object.keys(lessons).map((track) => ({ track }))
}

export default async function LessonPage({
  params,
}: PageProps<"/lab/[track]/lesson">) {
  const { track } = await params
  const lesson = lessons[track]
  if (!lesson) notFound()

  const animation = await getCodeAnimation(
    lesson.steps.map(({ code }) => code),
    lesson.language
  )

  return (
    <PageTransition>
      <div className="flex min-h-svh flex-col">
        <PageHeader
          title={lesson.title}
          backHref={`/roadmap/${track}`}
          backLabel="Back to roadmap"
        >
          <ModeSwitch track={track} mode="lesson" />
        </PageHeader>
        <main className="flex flex-1 items-center justify-center p-4 sm:p-8">
          <LessonPlayer steps={lesson.steps} animation={animation} />
        </main>
      </div>
    </PageTransition>
  )
}
