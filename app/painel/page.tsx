"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { supabase } from "../../lib/supabase";

export default function PainelPage() {
  const router = useRouter();

  const [usuario, setUsuario] = useState<User | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;

    async function verificarUsuario() {
      const { data, error } = await supabase.auth.getUser();

      if (!ativo) return;

      if (error || !data.user) {
        router.replace("/login");
        return;
      }

      setUsuario(data.user);
      setCarregando(false);
    }

    verificarUsuario();

    return () => {
      ativo = false;
    };
  }, [router]);

  async function sair() {
    setErro("");

    const { error } = await supabase.auth.signOut({
      scope: "local",
    });

    if (error) {
      setErro("Não foi possível sair. Tente novamente.");
      return;
    }

    router.replace("/login");
    router.refresh();
  }

  if (carregando) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">
          Verificando sua conta...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-5xl">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Painel do Proprietário
            </h1>

            <p className="mt-2 text-gray-600">
              Bem-vindo ao Rota Livre!
            </p>
          </div>

          <button
            type="button"
            onClick={sair}
            className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
          >
            Sair da conta
          </button>

        </div>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold">
            Minha conta
          </h2>

          <p className="mt-4">
            <strong>Nome:</strong>{" "}
            {usuario?.user_metadata?.nome || "Não informado"}
          </p>

          <p className="mt-2">
            <strong>E-mail:</strong> {usuario?.email}
          </p>

        </section>

        <section className="mt-6 rounded-2xl bg-white p-6 shadow">

          <h2 className="text-xl font-bold">
            Meus espaços
          </h2>

          <p className="mt-3 text-gray-600">
            Em breve você poderá gerenciar seus anúncios aqui.
          </p>

          <Link
            href="/cadastrar"
            className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
          >
            + Cadastrar novo local
          </Link>

        </section>

        {erro && (
          <p role="alert" className="mt-4 text-red-600">
            {erro}
          </p>
        )}

      </div>
    </main>
  );
}