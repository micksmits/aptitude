import { notFound } from "next/navigation"

import { Lab } from "@/components/lab/lab"
import { ModeSwitch } from "@/components/lab/mode-switch"
import { PageTransition } from "@/components/page-transitions"
import { tracks } from "@/lib/tracks"

export default async function LabPage({ params }: PageProps<"/lab/[track]">) {
  const { track: slug } = await params
  const track = tracks.find((track) => track.slug === slug)
  if (!track) notFound()

  return (
    <PageTransition>
      {/* Without rubber-banding, on the page itself too. */}
      <div className="flex min-h-svh flex-col md:h-svh [html:has(&)]:overscroll-none">
        <Lab
          key={slug}
          track={track}
          actions={<ModeSwitch track={slug} mode="challenge" />}
        />
      </div>
    </PageTransition>
  )
}
