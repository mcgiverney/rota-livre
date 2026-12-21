"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function CadastrarPage() {

  const router = useRouter();

  const [verificandoLogin, setVerificandoLogin] = useState(true);

useEffect(() => {
  let ativo = true;

  async function verificarLogin() {
    const { data, error } = await supabase.auth.getUser();

    if (!ativo) return;

    if (error || !data.user) {
      router.replace("/login");
      return;
    }

    setVerificandoLogin(false);
  }

  verificarLogin();

  return () => {
    ativo = false;
  };
}, [router]);

  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [preco, setPreco] = useState("");
  const [telefone, setTelefone] = useState("");
  const [descricao, setDescricao] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const novoLocal = {
    id: Date.now(),
    nome,
    cidade,
    estado,
    preco: Number(preco),
    telefone,
    descricao,
  };

  const locaisSalvos = JSON.parse(
    localStorage.getItem("locais") || "[]"
  );

  locaisSalvos.push(novoLocal);

  localStorage.setItem(
    "locais",
    JSON.stringify(locaisSalvos)
  );

  alert("Local cadastrado com sucesso!");

  console.log(locaisSalvos);

  setNome("");
  setCidade("");
  setEstado("");
  setPreco("");
  setTelefone("");
  setDescricao("");
};
if (verificandoLogin) {
  return (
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
          Verificando sua conta...
        </p>

      </div>
    </main>
  );
}
  return (
    <main className="max-w-3xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-8">
        Cadastrar Local
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          type="text"
          placeholder="Nome do Local"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <input
          type="text"
          placeholder="Cidade"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <input
          type="text"
          placeholder="Estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <input
          type="number"
          placeholder="Preço por noite"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <input
          type="text"
          placeholder="WhatsApp"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          className="w-full border p-3 rounded-xl"
        />

        <textarea
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          className="w-full border p-3 rounded-xl h-40"
        />

        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-4 rounded-xl"
        >
          Cadastrar Local
        </button>
      </form>
    </main>
  );
}