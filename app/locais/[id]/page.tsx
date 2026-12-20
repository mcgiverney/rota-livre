import { Suspense } from "react";
import LocalDetalheClient from "./LocalDetalheClient";

export default function LocalDetalhePage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen flex items-center justify-center">

          <div className="flex flex-col items-center gap-4">

            <div
              className="
                h-12 w-12
                rounded-full
                border-4
                border-green-200
                border-t-green-600
                animate-spin
              "
            />

            <p className="text-gray-600">
              Carregando informações do local...
            </p>

          </div>

        </main>
      }
    >
      <LocalDetalheClient />
    </Suspense>
  );
}