import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/cardiology")({
  component: () => <CategoryPageFromAdmin catSlug="cardiology" title="Cardiology" />,
});
