import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin, categoryHead, categoryLoader } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/dental")({
  loader: () => categoryLoader("dental"),
  head: categoryHead,
  component: () => <CategoryPageFromAdmin catSlug="dental" title="Dental Care" />,
});
