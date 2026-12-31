"use client";

import { useEntries } from "@/hooks/useContent";

export default function Currently() {
  const { data: currently = [] } = useEntries("currently");

  return (
    <div>
      <h2 className="font-bold text-zinc-50 mb-2">Currently</h2>
      {currently.map((item) => (
        <div key={item.id} className="my-8">
          <h4 className="text-sm font-bold uppercase tracking-wider text-zinc-500">
            {item.label}
          </h4>
          <p className="text-sm text-zinc-100 leading-loose mt-1">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}