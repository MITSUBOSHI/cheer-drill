import { armMotions } from "@/data/arm-motions";
import { createMotionDetailPage } from "@/lib/motion-detail-page";

export const dynamicParams = false;

const page = createMotionDetailPage({
  motions: armMotions,
  categoryLabel: "アームモーション",
  backHref: "/arm-motions",
  backLabel: "アームモーション一覧",
});

export const { generateStaticParams, generateMetadata } = page;
export default page.MotionDetailPage;
