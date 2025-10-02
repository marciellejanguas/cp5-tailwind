import PostCard from "./components/PostCard";

export default function Home() {
  const posts = [
    {
      title: "Minha viagem para Los Angeles",
      image: "/img/losangeles.jpg",
      excerpt: "Descubra as praias incríveis e o clima vibrante de LA..."
    },
    {
      title: "Aventura no Havaí",
      image: "/img/hawaii01.jpg",
      excerpt: "Um paraíso tropical com ondas perfeitas e paisagens inesquecíveis..."
    },
    {
      title: "Minha mala de viagem",
      image: "/img/malaviagem.jpg",
      excerpt: "O que eu coloquei na minha mala de viagem..."
    },
    {
      title: "Custo",
      image: "/img/custoviagem.jpg",
      excerpt: "Quanto eu gastei até agora?"
    }
  ];

  return (
    <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      {posts.map((post, index) => (
        <PostCard key={index} {...post} />
      ))}
    </main>
  );
}
