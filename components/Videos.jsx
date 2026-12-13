"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, Youtube } from "lucide-react";
import { projects, youtube } from "../data/mock";

const playlist = [
  ...youtube.videos.map((v) => ({
    key: `yt-${v.id}`,
    kind: "youtube",
    id: v.id,
    title: v.title,
    description: v.description,
    label: `${youtube.channelName} · YouTube`,
    thumb: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
  })),
  ...projects
    .filter((p) => p.video)
    .map((p) => ({
      key: `proj-${p.slug}`,
      kind: "file",
      src: p.video.src,
      title: `${p.title.split(" · ")[0]} · project walkthrough`,
      description: p.kicker,
      label: `Project demo · ${p.video.duration}`,
      thumb: p.video.poster,
      slug: p.slug,
    })),
];

function Stage({ item }) {
  const [playing, setPlaying] = useState(false);

  if (playing && item.kind === "youtube") {
    return (
      <iframe
        className="absolute inset-0 h-full w-full"
        src={`https://www.youtube-nocookie.com/embed/${item.id}?autoplay=1&rel=0`}
        title={item.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  if (playing) {
    return (
      <video className="absolute inset-0 h-full w-full bg-black" src={item.src} poster={item.thumb} controls autoPlay playsInline />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group absolute inset-0 h-full w-full"
      aria-label={`Play: ${item.title}`}
    >
      {item.kind === "youtube" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={item.thumb} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      ) : (
        <Image src={item.thumb} alt="" fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-[#070b12]/80 via-transparent to-transparent" />
      <span
        className={`absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full shadow-[0_0_0_12px_rgba(255,255,255,0.08)] transition group-hover:scale-110 ${
          item.kind === "youtube" ? "bg-[#ff0033] text-white" : "bg-[#57e6b1] text-[#04110c]"
        }`}
      >
        <Play size={30} fill="currentColor" aria-hidden="true" />
      </span>
    </button>
  );
}

export default function Videos() {
  const [active, setActive] = useState(0);
  const current = playlist[active];

  return (
    <section id="videos" className="py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">03 · Videos</p>
            <h2 className="section-title max-w-3xl">Explained on camera.</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
              Project walkthroughs, plus <span className="text-white">{youtube.channelName}</span>, my YouTube channel where I break down new AI research papers in simple Hinglish.
            </p>
          </div>
          <a
            href={youtube.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#ff0033] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#ff2a50]"
          >
            <Youtube size={18} aria-hidden="true" /> Subscribe on YouTube
          </a>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <div className="glass-card overflow-hidden rounded-3xl">
            <div className="relative aspect-video bg-black">
              <Stage key={current.key} item={current} />
            </div>
            <div className="p-6 md:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#57e6b1]">{current.label}</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.02em] text-white md:text-2xl">{current.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{current.description}</p>
              {current.kind === "youtube" ? (
                <a
                  href={`https://www.youtube.com/watch?v=${current.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#57e6b1]"
                >
                  Watch on YouTube <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={`#project-${current.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#57e6b1]"
                >
                  Read the case study <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <ol className="flex flex-col gap-3" aria-label="Video playlist">
            {playlist.map((item, i) => (
              <li key={item.key}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition ${
                    i === active
                      ? "border-[#57e6b1]/50 bg-[#57e6b1]/[0.07]"
                      : "border-white/10 bg-white/[0.02] hover:border-white/25"
                  }`}
                >
                  <span className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-lg bg-black">
                    {item.kind === "youtube" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.thumb} alt="" className="h-full w-full object-cover" loading="lazy" />
                    ) : (
                      <Image src={item.thumb} alt="" fill sizes="128px" className="object-cover" />
                    )}
                    {item.kind === "youtube" && (
                      <span className="absolute bottom-1 right-1 rounded bg-[#ff0033] p-0.5 text-white">
                        <Youtube size={12} aria-hidden="true" />
                      </span>
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="line-clamp-2 text-sm font-semibold leading-5 text-white">{item.title}</span>
                    <span className="mt-1 block font-mono text-[0.7rem] text-slate-500">{item.label}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
