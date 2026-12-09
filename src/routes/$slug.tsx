import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/$slug")({
  component: LegacySlugRedirect,
});

function LegacySlugRedirect() {
  const { slug } = Route.useParams();
  return <Navigate to="/services/dental/$slug" params={{ slug }} replace />;
}
