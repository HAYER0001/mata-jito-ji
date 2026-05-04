import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Academics from "@/components/Academics";
import Facilities from "@/components/Facilities";
import GalleryTeaser from "@/components/GalleryTeaser";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Academics />
      <Facilities />
      <GalleryTeaser />
      <ContactForm />
      <Footer />
    </main>
  );
}
