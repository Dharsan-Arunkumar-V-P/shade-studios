"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { musicTracks } from "@/data/music";
import type { LocalTrack } from "@/data/music";

type MusicPlayerValue = {
  track: LocalTrack | null;
  tracks: LocalTrack[];
  trackCount: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  playError: boolean;
  play: () => void;
  pause: () => void;
  togglePlayback: () => void;
  previous: () => void;
  next: () => void;
  selectTrack: (trackId: string, autoplay?: boolean) => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  setPlaylist: (tracks: LocalTrack[]) => void;
  audioEvents: {
    onTimeUpdate: () => void;
    onLoadedMetadata: () => void;
    onEnded: () => void;
    onError: () => void;
  };
};

const MusicPlayerContext = createContext<MusicPlayerValue | null>(null);

export function MusicPlayerProvider({ children, initialTracks = musicTracks }: { children: ReactNode; initialTracks?: LocalTrack[] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [tracks, setTracks] = useState<LocalTrack[]>(initialTracks);
  const tracksRef = useRef<LocalTrack[]>(initialTracks);
  const currentTrackId = useRef<string | null>(null);
  const playRequestId = useRef(0);
  const [trackIndex, setTrackIndex] = useState<number | null>(initialTracks.length ? 0 : null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [playError, setPlayError] = useState(false);
  const track = trackIndex === null ? null : tracks[trackIndex] ?? null;

  const prepareTrack = useCallback((nextTrack: LocalTrack | null) => {
    const audio = audioRef.current;
    currentTrackId.current = nextTrack?.id ?? null;
    if (!audio) return;

    if (!nextTrack) {
      playRequestId.current += 1;
      audio.pause();
      audio.removeAttribute("src");
      delete audio.dataset.trackId;
      delete audio.dataset.trackSrc;
      audio.load();
      setCurrentTime(0);
      setDuration(0);
      setPlayError(false);
      return;
    }

    if (audio.dataset.trackId === nextTrack.id && audio.dataset.trackSrc === nextTrack.src) return;
    playRequestId.current += 1;
    audio.dataset.trackId = nextTrack.id;
    audio.dataset.trackSrc = nextTrack.src;
    audio.pause();
    audio.src = nextTrack.src;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
    setPlayError(false);
  }, []);

  const startTrack = useCallback((nextTrack: LocalTrack) => {
    const audio = audioRef.current;
    if (!audio) return;
    prepareTrack(nextTrack);
    const requestId = ++playRequestId.current;
    setPlayError(false);
    setIsPlaying(true);
    void audio.play().then(() => {
      if (playRequestId.current === requestId) setPlayError(false);
    }).catch(() => {
      if (playRequestId.current !== requestId) return;
      setIsPlaying(false);
      setPlayError(true);
    });
  }, [prepareTrack]);

  const pausePlayback = useCallback(() => {
    playRequestId.current += 1;
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const next = useCallback(() => {
    if (!tracks.length) return;
    const index = trackIndex === null ? 0 : (trackIndex + 1) % tracks.length;
    const nextTrack = tracks[index];
    if (!nextTrack) return;
    setTrackIndex(index);
    startTrack(nextTrack);
  }, [trackIndex, tracks, startTrack]);
  const previous = useCallback(() => {
    if (!tracks.length) return;
    const index = trackIndex === null ? 0 : (trackIndex - 1 + tracks.length) % tracks.length;
    const previousTrack = tracks[index];
    if (!previousTrack) return;
    setTrackIndex(index);
    startTrack(previousTrack);
  }, [trackIndex, tracks, startTrack]);
  const selectTrack = useCallback((trackId: string, autoplay = true) => {
    const index = tracks.findIndex((item) => item.id === trackId);
    if (index < 0) return;
    setTrackIndex(index);
    const selectedTrack = tracks[index];
    if (!selectedTrack) return;
    if (autoplay) startTrack(selectedTrack);
    else {
      pausePlayback();
      prepareTrack(selectedTrack);
    }
  }, [pausePlayback, prepareTrack, startTrack, tracks]);
  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(time) || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const target = Math.max(0, Math.min(time, audio.duration));
    audio.currentTime = target;
    setCurrentTime(target);
  }, []);
  const setPlaylist = useCallback((nextTracks: LocalTrack[]) => {
    const current = tracksRef.current;
    const unchanged = current.length === nextTracks.length
      && current.every((item, index) => {
        const next = nextTracks[index];
        if (!next) return false;
        return item.id === next.id
          && item.title === next.title
          && item.artist === next.artist
          && item.src === next.src
          && item.albumId === next.albumId
          && item.albumTitle === next.albumTitle
          && item.artwork === next.artwork
          && item.releaseStatus === next.releaseStatus
          && item.featured === next.featured;
      });
    if (unchanged) return;

    const nextIndex = currentTrackId.current
      ? nextTracks.findIndex((item) => item.id === currentTrackId.current)
      : -1;
    const previousTrack = currentTrackId.current
      ? current.find((item) => item.id === currentTrackId.current)
      : undefined;
    const nextTrack = nextIndex >= 0 ? nextTracks[nextIndex] : undefined;
    const activeSourceChanged = Boolean(nextTrack && previousTrack?.src !== nextTrack.src);
    tracksRef.current = nextTracks;
    setTracks(nextTracks);
    setTrackIndex(nextIndex >= 0 ? nextIndex : nextTracks.length ? 0 : null);
    currentTrackId.current = nextIndex >= 0 ? currentTrackId.current : null;
    if (nextIndex < 0 || activeSourceChanged) {
      pausePlayback();
      prepareTrack(nextTrack ?? nextTracks[0] ?? null);
      setCurrentTime(0);
      setDuration(0);
      setPlayError(false);
    }
  }, [pausePlayback, prepareTrack]);
  const setVolume = useCallback((nextVolume: number) => {
    setVolumeState(Number.isFinite(nextVolume) ? Math.max(0, Math.min(1, nextVolume)) : 0);
  }, []);

  const value = useMemo<MusicPlayerValue>(() => ({
    track,
    tracks,
    trackCount: tracks.length,
    isPlaying,
    currentTime,
    duration,
    volume,
    muted,
    playError,
    play: () => {
      const selectedTrack = track ?? tracks[0];
      if (!selectedTrack) return;
      if (trackIndex === null) setTrackIndex(0);
      startTrack(selectedTrack);
    },
    pause: pausePlayback,
    togglePlayback: () => {
      if (isPlaying) {
        pausePlayback();
        return;
      }
      const selectedTrack = track ?? tracks[0];
      if (!selectedTrack) return;
      if (trackIndex === null) setTrackIndex(0);
      startTrack(selectedTrack);
    },
    previous,
    next,
    selectTrack,
    seek,
    setVolume,
    toggleMute: () => setMuted((value) => !value),
    setPlaylist,
    audioEvents: {
      onTimeUpdate: () => {
        const time = audioRef.current?.currentTime;
        if (typeof time === "number" && Number.isFinite(time)) setCurrentTime(time);
      },
      onLoadedMetadata: () => {
        const length = audioRef.current?.duration;
        setDuration(typeof length === "number" && Number.isFinite(length) ? length : 0);
      },
      onEnded: next,
      onError: () => {
        playRequestId.current += 1;
        setPlayError(true);
        setIsPlaying(false);
      },
    },
  }), [track, tracks, trackIndex, isPlaying, currentTime, duration, volume, muted, playError, next, previous, selectTrack, seek, setPlaylist, setVolume, startTrack, pausePlayback]);

  return (
    <MusicPlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={value.audioEvents.onTimeUpdate}
        onLoadedMetadata={value.audioEvents.onLoadedMetadata}
        onEnded={value.audioEvents.onEnded}
        onError={value.audioEvents.onError}
      />
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (!context) throw new Error("useMusicPlayer must be used inside MusicPlayerProvider");
  return context;
}
