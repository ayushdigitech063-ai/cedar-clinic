import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin, categoryHead, categoryLoader } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/dermatology")({
  loader: () => categoryLoader("dermatology"),
  head: categoryHead,
  component: () => <CategoryPageFromAdmin catSlug="dermatology" title="Dermatology" />,
});
