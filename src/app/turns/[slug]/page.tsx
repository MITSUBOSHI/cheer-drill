import { turns } from "@/data/turns";
import { createMotionDetailPage } from "@/lib/motion-detail-page";

export const dynamicParams = false;

const page = createMotionDetailPage({
  motions: turns,
  categoryLabel: "ターン",
  backHref: "/turns",
  backLabel: "ターン一覧",
});

export const { generateStaticParams, generateMetadata } = page;
export default page.MotionDetailPage;
