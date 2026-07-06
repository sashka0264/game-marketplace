import Image from "next/image";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CategoryTags from "@/components/CategoryTags";
import Marketplace from "@/components/Marketplace";
import SeoContent from "@/components/SeoContent";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <div className="mx-auto mb-[25px] mt-6 w-[1256px]">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-white px-[63px] py-[39px]">
            <div
              className="pointer-events-none absolute left-[837px] top-[-37px] h-[450px] w-[450px]"
              aria-hidden
            >
              <Image
                src="/images/roblox-artwork.png"
                alt=""
                width={450}
                height={450}
                priority
                className="h-full w-full select-none"
              />
            </div>

            <Hero />
            <CategoryTags />
            <div className="mt-6 h-px w-full bg-line" />
            <Marketplace />
            <SeoContent />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}