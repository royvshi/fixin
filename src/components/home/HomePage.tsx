"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header, LocationButton, ProfileButton, SearchBar } from "@/components/layout/Header";
import { Img } from "@/components/ui/Img";
import { promoBanners } from "@/data/banners";
import { categories, homeTiles } from "@/data/categories";
import { categoryHref } from "@/lib/shell";
import type { Banner } from "@/types";
import { useCategoryHref } from "./banner";
import { CategoryGrid, PromoCarousel, Promises } from "./sections";

const railsFallback = (
  <div className="container-page mt-12 space-y-14" aria-busy="true">
    {[0, 1, 2].map((i) => (
      <div key={i} className="space-y-5">
        <div className="skeleton h-8 w-64" />
        <div className="flex gap-4 overflow-hidden">
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <div key={k} className="skeleton h-44 w-40 shrink-0" />
          ))}
        </div>
      </div>
    ))}
  </div>
);

// Below-the-fold rails (and the animation code they need) load in their own chunk.
const HomeRails = dynamic(() => import("./HomeRails").then((m) => m.HomeRails), { ssr: false, loading: () => railsFallback });

/** Mobile: header floats over a full-bleed coloured banner carousel. */
function MobileHero({ banners }: { banners: Banner[] }) {
  const [ref, embla] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000, stopOnInteraction: false })]);
  const [index, setIndex] = useState(0);
  const href = useCategoryHref();
  useEffect(() => {
    if (!embla) return;
    const on = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", on);
    return () => {
      embla.off("select", on);
    };
  }, [embla]);
  const dark = banners[index]?.dark ?? true;

  return (
    <div className="relative md:hidden">
      <div ref={ref} className="overflow-hidden">
        <div className="flex">
          {banners.map((b, i) => (
            <Link key={b.id} href={href(b.categorySlug)} className="relative block h-[330px] min-w-0 shrink-0 grow-0 basis-full" style={{ background: b.bg, color: b.dark ? "#fff" : "#0F0F0F" }}>
              <div className="absolute inset-x-0 bottom-0 h-[58%]">
                <Img src={b.image} alt="" sizes="100vw" priority={i === 0} />
                <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${b.bg} 0%, transparent 55%)` }} />
              </div>
              <div className="absolute inset-x-4 top-[128px]">
                <p className="max-w-[75%] text-xl font-bold leading-tight">{b.title}</p>
                <p className="mt-1 text-xs opacity-80">{b.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 top-0 space-y-3 px-4 pb-3 pt-3 transition-colors duration-500" style={{ backgroundColor: banners[index]?.bg }}>
        <div className="flex items-center justify-between gap-3">
          <LocationButton light={dark} />
          <ProfileButton className="border-0 shadow-soft" />
        </div>
        <SearchBar className="border-0 shadow-soft" />
      </div>
      <div className="absolute inset-x-0 bottom-1 flex justify-center">
        {banners.map((b, i) => (
          <button key={b.id} type="button" aria-label={`Show banner ${i + 1}`} aria-current={i === index} onClick={() => embla?.scrollTo(i)} className="flex h-6 w-6 items-center justify-center">
            <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-white" : "w-1.5 bg-white/50"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

export function HomePage({ city, cityName }: { city: string; cityName: string }) {

  return (
    <>
      <Header desktopOnly />
      <main id="main">
        {/* above the fold: static config, server-rendered for a fast first paint */}
        <MobileHero banners={promoBanners} />
        <div className="container-page mt-6 grid gap-8 md:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          <div>
            <h1 className="mb-6 hidden text-4xl font-bold leading-tight tracking-tight md:block">Home services at your doorstep</h1>
            <CategoryGrid tiles={homeTiles} />
          </div>
          <div className="flex flex-col gap-6">
            <PromoCarousel banners={promoBanners} className="hidden h-[300px] md:block lg:h-[340px]" />
            <Promises />
          </div>
        </div>

        <HomeRails city={city} />

        <section className="container-page mt-16">
          <h2 className="text-2xl font-bold tracking-tight">Home services at your doorstep in {cityName}</h2>
          <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted">
            FixIn brings trained, background-verified professionals to your home in {cityName}. From a quick haircut or a relaxing spa session to deep cleaning, AC servicing, appliance repair and smart home
            installations, every service comes with upfront fixed pricing, on-time arrival and a service warranty. Pick a slot that suits you, track your professional live, and pay only when the job is done right.
          </p>
          <h3 className="mt-8 text-lg font-semibold">Popular services in {cityName}</h3>
          <p className="mt-3 flex flex-wrap gap-x-2 gap-y-1.5 text-sm text-muted">
            {categories.map((c, i) => (
              <span key={c.id}>
                <Link href={categoryHref(city, c)} className="hover:text-primary hover:underline">
                  {c.name} in {cityName}
                </Link>
                {i < categories.length - 1 && <span aria-hidden className="ml-2 text-line">|</span>}
              </span>
            ))}
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
