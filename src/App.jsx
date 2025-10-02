import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import PostCard from "./components/PostCard";
import Footer from "./components/Footer";

function App() {
  const [page, setPage] = useState("home");

  const posts = [
    {
      title: "Minha viagem para Los Angeles",
      image: "/img/losangeles.jpg",
      excerpt: "Descubra as praias incríveis e o clima vibrante de LA"
    },
    {
      title: "Aventura no Havaí",
      image: "/img/hawaii01.jpg",
      excerpt: "Um paraíso tropical com ondas perfeitas e paisagens inesquecíveis"
    },
    {
      title: "Minha mala de viagem",
      image: "/img/malaviagem.webp",
      excerpt: "O que eu coloquei na minha mala de viagem?"
    },
    {
      title: "Custo",
      image: "/img/custoviagem.jpg",
      excerpt: "Quanto eu gastei até agora?"
    }
  ];

  return (
    <div className="min-h-svh flex flex-col">

      <Header setPage={setPage} />

      <main className="max-w-7xl mx-auto p-6">
        {page === "home" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post, i) => <PostCard key={i} {...post} />)}
          </div>
        )}

        {page === "about" && (
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold text-indigo-600 mb-4">Sobre mim</h2>
            <p className="text-gray-700">
              Olá! Eu sou apaixonada por viagens, novas culturas e experiências únicas.
              Este blog é um espaço para compartilhar minhas aventuras pelo mundo 🌍✈️.
            </p>
          </div>
        )}

        {page === "contact" && (
          <div className="bg-white shadow-md rounded-lg p-6">
            <h2 className="text-2xl font-bold text-indigo-600 mb-4">Contato</h2>
            <form className="space-y-4">
              <input type="text" placeholder="Seu nome" className="w-full border rounded p-2"/>
              <input type="email" placeholder="Seu e-mail" className="w-full border rounded p-2"/>
              <textarea placeholder="Sua mensagem" className="w-full border rounded p-2"></textarea>
              <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700">
                Enviar
              </button>
            </form>
          </div>
        )}
      </main>
      <Footer/>
    </div>
  );
}

export default App;