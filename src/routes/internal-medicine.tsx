import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/internal-medicine")({
  component: () => <CategoryPageFromAdmin catSlug="internal-medicine" title="Internal Medicine" />,
});
