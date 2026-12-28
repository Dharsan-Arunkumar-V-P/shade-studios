import { CreativeWidgets } from "@/components/layout/creative-widgets";
import { musicTracks } from "@/data/music";
import { projects } from "@/data/projects";
import type { CaretakerProject } from "@/lib/caretaker-intelligence";

const projectLinks: CaretakerProject[] = projects
  .filter((project) => project.status === "published")
  .map(({ title, href, category }) => ({ title, href, category }));

export function CreativeWidgetLoader() {
  return <CreativeWidgets musicTracks={musicTracks} projectLinks={projectLinks} />;
}
