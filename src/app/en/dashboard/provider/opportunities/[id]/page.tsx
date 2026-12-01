import { ProviderOpportunityView } from "@/components/dashboard/ProviderViews";
import { getOpportunity, getProviderData } from "@/lib/provider-data";

/**
 * Opportunity details page: /en/dashboard/provider/opportunities/2
 *
 * GitHub Pages hosts static files only, so Next.js has to build a page for each opportunity at build time.
 * generateStaticParams tells it which IDs to build, and dynamicParams = false means any other ID shows "not found".
 */
export function generateStaticParams() {
  return getProviderData("en").opportunities.map((o) => ({ id: o.id }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: `${getOpportunity(id, "en")?.title ?? "Opportunity details"} | AGENCE` };
}

export default async function OpportunityDetailsPage({ params }: Props) {
  const { id } = await params;
  return <ProviderOpportunityView id={id} locale="en" />;
}
