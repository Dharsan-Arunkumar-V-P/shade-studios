export type LocalTrack = {
  id: string;
  title: string;
  artist: string;
  src: string;
  artwork?: string;
};

// Add licensed audio files under public/music and list their local paths here.
export const musicTracks: LocalTrack[] = [];
