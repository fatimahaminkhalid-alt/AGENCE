import { ClientHomeView } from "@/components/dashboard/ClientViews";

// "absolute": the title as it is, without the site name added a second time
export const metadata = { title: { absolute: "لوحة التحكم | ايجنس" } };

export default function ClientHomePage() {
  return <ClientHomeView locale="ar" />;
}
