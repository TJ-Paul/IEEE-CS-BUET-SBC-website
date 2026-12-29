"use client";

import { useState } from "react";

const youtube = (href: string) => href.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|live\/|embed\/|shorts\/))([\w-]{11})/)?.[1];

/** A YouTube recording plays in the page once it is asked for, so nothing loads from YouTube before that. Other videos open where they are. */
export function Recording({ href, title }: { href: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const id = youtube(href);
  if (!id) return <p className="recording-link"><a className="btn btn--line" href={href}>Watch the recording</a></p>;
  return (
    <div className="recording">
      {playing
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={`Recording: ${title}`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
        : <button type="button" onClick={() => setPlaying(true)}><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" /><path d="m26 20 20 12-20 12z" /></svg><span>Watch the recording</span><span>Plays from YouTube</span></button>}
    </div>
  );
}
