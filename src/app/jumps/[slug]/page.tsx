import { jumps } from "@/data/jumps";
import { createMotionDetailPage } from "@/lib/motion-detail-page";

export const dynamicParams = false;

const page = createMotionDetailPage({
  motions: jumps,
  categoryLabel: "ジャンプ",
  backHref: "/jumps",
  backLabel: "ジャンプ一覧",
});

export const { generateStaticParams, generateMetadata } = page;
export default page.MotionDetailPage;
