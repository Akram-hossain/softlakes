import { policyMeta } from "@/lib/seo";
import { Policy } from "@/views/Policy";

export const metadata = policyMeta("bn", "refunds");
export default function Page() {
  return <Policy lang="bn" page="refunds" />;
}
