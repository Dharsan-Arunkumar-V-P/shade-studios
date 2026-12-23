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

export function MusicPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [tracks, setTracks] = useState<LocalTrack[]>(musicTracks);
  const tracksRef = useRef<LocalTrack[]>(musicTracks);
  const currentTrackId = useRef<string | null>(null);
  const [trackIndex, setTrackIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [playError, setPlayError] = useState(false);
  const track = trackIndex === null ? null : tracks[trackIndex] ?? null;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    currentTrackId.current = track.id;
    if (audio.dataset.trackId === track.id) return;
    audio.dataset.trackId = track.id;
    audio.src = track.src;
    audio.load();
    setCurrentTime(0);
    setDuration(0);
  }, [track]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;
    if (isPlaying) {
      void audio.play().then(() => setPlayError(false)).catch(() => {
        setIsPlaying(false);
        setPlayError(true);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, track]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = muted;
    }
  }, [volume, muted]);

  const next = useCallback(() => {
    if (!tracks.length) return;
    setTrackIndex((index) => index === null ? 0 : (index + 1) % tracks.length);
    setIsPlaying(true);
  }, [tracks.length]);
  const previous = useCallback(() => {
    if (!tracks.length) return;
    setTrackIndex((index) => index === null ? 0 : (index - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  }, [tracks.length]);
  const seek = useCallback((time: number) => {
    if (audioRef.current && Number.isFinite(time)) audioRef.current.currentTime = time;
    setCurrentTime(time);
  }, []);
  const setPlaylist = useCallback((nextTracks: LocalTrack[]) => {
    const current = tracksRef.current;
    const unchanged = current.length === nextTracks.length
      && current.every((item, index) => item.id === nextTracks[index]?.id && item.src === nextTracks[index]?.src);
    if (unchanged) return;

    const nextIndex = currentTrackId.current
      ? nextTracks.findIndex((item) => item.id === currentTrackId.current)
      : -1;
    tracksRef.current = nextTracks;
    setTracks(nextTracks);
    setTrackIndex(nextIndex >= 0 ? nextIndex : nextTracks.length ? 0 : null);
    currentTrackId.current = nextIndex >= 0 ? currentTrackId.current : null;
    setCurrentTime(0);
    setDuration(0);
    if (nextIndex < 0) setIsPlaying(false);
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
      if (track) setIsPlaying(true);
      else if (tracks.length) { setTrackIndex(0); setIsPlaying(true); }
    },
    pause: () => setIsPlaying(false),
    togglePlayback: () => {
      if (!track && tracks.length) setTrackIndex(0);
      setIsPlaying((playing) => !playing);
    },
    previous,
    next,
    seek,
    setVolume: setVolumeState,
    toggleMute: () => setMuted((value) => !value),
    setPlaylist,
    audioEvents: {
      onTimeUpdate: () => { if (audioRef.current) setCurrentTime(audioRef.current.currentTime); },
      onLoadedMetadata: () => { if (audioRef.current) setDuration(audioRef.current.duration || 0); },
      onEnded: next,
      onError: () => { setPlayError(true); setIsPlaying(false); },
    },
  }), [track, tracks, isPlaying, currentTime, duration, volume, muted, playError, next, previous, seek, setPlaylist]);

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
