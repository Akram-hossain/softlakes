import { pageMeta } from "@/lib/seo";
import { Home } from "@/views/Home";

export const metadata = pageMeta("en", "home");
export default function Page() {
  return <Home lang="en" />;
}
