"use client";

import { useState } from "react";
import { CaretakerWidget } from "@/components/caretaker/caretaker-widget";
import { MusicPlayer } from "@/components/artist/music-player";
import type { LocalTrack } from "@/data/music";
import type { CaretakerProject } from "@/lib/caretaker-intelligence";

type CreativeWidgetsProps = {
  musicTracks: LocalTrack[];
  projectLinks: CaretakerProject[];
};

export function CreativeWidgets({ musicTracks, projectLinks }: CreativeWidgetsProps) {
  const [openWidget, setOpenWidget] = useState<"music" | "caretaker" | null>(null);

  return (
    <>
      <MusicPlayer
        tracks={musicTracks}
        open={openWidget === "music"}
        onToggle={() => setOpenWidget((current) => current === "music" ? null : "music")}
      />
      <CaretakerWidget
        projects={projectLinks}
        open={openWidget === "caretaker"}
        onToggle={() => setOpenWidget((current) => current === "caretaker" ? null : "caretaker")}
      />
    </>
  );
}
