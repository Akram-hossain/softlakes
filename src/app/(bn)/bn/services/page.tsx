import { pageMeta } from "@/lib/seo";
import { Services } from "@/views/Services";

export const metadata = pageMeta("bn", "services");
export default function Page() {
  return <Services lang="bn" />;
}
