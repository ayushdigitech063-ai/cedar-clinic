import { createFileRoute } from "@tanstack/react-router";
import { ServiceDetailPage, serviceHead, serviceLoader } from "../dental/$slug";

export const Route = createFileRoute("/services/$category/$slug")({
  loader: serviceLoader,
  head: serviceHead,
  component: ServiceDetailPage,
});
