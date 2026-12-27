import type * as React from "react"

import { Lab } from "@/components/lab/lab"
import { PageTransition } from "@/components/page-transitions"

export function LabPage(props: React.ComponentProps<typeof Lab>) {
  return (
    <PageTransition key={props.id}>
      {/* Without rubber-banding, on the page itself too. */}
      <div className="flex min-h-svh flex-col md:h-svh [html:has(&)]:overscroll-none">
        <Lab {...props} />
      </div>
    </PageTransition>
  )
}
