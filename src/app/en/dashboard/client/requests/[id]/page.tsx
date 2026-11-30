import { ClientRequestView } from "@/components/dashboard/ClientViews";
import { getClientData, getRequest } from "@/lib/client-data";

/**
 * Request details page: /en/dashboard/client/requests/1
 *
 * GitHub Pages hosts static files only, so Next.js has to build a page for each request at build time.
 * generateStaticParams tells it which IDs to build, and dynamicParams = false means any other ID shows "not found".
 * When you connect a database, this function fetches the IDs from it.
 */
export function generateStaticParams() {
  return getClientData("en").requests.map((r) => ({ id: r.id }));
}
export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return { title: `${getRequest(id, "en")?.title ?? "Request details"} | AGENCE` };
}

export default async function RequestDetailsPage({ params }: Props) {
  const { id } = await params;
  return <ClientRequestView id={id} locale="en" />;
}
