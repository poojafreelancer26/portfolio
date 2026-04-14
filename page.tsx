import { Metadata } from "next"
import { ShowcaseListClient } from "./showcase-list-client"

export const metadata: Metadata = {
  title: "Showcase | Pooja - Web Developer & AI Automation",
  description: "A collection of web systems and AI automation projects built for real business use.",
}

export default function ShowcasePage() {
  return <ShowcaseListClient />
}
