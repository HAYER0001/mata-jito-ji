import Navbar from "@/components/Navbar";
import GalleryWrapper from "@/components/gallery/GalleryWrapper";
import { readGalleryImages } from "@/lib/gallery";

export default function GalleryPage() {
  const images = readGalleryImages();

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <GalleryWrapper images={images} />
    </main>
  );
}
