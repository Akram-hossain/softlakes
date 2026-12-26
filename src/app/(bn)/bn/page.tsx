import { pageMeta } from "@/lib/seo";
import { Home } from "@/views/Home";

export const metadata = pageMeta("bn", "home");
export default function Page() {
  return <Home lang="bn" />;
}
