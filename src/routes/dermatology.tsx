import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/dermatology")({
  component: () => <CategoryPageFromAdmin catSlug="dermatology" title="Dermatology" />,
});
