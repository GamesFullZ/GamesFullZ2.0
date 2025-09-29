import { Suspense } from "react";
import JuegosClient from "./JuegosClient";

export default function JuegosPage() {
  return (
    <Suspense fallback={<div className="text-center text-sm text-muted-foreground py-8">Cargando…</div>}>
      <JuegosClient />
    </Suspense>
  );
}