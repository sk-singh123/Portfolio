"use client";

import { useState } from "react";
import Image from "next/image";
import { Bot, Image as ImageIcon, Play, Video } from "lucide-react";

const tallyModules = ["Ledgers", "Vouchers", "GST", "Stock", "Cash flow", "Reports"];

export default function ProjectMedia({ project }) {
  const { video, image, title, category } = project;
  const [view, setView] = useState(video ? "video" : "image");
  const [playing, setPlaying] = useState(false);

  const hasBoth = Boolean(video && image);

  return (
    <div className="relative h-full min-h-72 overflow-hidden bg-[#151C3F]">
      {view === "video" && video ? (
        playing ? (
          <video
            className="absolute inset-0 h-full w-full bg-black object-contain"
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
          >
            Your browser can&apos;t play this video. <a href={video.src}>Download it</a> instead.
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group/play absolute inset-0 h-full w-full text-left"
            aria-label={`Play the ${title} demo video (${video.duration})`}
          >
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain transition duration-700 group-hover/play:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#0E1430]/70 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#8EA0FF] text-[#0E1430] shadow-[0_0_0_10px_rgba(142,160,255,0.15)] transition group-hover/play:scale-110">
              <Play size={24} fill="currentColor" aria-hidden="true" />
            </span>
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#0E1430]/80 px-3 py-1.5 font-mono text-xs text-white backdrop-blur">
              <Video size={13} aria-hidden="true" /> Watch demo · {video.duration}
            </span>
          </button>
        )
      ) : image ? (
        <Image
          src={image}
          alt={`${title} screenshot`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="bg-white object-contain p-3"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-center gap-6 bg-[radial-gradient(circle_at_30%_20%,rgba(142,160,255,0.16),transparent_60%)] p-8 md:p-10">
          <span className="grid h-14 w-14 place-items-center rounded-2xl border border-[#8EA0FF]/30 bg-[#8EA0FF]/10 text-[#8EA0FF]">
            <Bot size={28} aria-hidden="true" />
          </span>
          <p className="max-w-xs text-2xl font-semibold leading-tight tracking-[-0.03em] text-white">
            Plain-language questions in. Verified Tally data out.
          </p>
          <ul className="grid max-w-sm grid-cols-3 gap-2" aria-label="Areas covered">
            {tallyModules.map((m) => (
              <li key={m} className="rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2 text-center font-mono text-[0.7rem] text-slate-300">
                {m}
              </li>
            ))}
          </ul>
        </div>
      )}

      <span className="pointer-events-none absolute left-5 top-5 hidden rounded-full sm:inline-block border border-white/15 bg-[#0E1430]/80 px-3 py-1.5 font-mono text-xs text-[#8EA0FF] backdrop-blur">
        {category}
      </span>

      {hasBoth && (
        <div className="absolute right-4 top-4 flex rounded-full border border-white/15 bg-[#0E1430]/85 p-1 backdrop-blur" role="group" aria-label="Choose media">
          {[
            ["video", "Video", Video],
            ["image", "Screenshot", ImageIcon],
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setView(id);
                setPlaying(false);
              }}
              aria-pressed={view === id}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                view === id ? "bg-white text-[#0E1430]" : "text-slate-300 hover:text-white"
              }`}
            >
              <Icon size={13} aria-hidden="true" /> {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
