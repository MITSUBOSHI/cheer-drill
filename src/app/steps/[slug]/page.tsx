import { steps } from "@/data/steps";
import { createMotionDetailPage } from "@/lib/motion-detail-page";

export const dynamicParams = false;

const page = createMotionDetailPage({
  motions: steps,
  categoryLabel: "ステップ",
  backHref: "/steps",
  backLabel: "ステップ一覧",
});

export const { generateStaticParams, generateMetadata } = page;
export default page.MotionDetailPage;
