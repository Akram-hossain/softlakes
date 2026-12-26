import { policyMeta } from "@/lib/seo";
import { Policy } from "@/views/Policy";

export const metadata = policyMeta("bn", "privacy");
export default function Page() {
  return <Policy lang="bn" page="privacy" />;
}
