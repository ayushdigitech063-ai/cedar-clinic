import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin, categoryHead, categoryLoader } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/internal-medicine")({
  loader: () => categoryLoader("internal-medicine"),
  head: categoryHead,
  component: () => <CategoryPageFromAdmin catSlug="internal-medicine" title="Internal Medicine" />,
});
