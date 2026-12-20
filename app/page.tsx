import {
  Caravan,
  MapPin,
  Wifi,
  Droplets,
  Zap,
  ShowerHead,
} from "lucide-react";

import Link from "next/link";

export default function HomePage() {
  return (
    
    <main className="min-h-screen bg-white">
      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Caravan className="h-8 w-8 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">
              Rota Livre
            </span>
          </div>

          <nav className="hidden md:flex gap-8 text-gray-700">
            <Link
              href="/locais"
              className="hover:text-green-600"
            >

              Explorar
            </Link>
            <Link
              href="/cadastrar"
              className="hover:text-green-600"
            >
              Cadastrar Local
            </Link>
            <Link
              href="/login"
              className="hover:text-green-600"
            >
              Entrar
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="relative">
        <div
          className="h-[600px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
          }}
        >
          <div className="absolute inset-0 bg-black/50" />

          <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-6 text-center">
            <h1 className="max-w-4xl text-5xl font-bold text-white md:text-6xl">
              Encontre locais seguros para seu motorhome
            </h1>

            <p className="mt-6 max-w-2xl text-xl text-gray-200">
              Descubra campings, chácaras, fazendas e espaços privados para
              pernoitar durante sua viagem.
            </p>

            {/* BUSCA */}
            <div className="mt-10 flex w-full max-w-3xl flex-col gap-3 rounded-2xl bg-white p-4 shadow-xl md:flex-row">
              <div className="flex flex-1 items-center gap-3 rounded-xl border px-4 py-3">
                <MapPin className="text-gray-500" />
                <input
                  type="text"
                  placeholder="Digite uma cidade..."
                  className="w-full outline-none"
                />
              </div>

              <Link
                href="/locais"
                className="rounded-xl bg-green-600 px-8 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                Buscar Locais
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">
            Estruturas Disponíveis
          </h2>

          <div className="grid gap-8 md:grid-cols-4">
            <div className="rounded-2xl border p-6 text-center">
              <Droplets className="mx-auto mb-4 h-12 w-12 text-blue-500" />
              <h3 className="font-semibold">Água Potável</h3>
              <p className="mt-2 text-gray-600">
                Locais com abastecimento para sua viagem.
              </p>
            </div>

            <div className="rounded-2xl border p-6 text-center">
              <Zap className="mx-auto mb-4 h-12 w-12 text-yellow-500" />
              <h3 className="font-semibold">Energia Elétrica</h3>
              <p className="mt-2 text-gray-600">
                Pontos de energia para motorhomes e vans.
              </p>
            </div>

            <div className="rounded-2xl border p-6 text-center">
              <ShowerHead className="mx-auto mb-4 h-12 w-12 text-green-500" />
              <h3 className="font-semibold">Banheiro</h3>
              <p className="mt-2 text-gray-600">
                Conforto e praticidade durante a estadia.
              </p>
            </div>

            <div className="rounded-2xl border p-6 text-center">
              <Wifi className="mx-auto mb-4 h-12 w-12 text-purple-500" />
              <h3 className="font-semibold">Wi-Fi</h3>
              <p className="mt-2 text-gray-600">
                Continue conectado onde estiver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LOCAIS EM DESTAQUE */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-4xl font-bold">
            Locais em Destaque
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { 
                id: 1,
                nome: "Chácara do João",
                cidade: "São Roque - SP",
                valor: "R$ 45/noite",
              },
              { 
                id: 2,
                nome: "Camping Serra Azul",
                cidade: "Campos do Jordão - SP",
                valor: "R$ 60/noite",
              },
              { 
                id: 3,
                nome: "Fazenda Horizonte",
                cidade: "Atibaia - SP",
                valor: "R$ 50/noite",
              },
            ].map((local, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:shadow-xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                  alt={local.nome}
                  className="h-56 w-full object-cover"
                />

                <div className="p-5">
                  <h3 className="text-xl font-bold">{local.nome}</h3>

                  <p className="mt-2 text-gray-600">{local.cidade}</p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-bold text-green-600">
                      {local.valor}
                    </span>

                    <Link
                      href={`/locais/${local.id}`}
                      className="rounded-lg bg-green-600 px-4 py-2 text-white"
                    >
                      Ver Local
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-600 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center text-white">
          <h2 className="text-4xl font-bold">
            Tem um espaço disponível?
          </h2>

          <p className="mt-4 text-lg">
            Cadastre sua chácara, camping, fazenda ou estacionamento e comece
            a receber viajantes.
          </p>

          <Link
            href="/cadastrar"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-semibold text-green-600"
          >
            Cadastrar Meu Espaço
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-gray-500">
          © 2026 Rota Livre - Todos os direitos reservados.
        </div>
      </footer>
    </main>
  );
}