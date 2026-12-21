import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <Link
          href="/"
          className="text-2xl font-bold text-green-700"
        >
          🚐 Rota Livre
        </Link>

        <nav className="flex gap-6">

          <Link
            href="/"
            className="hover:text-green-600"
          >
            Início
          </Link>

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

        </nav>

      </div>
    </header>
  );
}