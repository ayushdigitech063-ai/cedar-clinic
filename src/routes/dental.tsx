import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/dental")({
  component: () => <CategoryPageFromAdmin catSlug="dental" title="Dental Care" />,
});
