"use client";

import { useEffect } from "react";
import { useMusicPlayer } from "@/components/artist/music-player-provider";
import { Disc3, FastForward, Pause, Play, Rewind, Volume2, VolumeX } from "lucide-react";
import type { LocalTrack } from "@/data/music";

function timeLabel(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainder = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export function MusicPlayer({ tracks = [] }: { tracks?: LocalTrack[] }) {
  const player = useMusicPlayer();
  const { setPlaylist } = player;
  useEffect(() => { setPlaylist(tracks); }, [setPlaylist, tracks]);

  return (
    <section className="music-player" aria-labelledby="music-player-title">
      <div className="music-player__intro">
        <span className="music-player__disc" aria-hidden="true"><Disc3 size={24} strokeWidth={1} /></span>
        <div><p className="eyebrow">LISTEN / PLAYER</p><h2 id="music-player-title">A listening space</h2></div>
      </div>
      {player.track ? (
        <>
          <div className="music-player__track"><strong>{player.track.title}</strong><span>{player.track.artist}</span></div>
          <div className="music-player__controls">
            <button type="button" aria-label="Previous track" onClick={player.previous}><Rewind size={17} /></button>
            <button className="music-player__toggle" type="button" aria-label={player.isPlaying ? "Pause" : "Play"} onClick={player.togglePlayback}>
              {player.isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
            </button>
            <button type="button" aria-label="Next track" onClick={player.next}><FastForward size={17} /></button>
          </div>
          <div className="music-player__seek">
            <span>{timeLabel(player.currentTime)}</span>
            <input aria-label="Track position" type="range" min="0" max={player.duration || 0} value={Math.min(player.currentTime, player.duration || 0)} onChange={(event) => player.seek(Number(event.target.value))} disabled={!player.duration} />
            <span>{timeLabel(player.duration)}</span>
          </div>
          <div className="music-player__volume">
            <button type="button" aria-label={player.muted ? "Unmute" : "Mute"} onClick={player.toggleMute}>
              {player.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={player.muted ? 0 : player.volume} onChange={(event) => player.setVolume(Number(event.target.value))} />
          </div>
        </>
      ) : (
        <div className="music-player__unconfigured">
          <div className="music-player__controls">
            <button type="button" aria-label="Previous track" disabled><Rewind size={17} /></button>
            <button className="music-player__toggle" type="button" aria-label="No tracks configured" disabled><Play size={19} fill="currentColor" /></button>
            <button type="button" aria-label="Next track" disabled><FastForward size={17} /></button>
          </div>
          <div>
            <p>No audio is configured yet.</p>
            <small>Add licensed local files under <code>public/music</code> and list them in <code>src/data/music.ts</code>. Playback never starts automatically.</small>
          </div>
          <div className="music-player__seek"><span>0:00</span><input aria-label="Track position" type="range" min="0" max="0" value="0" disabled /><span>0:00</span></div>
          <div className="music-player__volume"><button type="button" aria-label="Mute" disabled><VolumeX size={16} /></button><input aria-label="Volume" type="range" min="0" max="1" value="0" disabled /></div>
        </div>
      )}
      {player.playError ? <p className="music-player__error" role="status">This track could not be played. Check the local audio file.</p> : null}
    </section>
  );
}
