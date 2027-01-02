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
    src: "/assets/music/audio/tides-of-raavahr.mp3",
    artwork: "/assets/music/covers/tides-of-raavahr.png",
    releaseStatus: "Released",
    featured: true,
  },
  {
    id: "butterfly-sides-of-me",
    title: "BUTTERFLY — SIDES OF ME",
    src: "/assets/music/audio/butterfly-sides-of-me.mp3",
    artwork: "/assets/music/covers/butterfly-sides-of-me-profile.png",
    releaseStatus: "Unreleased Demo",
  },
  {
    id: "warmup-for-revenge",
    title: "Warmup For Revenge [Ft.Aryanprod] AlefEP x Intruder Fusion",
    src: "/assets/music/audio/warmup-for-revenge.mp3",
    artwork: "/assets/music/covers/warmup-for-revenge.png",
    releaseStatus: "Released",
  },
];

export const musicTracks = musicLibrary;
