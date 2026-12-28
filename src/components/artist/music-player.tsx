"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Disc3, FastForward, Pause, Play, Rewind, Volume2, VolumeX, X, ChevronUp } from "lucide-react";
import { useMusicPlayer } from "@/components/artist/music-player-provider";
import { contactConfig } from "@/data/site";
import type { LocalTrack } from "@/data/music";

type MusicPlayerProps = {
  tracks: LocalTrack[];
  open: boolean;
  onToggle: () => void;
};

const youtubeChannel = contactConfig.socials.find(({ label }) => label === "Shade Studios · YouTube");

function YouTubeMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="5" width="19" height="14" rx="4" fill="currentColor" />
      <path d="M10 8.5v7l5.5-3.5L10 8.5Z" fill="var(--cosmic)" />
    </svg>
  );
}

function timeLabel(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function AlbumArtwork({ track, className, sizes }: { track: LocalTrack | null; className: string; sizes: string }) {
  return (
    <span className={className} aria-hidden="true">
      {track?.artwork ? (
        <Image
          src={track.artwork}
          alt=""
          fill
          sizes={sizes}
          unoptimized={track.artwork.startsWith("http")}
        />
      ) : <Disc3 size={26} strokeWidth={1} />}
    </span>
  );
}

export function MusicPlayer({ tracks = [], open, onToggle }: MusicPlayerProps) {
  const player = useMusicPlayer();
  const { setPlaylist } = player;

  useEffect(() => { setPlaylist(tracks); }, [setPlaylist, tracks]);

  const releaseStatus = player.track?.releaseStatus;
  const isExclusiveDemo = releaseStatus === "Unreleased Demo";
  const dockStatus = isExclusiveDemo ? "UNRELEASED DEMO" : releaseStatus?.toUpperCase() ?? "NO TRACK SELECTED";

  return (
    <aside className={`music-widget${open ? " is-open" : ""}`} aria-label="Shade Studios music player">
      {open ? (
        <section className="music-widget__panel" id="music-widget-panel" aria-label="Music player controls">
          <header className="music-widget__header">
            <div className="music-widget__brand">
              <span className="eyebrow">SHADE STUDIOS / MUSIC</span>
              <strong>Listening room</strong>
            </div>
            <button className="music-widget__close" type="button" aria-label="Close music player" onClick={onToggle}><X size={18} /></button>
          </header>
          <div className="music-widget__now-playing">
            <AlbumArtwork track={player.track} className="music-widget__artwork" sizes="68px" />
            <div className="music-widget__track">
              <span className="eyebrow">{player.isPlaying ? "NOW PLAYING" : "SELECTED TRACK"}</span>
              <strong>{player.track?.title ?? "No track selected"}</strong>
              <div className="music-widget__badges">
                {player.track?.featured ? <span className="music-widget__badge music-widget__badge--featured">FEATURED RELEASE</span> : null}
                {releaseStatus ? <span className={`music-widget__badge${isExclusiveDemo ? " music-widget__badge--demo" : ""}`}>{releaseStatus}</span> : null}
                {isExclusiveDemo ? <span className="music-widget__badge music-widget__badge--exclusive">EXCLUSIVE DEMO</span> : null}
              </div>
            </div>
          </div>
          {player.trackCount ? (
            <div className="music-widget__selection">
              <label>
                <span>TRACK SELECTION</span>
                <select
                  aria-label="Choose track"
                  value={player.track?.id ?? ""}
                  onChange={(event) => player.selectTrack(event.target.value)}
                  disabled={!player.trackCount}
                >
                  {player.tracks.map((track) => (
                    <option key={track.id} value={track.id}>
                      {track.title}{track.releaseStatus ? ` — ${track.releaseStatus.toUpperCase()}` : ""}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          ) : (
            <div className="music-widget__empty">
              <p>No tracks are configured in the local music library.</p>
              <span>Add approved audio and its verified metadata in the music library.</span>
              <Link href="/artist" onClick={onToggle}>Explore The Artist</Link>
            </div>
          )}
          {youtubeChannel ? (
            <a className="music-widget__youtube-link" href={youtubeChannel.href} target="_blank" rel="noopener noreferrer">
              <YouTubeMark />
              <span>VISIT SHADE STUDIOS ON YOUTUBE</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : null}
          <div className="music-widget__controls">
            <button type="button" aria-label="Previous track" onClick={player.previous} disabled={!player.trackCount}><Rewind size={17} /></button>
            <button
              className="music-widget__play"
              type="button"
              aria-label={player.isPlaying ? "Pause" : "Play"}
              onClick={player.togglePlayback}
              disabled={!player.trackCount}
            >
              {player.isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
            </button>
            <button type="button" aria-label="Next track" onClick={player.next} disabled={!player.trackCount}><FastForward size={17} /></button>
          </div>
          <div className="music-widget__seek">
            <span>{timeLabel(player.currentTime)}</span>
            <input
              aria-label="Track position"
              type="range"
              min="0"
              max={player.duration || 0}
              value={Math.min(player.currentTime, player.duration || 0)}
              onChange={(event) => player.seek(Number(event.target.value))}
              disabled={!player.duration}
            />
            <span>{timeLabel(player.duration)}</span>
          </div>
          <div className="music-widget__volume">
            <button type="button" aria-label={player.muted ? "Unmute" : "Mute"} onClick={player.toggleMute} disabled={!player.trackCount}>
              {player.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input
              aria-label="Volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={player.muted ? 0 : player.volume}
              onChange={(event) => player.setVolume(Number(event.target.value))}
              disabled={!player.trackCount}
            />
          </div>
          {player.playError ? <p className="music-widget__error" role="status">Playback was blocked or the audio file could not be played. Press Play to try again.</p> : null}
        </section>
      ) : null}
      <div className="music-widget__dock">
        <button
          className="music-widget__dock-play"
          type="button"
          aria-label={player.isPlaying ? "Pause music" : "Play music"}
          onClick={player.togglePlayback}
          disabled={!player.trackCount}
        >
          {player.isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
        </button>
        <button
          className="music-widget__trigger"
          type="button"
          aria-expanded={open}
          aria-controls="music-widget-panel"
          aria-label={open ? "Close music player" : "Open music player"}
          onClick={onToggle}
        >
          <AlbumArtwork track={player.track} className="music-widget__dock-artwork" sizes="40px" />
          <span className="music-widget__dock-copy">
            <span className="eyebrow">LISTEN / SHADE STUDIOS</span>
            <strong>{player.track?.title ?? "A listening room"}</strong>
            <small>{player.track ? dockStatus : "No tracks configured yet"}</small>
          </span>
          <ChevronUp className="music-widget__expand" size={17} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
