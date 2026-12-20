"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { places } from "../../../data/places";

export default function LocalDetalhe() {
  const params = useParams();
  const id = Number(params.id);

  const [place, setPlace] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const locaisSalvos = JSON.parse(
      localStorage.getItem("locais") || "[]"
    );

    const locaisFormatados = locaisSalvos.map((local: any) => ({
      ...local,

      avaliacao: local.avaliacao || 5,

      anfitriao: local.anfitriao || "Anfitrião",

      endereco: local.endereco || `${local.cidade} - ${local.estado}`,

      mapa:
        local.mapa ||
        `https://www.google.com/maps?q=${local.cidade}`,

      infraestrutura:
        local.infraestrutura || [
          "Água Potável",
          "Energia Elétrica",
        ],

      regras:
        local.regras || [
          "Consultar proprietário",
        ],

      capacidade: local.capacidade || 1,

      checkin: local.checkin || "08:00",

      checkout: local.checkout || "18:00",

      petFriendly:
        local.petFriendly ?? true,

      galeria:
        local.galeria || [
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
          "https://images.unsplash.com/photo-1510798831971-661eb04b3739",
        ],
    }));

    const todosLocais = [
      ...places,
      ...locaisFormatados,
    ];

    const encontrado = todosLocais.find(
      (p) => p.id === id
    );

    setPlace(encontrado);
    setLoading(false);
  }, [id]);

  if (loading) {
  return (
    <main className="min-h-screen flex items-center justify-center">

      <div className="flex flex-col items-center gap-4">

        <div
          className="
            h-12
            w-12
            rounded-full
            border-4
            border-green-200
            border-t-green-600
            animate-spin
          "
        />

        <p className="text-gray-600">
          Carregando local...
        </p>

      </div>

    </main>
  );
}
  if (!place) {
    return (
      <main className="p-10">
        <h1>Local não encontrado</h1>
      </main>
    );
  }

  const whatsappUrl =
    `https://wa.me/${place.telefone}?text=` +
    encodeURIComponent(
      `Olá! Vi o anúncio ${place.nome} no Rota Livre e gostaria de saber sobre disponibilidade.`
    );

  return (
    <main className="max-w-6xl mx-auto p-8">

      <Link
        href="/locais"
        className="inline-flex items-center gap-2 mb-6 text-green-600 font-semibold hover:text-green-700"
      >
        ← Voltar para locais
      </Link>

      <div className="grid grid-cols-4 gap-4">

        <div className="col-span-3">
          <img
            src={place.galeria[0]}
            alt={place.nome}
            className="w-full h-[550px] object-cover rounded-2xl"
          />
        </div>

        <div className="flex flex-col gap-4">

          <img
            src={place.galeria[1]}
            alt=""
            className="h-[140px] object-cover rounded-xl"
          />

          <img
            src={place.galeria[2]}
            alt=""
            className="h-[140px] object-cover rounded-xl"
          />

          <img
            src={place.galeria[3]}
            alt=""
            className="h-[140px] object-cover rounded-xl"
          />

        </div>

      </div>

      <h1 className="text-4xl font-bold mt-8">
        {place.nome}
      </h1>

      <p className="text-gray-600 mt-2">
        📍 {place.cidade}/{place.estado}
      </p>

      <p className="text-gray-500 mt-2">
        {place.endereco}
      </p>

      <a
        href={place.mapa}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 mt-3 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
      >
        📍 Ver no Google Maps
      </a>

      <p className="mt-2 text-yellow-500">
        ⭐ {place.avaliacao}
      </p>

      <div className="mt-6 bg-gray-50 border rounded-xl p-4">

        <h3 className="font-bold text-lg">
          Anfitrião
        </h3>

        <p className="mt-2">
          👤 {place.anfitriao}
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-8">

        <div className="md:col-span-2">

          <p className="text-lg">
            {place.descricao}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4">

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="font-bold">Capacidade</p>
              <p>{place.capacidade} veículos</p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="font-bold">Pet Friendly</p>
              <p>{place.petFriendly ? "Sim" : "Não"}</p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="font-bold">Check-in</p>
              <p>{place.checkin}</p>
            </div>

            <div className="bg-gray-100 p-4 rounded-xl">
              <p className="font-bold">Check-out</p>
              <p>{place.checkout}</p>
            </div>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-4">
              Estrutura disponível
            </h2>

            <div className="flex flex-wrap gap-3">
              {place.infraestrutura.map((item: string) => (
                <span
                  key={item}
                  className="bg-green-100 text-green-700 px-4 py-2 rounded-full"
                >
                  ✅ {item}
                </span>
              ))}
            </div>

          </div>

          <div className="mt-8">

            <h2 className="text-2xl font-bold mb-4">
              Regras do Local
            </h2>

            <ul className="space-y-2">
              {place.regras.map((regra: string) => (
                <li key={regra}>
                  • {regra}
                </li>
              ))}
            </ul>

          </div>

        </div>

        <div>

          <div className="bg-white shadow-2xl rounded-2xl p-6 border sticky top-8">

            <p className="text-3xl font-bold text-green-600">
              R$ {place.preco}/noite
            </p>

            <p className="mt-3 text-gray-500">
              ⭐ {place.avaliacao}
            </p>

            <hr className="my-4" />

            <p className="text-sm text-gray-500">
              Reserve diretamente com o proprietário.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-6 text-center bg-green-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-700"
            >
              Reservar pelo WhatsApp
            </a>

          </div>

        </div>

      </div>

    </main>
  );
}