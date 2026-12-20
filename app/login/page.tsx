"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  async function entrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setErro("");
    setMensagem("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha,
      });

      if (error) {
        setErro(error.message);
        return;
      }

      router.push("/painel");
      router.refresh();
    } catch {
      setErro("Não foi possível conectar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <Link
          href="/"
          className="text-green-700 font-semibold"
        >
          ← Voltar para o início
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Entrar no Rota Livre
        </h1>

        <p className="mt-2 text-gray-600">
          Acesse sua conta para gerenciar seus espaços.
        </p>

        <form onSubmit={entrar} className="mt-8 space-y-5">

          <div>
            <label
              htmlFor="email"
              className="block mb-2 font-medium"
            >
              E-mail
            </label>

            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="seuemail@exemplo.com"
            />
          </div>

          <div>
            <label
              htmlFor="senha"
              className="block mb-2 font-medium"
            >
              Senha
            </label>

            <input
              id="senha"
              type="password"
              required
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="Sua senha"
            />
          </div>

          {erro && (
            <p role="alert" className="text-red-600 text-sm">
              {erro}
            </p>
          )}

          {mensagem && (
            <p className="text-green-700 text-sm">
              {mensagem}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-green-600 p-4 font-bold text-white hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Ainda não tem conta?
        </p>

        <Link
          href="/criar-conta"
          className="mt-3 block text-center font-bold text-green-700 hover:underline"
        >
          Criar minha conta
        </Link>

      </div>
    </main>
  );
}
