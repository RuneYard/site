import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppDoor } from "@/components/apps-shelf";
import { apps, findAppBySlug } from "@/content/apps";

export function generateStaticParams() {
  return apps.map((app) => ({ slug: app.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = findAppBySlug(slug);
  if (!app) return { title: "Uygulamalar — RuneYard" };

  const title = `${app.name} (${app.badge.tr}) — Mobil Uygulama · RuneYard`;
  const description = app.line.tr;

  return {
    title,
    description,
    alternates: { canonical: `/uygulamalar/${app.slug}` },
    openGraph: {
      title,
      description,
      url: `https://www.runeyard.net/uygulamalar/${app.slug}`,
      type: "website",
      images: [{ url: app.image, alt: app.name }],
    },
  };
}

export default async function AppDoorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = findAppBySlug(slug);
  if (!app) notFound();

  const sameAs = [app.googlePlay, app.appStore].filter(Boolean);
  const operatingSystem =
    app.googlePlay && app.appStore
      ? "iOS, Android"
      : app.googlePlay
        ? "Android"
        : "iOS";
  const category =
    app.slug === "runewords" || app.slug === "granhult"
      ? "GameApplication"
      : "LifestyleApplication";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.line.tr,
    applicationCategory: category,
    operatingSystem,
    url: `https://www.runeyard.net/uygulamalar/${app.slug}`,
    image: `https://www.runeyard.net${app.image}`,
    author: {
      "@type": "Person",
      name: "Mehmet Akdeniz",
      url: "https://www.runeyard.net",
    },
    ...(sameAs.length > 0 ? { downloadUrl: sameAs[0], sameAs } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AppDoor slug={slug} />
    </>
  );
}
