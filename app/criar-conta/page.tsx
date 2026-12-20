"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";

type TipoUsuario = "viajante" | "proprietario";

export default function CriarContaPage() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [tipo, setTipo] = useState<TipoUsuario>("viajante");

  const [loading, setLoading] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");

  async function criarConta(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setErro("");
    setMensagem("");

    try {
      const { error } = await supabase.auth.signUp({
        email: email.trim(),
        password: senha,

        options: {
          data: {
            nome: nome.trim(),
            tipo,
          },

          emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/login`,
        },
      });

      if (error) {
        setErro(error.message);
        return;
      }

      setMensagem(
        "Se este e-mail estiver disponível para cadastro, você receberá uma mensagem de confirmação. Caso já tenha uma conta, utilize a opção Entrar."
      );
    } catch {
      setErro("Não foi possível criar a conta. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-12">
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">

        <Link
          href="/"
          className="font-semibold text-green-700"
        >
          ← Voltar para o início
        </Link>

        <h1 className="mt-6 text-3xl font-bold text-gray-900">
          Criar conta no Rota Livre
        </h1>

        <p className="mt-2 text-gray-600">
          Escolha como deseja utilizar nossa plataforma.
        </p>

        <form
          onSubmit={criarConta}
          className="mt-8 space-y-5"
        >

          {/* TIPO DE USUÁRIO */}

          <fieldset>
            <legend className="mb-3 font-semibold">
              Como você deseja utilizar o Rota Livre?
            </legend>

            <div className="grid gap-3 sm:grid-cols-2">

              <label
                className={`cursor-pointer rounded-xl border-2 p-4 ${
                  tipo === "viajante"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="tipo"
                  value="viajante"
                  checked={tipo === "viajante"}
                  onChange={() => setTipo("viajante")}
                  className="mr-2"
                />

                <span className="font-bold">
                  🚐 Sou Viajante
                </span>

                <p className="mt-2 text-sm text-gray-600">
                  Quero encontrar locais para estacionar e pernoitar.
                </p>
              </label>

              <label
                className={`cursor-pointer rounded-xl border-2 p-4 ${
                  tipo === "proprietario"
                    ? "border-green-600 bg-green-50"
                    : "border-gray-200"
                }`}
              >
                <input
                  type="radio"
                  name="tipo"
                  value="proprietario"
                  checked={tipo === "proprietario"}
                  onChange={() => setTipo("proprietario")}
                  className="mr-2"
                />

                <span className="font-bold">
                  🏡 Sou Proprietário
                </span>

                <p className="mt-2 text-sm text-gray-600">
                  Quero anunciar meus espaços e receber viajantes.
                </p>
              </label>

            </div>
          </fieldset>

          {/* NOME */}

          <div>
            <label
              htmlFor="nome"
              className="mb-2 block font-medium"
            >
              Nome completo
            </label>

            <input
              id="nome"
              type="text"
              required
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="Seu nome completo"
            />
          </div>

          {/* EMAIL */}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-medium"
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

          {/* SENHA */}

          <div>
            <label
              htmlFor="senha"
              className="mb-2 block font-medium"
            >
              Senha
            </label>

            <input
              id="senha"
              type="password"
              required
              minLength={6}
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="Crie uma senha"
            />
          </div>

          {/* MENSAGENS */}

          {erro && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-700"
            >
              {erro}
            </p>
          )}

          {mensagem && (
            <div
              role="status"
              className="rounded-xl bg-green-50 p-4 text-sm text-green-800"
            >
              <p>{mensagem}</p>

              <Link
                href="/login"
                className="mt-3 inline-block font-bold underline"
              >
                Já tenho uma conta. Fazer login
              </Link>
            </div>
          )}

          {/* BOTÃO */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-green-600 p-4 font-bold text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Criando conta..." : "Criar minha conta"}
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Já possui uma conta?
        </p>

        <Link
          href="/login"
          className="mt-2 block text-center font-bold text-green-700 hover:underline"
        >
          Entrar no Rota Livre
        </Link>

      </div>
    </main>
  );
}