"use client";

import dynamic from "next/dynamic";

const Gallery3D = dynamic(() => import("./Gallery3D"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center min-h-screen">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-full border-2 border-amber-400/30 border-t-amber-400 animate-spin" />
        <p className="text-white/40 text-sm tracking-widest uppercase">
          Loading Gallery
        </p>
      </div>
    </div>
  ),
});

export default function GalleryWrapper({ images }: { images: string[] }) {
  return <Gallery3D images={images} />;
}
