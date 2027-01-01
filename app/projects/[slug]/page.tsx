import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import { featuredProjects, layerMeta, profile } from "@/content/portfolio";
import { projectJsonLd, projectSeoDescription, seo } from "@/content/seo";
import { DetailMotion } from "@/components/project-detail";
import { LayerPill, LinkButton, TodoPill } from "@/components/ui";
import { TechIcon } from "@/components/tech-icon";
import { Nav } from "@/components/nav";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };
  const canonical = `/projects/${project.slug}`;
  const url = `${seo.siteUrl}${canonical}`;
  const title = `${project.name} — ${project.subtitle}`;
  const description = projectSeoDescription(project);
  return {
    title,
    description,
    keywords: [...project.stack, profile.title, seo.siteName],
    alternates: { canonical },
    authors: [{ name: profile.name, url: seo.siteUrl }],
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: "en_US",
      url,
      siteName: seo.siteName,
      title: `${title} — ${profile.name}`,
      description,
      images: [
        {
          url: project.preview,
          width: 1200,
          height: 760,
          alt: `${project.name} interface preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} — ${profile.name}`,
      description,
      images: [project.preview],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = featuredProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const index = featuredProjects.findIndex((item) => item.slug === slug);
  const next = featuredProjects[(index + 1) % featuredProjects.length];

  return (
    <>
      <Nav />
      <main id="main" className={`layer-${project.layer}`}>
        <div className="mx-auto max-w-5xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8">
          <DetailMotion>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-code text-xs font-semibold tracking-[0.12em] uppercase text-muted transition-colors hover:text-ink"
            >
              <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to work
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-code text-xs font-bold tracking-[0.2em] accent-text">
                CASE {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
              </span>
              <LayerPill layer={project.layer} label={layerMeta[project.layer].label} />
            </div>

            <h1 className="font-display mt-4 text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
              {project.name}
            </h1>
            <p className="mt-2 text-lg font-medium text-muted sm:text-xl">{project.subtitle}</p>

            <div
              data-shared-image
              style={{ viewTransitionName: "project-hero" }}
              className="relative mt-9 aspect-[1200/760] overflow-hidden rounded-2xl border border-line bg-[#0B0F19] shadow-lg"
            >
              <Image
                src={project.preview}
                alt={`${project.name} interface preview`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-cover"
              />
              {project.screenshot ? null : (
                <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded border border-white/20 bg-black/60 px-2.5 py-1 font-code text-[10px] text-white/80 backdrop-blur">
                  UI preview <TodoPill label="screenshot TODO" />
                </span>
              )}
            </div>

            {project.deviceShowcase ? (
              <section className="mt-14">
                <h2 className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                  Interface showcase
                </h2>
                <p className="mt-2 text-base text-muted">
                  Desktop and mobile views of the product.
                </p>

                <div className="mt-8">
                  <h3 className="font-code text-[10px] font-semibold tracking-[0.14em] uppercase text-muted">
                    Desktop
                  </h3>
                  <div className="mt-4 grid gap-8 sm:grid-cols-2">
                    {project.deviceShowcase.desktop.map((src, i) => (
                      <figure key={src}>
                        <div className="rounded-t-xl border-[6px] border-b-0 border-[#1F2937] bg-[#111827] px-2 pt-2 shadow-xl">
                          <div className="relative overflow-hidden rounded-t-md bg-[#0B0F19]">
                            <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#374151]" />
                            <div className="relative aspect-[16/10] w-full">
                              <Image
                                src={src}
                                alt={`${project.name} desktop view ${i + 1}`}
                                fill
                                sizes="(max-width: 640px) 100vw, 50vw"
                                className="object-contain"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="mx-auto h-3 w-[110%] -translate-x-[4.5%] rounded-b-xl border-[6px] border-t-0 border-[#1F2937] bg-[#1F2937] shadow-xl">
                          <div className="mx-auto h-1.5 w-20 rounded-b-md bg-[#374151]" />
                        </div>
                        <figcaption className="mt-3 text-center font-code text-[10px] text-muted">
                          Desktop 0{i + 1}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>

                <div className="mt-14">
                  <h3 className="font-code text-[10px] font-semibold tracking-[0.14em] uppercase text-muted">
                    Mobile
                  </h3>
                  <div className="mt-6 grid grid-cols-1 justify-items-center gap-8 min-[420px]:grid-cols-2 lg:grid-cols-4">
                    {project.deviceShowcase.mobile.map((src, i) => (
                      <figure key={src} className="w-[150px] sm:w-[190px] lg:w-[205px]">
                        <div className="relative rounded-[2rem] border-[7px] border-[#1F2937] bg-[#0B0F19] p-1 shadow-xl">
                          <span className="absolute left-1/2 top-2.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-[#1F2937]" />
                          <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.4rem]">
                            <Image
                              src={src}
                              alt={`${project.name} mobile view ${i + 1}`}
                              fill
                              sizes="(max-width: 420px) 150px, (max-width: 1024px) 190px, 205px"
                              className="object-contain"
                            />
                          </div>
                        </div>
                        <figcaption className="mt-3 text-center font-code text-[10px] text-muted">
                          Mobile 0{i + 1}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </section>
            ) : project.gallery ? (
              <section className="mt-8">
                <h2 className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                  Screenshots
                </h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.gallery.map((src) => (
                    <div
                      key={src}
                      className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-[#0B0F19]"
                    >
                      <Image
                        src={src}
                        alt={`${project.name} screenshot`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {project.metrics ? (
              <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-4 sm:p-7">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-display text-2xl font-extrabold accent-text sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-muted">{metric.label}</p>
                  </div>
                ))}
              </div>
            ) : null}

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              <section className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                  Problem
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink">{project.problem}</p>
              </section>
              <section className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                  My role
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink">{project.myRole}</p>
              </section>
            </div>

            <section className="mt-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                Result
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink">{project.result}</p>
              <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm leading-relaxed text-muted sm:text-base">
                {project.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full accent-bg" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-6 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-code text-[11px] font-semibold tracking-[0.16em] uppercase accent-text">
                Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-2 rounded-lg border border-line bg-bg px-3 py-1.5 text-xs font-medium text-ink sm:text-sm"
                  >
                    <TechIcon label={tech} className="h-4 w-4 accent-text" />
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.links.map((link) => (
                <LinkButton key={link.label} item={link} variant="solid" />
              ))}
              <Link
                href={`/projects/${next.slug}`}
                className="ml-auto inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-frontend"
              >
                Next: {next.name}
                <LuArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </DetailMotion>
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project)) }}
        />
      </main>
    </>
  );
}
