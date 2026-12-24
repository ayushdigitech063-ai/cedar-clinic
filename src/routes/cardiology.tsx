import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin, categoryHead, categoryLoader } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/cardiology")({
  loader: () => categoryLoader("cardiology"),
  head: categoryHead,
  component: () => <CategoryPageFromAdmin catSlug="cardiology" title="Cardiology" />,
});
