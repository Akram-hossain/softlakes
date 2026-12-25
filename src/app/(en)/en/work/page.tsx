import { pageMeta } from "@/lib/seo";
import { Work } from "@/views/Work";

export const metadata = pageMeta("en", "work");
export default function Page() {
  return <Work lang="en" />;
}
