import { pageMeta } from "@/lib/seo";
import { Services } from "@/views/Services";

export const metadata = pageMeta("en", "services");
export default function Page() {
  return <Services lang="en" />;
}
