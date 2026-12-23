import { createFileRoute } from "@tanstack/react-router";
import { CategoryPageFromAdmin } from "@/components/CategoryPageFromAdmin";

export const Route = createFileRoute("/gynecology")({
  component: () => <CategoryPageFromAdmin catSlug="gynecology" title="Gynecology" />,
});
