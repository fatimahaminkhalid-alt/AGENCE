import { ProviderHomeView } from "@/components/dashboard/ProviderViews";

// "absolute": the title as it is, without the site name added a second time
export const metadata = { title: { absolute: "لوحة التحكم | ايجنس" } };

export default function ProviderHomePage() {
  return <ProviderHomeView locale="ar" />;
}
