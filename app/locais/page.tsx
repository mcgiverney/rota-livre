"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { places } from "../../data/places";

export default function LocaisPage() {
  const [locais, setLocais] = useState<any[]>([]);

  useEffect(() => {
    const locaisSalvos = JSON.parse(
      localStorage.getItem("locais") || "[]"
    );

    setLocais([...places, ...locaisSalvos]);
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 mb-6 text-green-600 font-semibold hover:text-green-700"
      >
        ← Voltar para página inicial
      </Link>

      <h1 className="text-4xl font-bold mb-8">
        Locais Disponíveis
      </h1>

      <div className="grid gap-6">

        {locais.map((local) => (

          <Link
            key={local.id}
            href={`/locais/${local.id}`}
          >
          <div className="bg-white rounded-xl p-6 shadow hover:shadow-lg transition cursor-pointer">

              <h2 className="text-2xl font-bold">
                {local.nome}
              </h2>

              < p className="mt-2">
              📍 {local.cidade} - {local.estado}
              </p>

              <p className="mt-2 text-green-600 font-bold">
                R$ {local.preco} por noite
              </p>

          </div>
        </Link>

        ))}

      </div>

    </main>
  );
}
