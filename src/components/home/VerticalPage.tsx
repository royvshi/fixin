"use client";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { RailSkeleton, Skeleton } from "@/components/ui/bits";
import { Img } from "@/components/ui/Img";
import { Rail } from "@/components/ui/Rail";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { categoryHref } from "@/lib/shell";
import { BannerCard, StoryCard, useCategoryHref } from "./cards";
import { ServiceRail } from "./HomeRails";
import { Lazy, Section } from "./sections";

export function VerticalPage({ city, slug }: { city: string; slug: string }) {
  const { data, loading } = useApi(() => api.getVertical(slug), [slug]);
  const href = useCategoryHref();
  if (!loading && !data) notFound();

  return (
    <>
      <Header />
      <main id="main">
        {loading || !data ? (
          <div className="container-page mt-8 space-y-10" aria-busy="true">
            <div className="grid gap-8 lg:grid-cols-2">
              <Skeleton className="h-[340px] w-full rounded-card" />
              <Skeleton className="h-[340px] w-full rounded-card" />
            </div>
            <RailSkeleton />
          </div>
        ) : (
          <>
            <div className="container-page mt-6 grid gap-8 md:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
              <div>
                <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight md:text-4xl">{data.vertical.headline}</h1>
                <div className="md:rounded-card md:border md:border-line md:p-6">
                  <h2 className="mb-5 hidden text-xl font-semibold text-muted md:block">What are you looking for?</h2>
                  <div className="grid grid-cols-3 gap-x-4 gap-y-5">
                    {data.categories.map((c) => (
                      <Link key={c.id} href={categoryHref(city, c)} className="group flex flex-col items-center text-center">
                        <span className="relative block aspect-square w-full overflow-hidden rounded-tile bg-tile transition group-hover:-translate-y-0.5 group-hover:shadow-lift group-active:scale-95">
                          <Img src={c.image} alt="" sizes="(max-width: 768px) 30vw, 150px" />
                        </span>
                        <span className="mt-2.5 line-clamp-2 text-xs leading-tight md:text-sm">{c.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <BannerCard
                banner={{ id: "hero", cta: "Explore", dark: false, ...data.vertical.hero }}
                className="h-[240px] lg:h-full lg:min-h-[380px] [&_h3]:text-2xl [&_h3]:md:text-4xl [&_p]:md:text-base"
                sizes="(max-width: 1024px) 50vw, 320px"
                priority
              />
            </div>

            {data.stories.length > 0 && (
              <Section title={data.vertical.storyTitle}>
                <Rail>
                  {data.stories.map((s) => (
                    <StoryCard key={s.title} title={s.title} image={s.image} href={href(s.slug)} />
                  ))}
                </Rail>
              </Section>
            )}

            {data.rails.map((r) => (
              <Section key={r.category.id} title={r.category.name} subtitle={r.category.subtitle} seeAll={categoryHref(city, r.category)}>
                <Lazy>
                  <ServiceRail services={r.services} />
                </Lazy>
              </Section>
            ))}
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
