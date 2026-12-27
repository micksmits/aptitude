import { connection } from "next/server"

import { HomeView } from "@/components/home-view"
import { getTrackProgress } from "@/lib/track-progress"
import { tracks } from "@/lib/tracks"

export default async function Page() {
  await connection()
  const progress = tracks.map(({ slug }) => [slug, getTrackProgress(slug)])
  return <HomeView progress={Object.fromEntries(progress)} />
}
