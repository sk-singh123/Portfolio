"use client";

import React from "react";
import { useToast } from "./use-toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <div className="fixed bottom-5 right-5 space-y-2 z-50">
      {toasts.map(({ id, title, description }) => (
        <div
          key={id}
          className="bg-[#151b3d] border border-[#00d4ff]/30 text-white px-4 py-3 rounded-md shadow-lg"
        >
          <p className="font-semibold text-[#00d4ff]">{title}</p>
          <p className="text-sm text-slate-300">{description}</p>
        </div>
      ))}
    </div>
  );
}
