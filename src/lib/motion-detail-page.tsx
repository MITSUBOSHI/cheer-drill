import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { Motion } from "@/types";
import { MotionDetail } from "@/components/MotionDetail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** カテゴリ別モーション詳細ページのroute exports一式を生成する */
export function createMotionDetailPage({
  motions,
  categoryLabel,
  backHref,
  backLabel,
}: {
  motions: Motion[];
  categoryLabel: string;
  backHref: string;
  backLabel: string;
}) {
  const findMotion = (slug: string) => motions.find((m) => m.slug === slug);

  function generateStaticParams() {
    return motions.map((m) => ({ slug: m.slug }));
  }

  async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const motion = findMotion(slug);
    if (!motion) return {};
    return {
      title: `${motion.nameJa} | ${categoryLabel} | チアドリル`,
      description: motion.description,
    };
  }

  async function MotionDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const motion = findMotion(slug);
    if (!motion) notFound();

    return (
      <MotionDetail motion={motion} backHref={backHref} backLabel={backLabel} />
    );
  }

  return { generateStaticParams, generateMetadata, MotionDetailPage };
}
