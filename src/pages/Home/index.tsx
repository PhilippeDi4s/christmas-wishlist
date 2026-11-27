import { useEffect } from "react";
import { Link } from "react-router";

export default function Home() {
  useEffect(() => {
    document.title = "Amigo Secreto da Jubs | Natal";
  }, []);

  return (
    <div className="home-page">
      <main className="home-panel">
        <section className="home-content">
          <span className="font-bold text-2xl">Lista de amigo secreto</span>
          <span className="text-red-800 font-bold text-2xl">da Jubs</span>
          <span className="text-gray-500 text-center">
            Esta é a minha lista de presentes, feita com carinho para inspirar
            uma surpresa especial.
          </span>
          <Link
            className="mt-5 px-5 py-3 rounded-4xl bg-red-800 text-white font-semibold drop-shadow-sm transition duration-300 drop-shadow-red-800 hover:scale-105 hover:bg-red-700"
            to="/gifts-list"
          >
            Ver Presentes
          </Link>
        </section>
      </main>
    </div>
  );
}
