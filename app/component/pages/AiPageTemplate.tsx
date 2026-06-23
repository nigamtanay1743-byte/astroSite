import type { ReactNode } from "react";
import SiteLayout from "@/app/component/layout/SiteLayout";
import AiPageFlow from "@/app/component/pages/AiPageFlow";
import PageHero from "@/app/component/pages/PageHero";
import PageCTA from "@/app/component/pages/PageCTA";
import { CardGridSection } from "@/app/component/pages/ServiceDetailSections";
import SectionHeader from "@/app/component/ui/SectionHeader";
import type { AiPageContent } from "@/app/content/ai-pages-content";

interface AiPageTemplateProps {
  page: AiPageContent;
  hideHero?: boolean;
  hero?: ReactNode;
  afterHero?: ReactNode;
  hideDefaultContent?: boolean;
  theme?: "light" | "dark";
}

export default function AiPageTemplate({
  page,
  hideHero = false,
  hero,
  afterHero,
  hideDefaultContent = false,
  theme = "light",
}: AiPageTemplateProps) {
  const body = (
    <>
      {hero ??
        (!hideHero ? (
          <PageHero
            eyebrow={page.hero.eyebrow}
            title={page.hero.title}
            description={page.hero.description}
            primaryCta={{ label: page.hero.primaryCta, href: "/contact" }}
            secondaryCta={{ label: page.hero.secondaryCta, href: "/platform" }}
          />
        ) : null)}

      {afterHero}

      {hideDefaultContent ? null : (
        <>
      <section className="section-shell relative bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {page.highlights.map((item) => (
              <article
                key={item.label}
                className="premium-card p-6 text-center"
              >
                <p className="font-heading text-3xl font-semibold text-primary">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-muted">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CardGridSection
        label={page.features.label}
        title={page.features.title}
        description={page.features.description}
        items={page.features.items}
        columns={2}
      />

      <section className="section-shell relative bg-background">
        <div className="section-divider" />
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <SectionHeader
            label="Focus"
            title={page.focus.title}
            description={page.focus.description}
          />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4xl mx-auto">
            {page.focus.points.map((point) => (
              <li
                key={point}
                className="premium-card px-5 py-4 text-sm text-muted leading-relaxed flex items-start gap-3"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCTA />
        </>
      )}
    </>
  );

  return (
    <SiteLayout>
      {theme === "dark" ? <AiPageFlow>{body}</AiPageFlow> : body}
    </SiteLayout>
  );
}
