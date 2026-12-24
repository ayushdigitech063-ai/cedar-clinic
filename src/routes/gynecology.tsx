import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin, categoryHead, categoryLoader } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/gynecology")({
  loader: () => categoryLoader("gynecology"),
  head: categoryHead,
  component: () => <CategoryPageFromAdmin catSlug="gynecology" title="Gynecology" />,
});
