export type LocalTrack = {
  id: string;
  title: string;
  artist?: string;
  src: string;
  albumId?: string;
  albumTitle?: string;
  artwork?: string;
  releaseStatus?: "Released" | "Unreleased Demo";
  featured?: boolean;
};

export const musicLibrary: LocalTrack[] = [
  {
    id: "tides-of-raavahr",
    title: "TIDES OF RAAVAHR",
    src: "/music/tides-of-raavahr.mp3",
    artwork: "/music/artwork/tides-of-raavahr.png",
    releaseStatus: "Released",
    featured: true,
  },
  {
    id: "butterfly-sides-of-me",
    title: "BUTTERFLY — SIDES OF ME",
    src: "/music/butterfly-sides-of-me.mp3",
    artwork: "/music/artwork/butterfly-sides-of-me-profile.png",
    releaseStatus: "Unreleased Demo",
  },
  {
    id: "warmup-for-revenge",
    title: "Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion",
    src: "/music/warmup-for-revenge.mp3",
    artwork: "/music/artwork/warmup-for-revenge.png",
    releaseStatus: "Released",
  },
];

export const musicTracks = musicLibrary;
