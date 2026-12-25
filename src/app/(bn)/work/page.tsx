import { pageMeta } from "@/lib/seo";
import { Work } from "@/views/Work";

export const metadata = pageMeta("bn", "work");
export default function Page() {
  return <Work lang="bn" />;
}
