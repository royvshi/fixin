"use client";
import { RailSkeleton, Skeleton } from "@/components/ui/bits";
import { Rail } from "@/components/ui/Rail";
import { api } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { categoryHref } from "@/lib/shell";
import type { Category, Service } from "@/types";
import { BannerCard, ImageTile, ServiceCard, StoryCard, useCategoryHref } from "./cards";
import { Lazy, Section, WideBanner } from "./sections";

export function ServiceRail({ services }: { services: Service[] }) {
  return (
    <Rail>
      {services.map((s) => (
        <ServiceCard key={s.id} service={s} />
      ))}
    </Rail>
  );
}

function CategoryRail({ title, city, rail }: { title: string; city: string; rail: { category: Category; services: Service[] } }) {
  return (
    <Section title={title} subtitle={rail.category.subtitle} seeAll={categoryHref(city, rail.category)}>
      <Lazy>
        <ServiceRail services={rail.services} />
      </Lazy>
    </Section>
  );
}

export function RailsSkeleton() {
  return (
    <div className="container-page mt-12 space-y-14" aria-busy="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="space-y-5">
          <Skeleton className="h-8 w-64" />
          <RailSkeleton />
        </div>
      ))}
    </div>
  );
}

/** Every rail below the fold. Data comes from the mock API, so skeletons show first. */
export function HomeRails({ city }: { city: string }) {
  const { data, loading } = useApi(() => api.getHome(), []);
  const href = useCategoryHref();
  if (loading || !data) return <RailsSkeleton />;
  return (
    <>
            <Section title="In the spotlight">
              <Lazy skeleton={<RailSkeleton className="h-[180px] w-[300px]" count={3} />}>
                <Rail>
                  {data.spotlightBanners.map((b) => (
                    <BannerCard key={b.id} banner={b} className="h-[180px] w-[300px] md:h-[210px] md:w-[380px]" />
                  ))}
                </Rail>
              </Lazy>
            </Section>

            <Section title="New and noteworthy">
              <Lazy>
                <Rail>
                  {data.noteworthy.map((n) => (
                    <ImageTile key={n.slug} label={n.label} image={n.image} isNew={n.isNew} href={href(n.slug)} />
                  ))}
                </Rail>
              </Lazy>
            </Section>

            <Section title="Most booked services">
              <Lazy>
                <ServiceRail services={data.mostBooked} />
              </Lazy>
            </Section>

            <Section title="Thoughtful curations" subtitle="of our finest experiences">
              <Lazy skeleton={<RailSkeleton className="h-[300px] w-[200px]" />}>
                <Rail>
                  {data.curations.map((c) => (
                    <StoryCard key={c.title} title={c.title} image={c.image} href={href(c.slug)} />
                  ))}
                </Rail>
              </Lazy>
            </Section>

            <CategoryRail title="Cleaning essentials" city={city} rail={data.rails.cleaning} />
            <WideBanner banner={data.wideBanners.clean} />
            <CategoryRail title="Salon for women" city={city} rail={data.rails.salonWomen} />
            <CategoryRail title="Spa for women" city={city} rail={data.rails.spaWomen} />
            <WideBanner banner={data.wideBanners.care} />
            <CategoryRail title="Appliance repair" city={city} rail={data.rails.appliance} />
            <CategoryRail title="Home repairs & upgrades" city={city} rail={{ ...data.rails.repairs, category: { ...data.rails.repairs.category, subtitle: "Electricians, plumbers and carpenters" } }} />
            <WideBanner banner={data.wideBanners.upgrade} />
            <CategoryRail title="Massage for men" city={city} rail={data.rails.massageMen} />
            <CategoryRail title="Salon for men" city={city} rail={data.rails.salonMen} />
    </>
  );
}
