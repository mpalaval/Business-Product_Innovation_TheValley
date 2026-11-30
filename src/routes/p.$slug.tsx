import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/p/$slug")({
  beforeLoad: () => { throw redirect({ to: "/perfil" }); },
});
