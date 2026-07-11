import { kicks } from "@/data/kicks";
import { createMotionDetailPage } from "@/lib/motion-detail-page";

export const dynamicParams = false;

const page = createMotionDetailPage({
  motions: kicks,
  categoryLabel: "キック",
  backHref: "/kicks",
  backLabel: "キック一覧",
});

export const { generateStaticParams, generateMetadata } = page;
export default page.MotionDetailPage;
