import { policyMeta } from "@/lib/seo";
import { Policy } from "@/views/Policy";

export const metadata = policyMeta("en", "terms");
export default function Page() {
  return <Policy lang="en" page="terms" />;
}
