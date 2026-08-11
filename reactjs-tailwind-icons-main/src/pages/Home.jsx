import {
  FiArrowRight,
  FiCheckCircle,
  FiCoffee,
  FiHeart,
  FiMapPin,
  FiShoppingBag,
  FiStar,
  FiTruck,
} from "react-icons/fi";

import Header from "../components/Header";
import Footer from "../components/Footer";

import bannerHome from "../assets/banner1home.png";
import fundoHome from "../assets/fundohome.png";
import saltoImg from "../assets/salto.png";
import feedback from "../assets/feedback.png";
import limpeza from "../assets/limpeza.png";
import cardapio from "../assets/cardapio.png";

function Home() {
  const beneficios = [
    {
      imagem: feedback,
      icone: <FiHeart size={21} />,
      titulo: "Feito com carinho",
      descricao:
        "Cada bebida é preparada com cuidado para transformar uma simples pausa em um momento especial.",
    },
    {
      imagem: limpeza,
      icone: <FiCheckCircle size={21} />,
      titulo: "Qualidade sempre",
      descricao:
        "Escolhemos ingredientes de qualidade e cuidamos de cada detalhe para entregar o melhor sabor.",
    },
    {
      imagem: cardapio,
      icone: <FiCoffee size={21} />,
      titulo: "Para todos os gostos",
      descricao:
        "Cafés, bebidas geladas e doces deliciosos para você encontrar sua nova combinação favorita.",
    },
  ];

  const servicos = [
    {
      icone: <FiCoffee size={24} />,
      titulo: "Cafeteria",
      descricao:
        "Um espaço aconchegante para tomar seu café, conversar e aproveitar o momento.",
    },
    {
      icone: <FiShoppingBag size={24} />,
      titulo: "Delivery",
      descricao:
        "Peça suas bebidas e doces favoritos sem precisar sair de casa.",
    },
    {
      icone: <FiMapPin size={24} />,
      titulo: "Nossas cafeterias",
      descricao:
        "Encontre uma Ice Brew perto de você e venha conhecer nosso espaço.",
    },
    {
      icone: <FiTruck size={24} />,
      titulo: "Encomendas",
      descricao:
        "Faça encomendas para deixar seus encontros e comemorações ainda mais especiais.",
    },
  ];

  const depoimentos = [
    {
      nome: "Ana Clara",
      role: "Cliente Frequente",
      foto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
      comentario:
        "A Ice Brew virou meu lugar favorito para tomar café! O ambiente é lindo, as bebidas geladas são maravilhosas e o atendimento é impecável.",
    },
    {
      nome: "Lucas Martins",
      role: "Amante de Cold Brew",
      foto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      comentario:
        "Sempre que quero um espaço calmo para conversar ou trabalhar, escolho a Ice Brew. Tudo é preparado com muito capricho!",
    },
    {
      nome: "Marina Souza",
      role: "Fã de Bebidas Geladas",
      foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      comentario:
        "Eu simplesmente amo as combinações com matcha e cold brew! Dá para perceber o cuidado em cada detalhe.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden text-black">

      <Header />

      
      <section className="mx-auto mt-[14px] w-[92%] max-w-[1100px]">

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[35%_65%]">

          <div className="flex flex-col items-center text-center md:items-start md:text-left">

            <h1 className="font-caveat text-[55px] font-bold leading-[0.8] md:text-[68px] text-[#8a603b]">
              ICE ®
              <br />
              BREW
            </h1>

            <p className="mt-4 max-w-[240px] text-[13px] leading-relaxed text-gray-800">
              Uma bebida gelada e um momento só seu.
              Porque os melhores momentos começam com uma boa escolha.
            </p>

            <a
              href="/cardapio"
              className="mt-5 flex items-center gap-2 rounded-full bg-[#f9ac00] px-6 py-2.5 text-[11px] font-bold text-black shadow-md transition duration-300 hover:scale-105"
            >
              ver nosso cardápio
              <FiArrowRight size={14} />
            </a>

          </div>

          <div className="flex justify-center md:justify-end">

            <img
              src={bannerHome}
              alt="Bebida Ice Brew"
              className="max-h-[300px] w-full max-w-[500px] object-cover max-h-[360px]"
        
            />

          </div>

        </div>

      </section>




      <section className="mx-auto mt-[70px] w-[92%] max-w-[1100px]">

        <div className="relative overflow-hidden l min-h-[380px] flex items-center p-8">

          <img
            src={fundoHome}
            alt="Fundo sobre nós"
            className="absolute inset-0 h-full w-full object-cover brightness-95"
          />

          <div className="relative z-10 max-w-[550px] rounded-2xl bg-white/80 p-6 md:p-8 ">

            <h2 className="font-caveat text-[45px] font-bold leading-none md:text-[58px]">
              Sobre nós
            </h2>

            <p className="mt-4 text-[13px] leading-[1.8] text-gray-800">
              A Ice Brew nasceu da paixão por bebidas especiais
              e pequenos momentos que fazem o nosso dia melhor.
            </p>

            <p className="mt-3 text-[13px] leading-[1.8] text-gray-800">
              Criamos um espaço acolhedor onde você pode parar,
              respirar e aproveitar algo gostoso. Nosso cardápio reúne
              sabores clássicos e combinações diferentes para deixar
              cada visita com um gostinho de quero mais.
            </p>

            <p className="mt-3 text-[13px] leading-[1.8] text-gray-800 font-medium">
              Mais do que servir café, queremos fazer parte das suas
              histórias, encontros e momentos favoritos.
            </p>

          </div>

        </div>

      </section>



      <section className="mx-auto mt-[80px] w-[92%] max-w-[1100px]">

        <h2 className="text-center font-caveat text-[55px] font-bold leading-none md:text-[68px] text-[#f9ac00]">
          Benefícios
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          {beneficios.map((beneficio) => (
            <article
              key={beneficio.titulo}
              className="overflow-hidden rounded-[20px] bg-white/75 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <img
                src={beneficio.imagem}
                alt={beneficio.titulo}
                className="h-[145px] w-full object-cover"
              />

              <div className="p-6">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#f9ac00]">
                  {beneficio.icone}
                </div>

                <h3 className="font-caveat text-[31px] font-bold">
                  {beneficio.titulo}
                </h3>

                <p className="mt-2 text-[12px] leading-[1.7] text-gray-700">
                  {beneficio.descricao}
                </p>

              </div>

            </article>
          ))}

        </div>

      </section>


  

      <section className="mx-auto mt-[90px] w-[92%] max-w-[1100px]">

        <div className="grid items-center gap-10 md:grid-cols-2">

          <div>

            <h2 className="font-caveat text-[58px] font-bold leading-none md:text-[70px] text-[#8bcfc6]">
              Serviços
            </h2>

            <p className="mt-4 max-w-[400px] text-[13px] leading-[1.8] text-gray-800">
              Pensamos em diferentes formas de levar a experiência
              Ice Brew até você, seja dentro da nossa cafeteria ou
              no conforto da sua casa.
            </p>

          </div>

          <div className="flex justify-center">

            <img
              src={saltoImg}
              alt="Serviços Ice Brew"
              className="h-[260px] w-full max-w-[450px] rounded-2xl object-cover shadow-md md:h-[300px]"
              onError={(e) => { e.currentTarget.src = "/assets/salto.png"; }}
            />

          </div>

        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {servicos.map((servico) => (
            <article
              key={servico.titulo}
              className="rounded-[18px] bg-white/70 p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#8bcfc6]">
                {servico.icone}
              </div>

              <h3 className="mt-4 font-caveat text-[30px] font-bold">
                {servico.titulo}
              </h3>

              <p className="mt-2 text-[11px] leading-[1.7] text-gray-700">
                {servico.descricao}
              </p>

            </article>
          ))}

        </div>

      </section>


     

      <section className="mx-auto mt-[100px] w-[92%] max-w-[1100px]">

        <div className="text-center">

          <p className="text-[11px] font-semibold uppercase tracking-[4px]">
            o que nossos clientes dizem
          </p>

          <h2 className="mt-2 font-caveat text-[60px] font-bold leading-none md:text-[75px] text-[#8a603b]">
            Depoimentos
          </h2>

          <p className="mx-auto mt-4 max-w-[550px] text-[12px] leading-[1.7] text-gray-700">
            Nada melhor do que ouvir quem já viveu a experiência Ice Brew.
            Confira alguns dos nossos comentários favoritos.
          </p>

        </div>


        <div className="mt-10 grid gap-6 md:grid-cols-3">

          {depoimentos.map((depoimento) => (
            <article
              key={depoimento.nome}
              className="relative flex flex-col justify-between rounded-[22px] border border-gray-100 bg-white/85 p-7 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div>
                <div className="flex gap-1 text-[#f9ac00]">
                  <FiStar fill="currentColor" size={16} />
                  <FiStar fill="currentColor" size={16} />
                  <FiStar fill="currentColor" size={16} />
                  <FiStar fill="currentColor" size={16} />
                  <FiStar fill="currentColor" size={16} />
                </div>

                <p className="mt-5 text-[13px] italic leading-[1.8] text-gray-700">
                  “{depoimento.comentario}”
                </p>
              </div>

              <div className="mt-6 flex items-center gap-4 pt-4 border-t border-gray-100">

                <img
                  src={depoimento.foto}
                  alt={`Foto de ${depoimento.nome}`}
                  className="h-14 w-14 rounded-full border-2 border-[#8bcfc6] object-cover shadow-sm"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/feedback.png";
                  }}
                />

                <div>

                  <h3 className="font-caveat text-[26px] font-bold leading-tight">
                    {depoimento.nome}
                  </h3>

                  <p className="text-[10px] font-medium text-[#8bcfc6]">
                    {depoimento.role || "cliente Ice Brew"}
                  </p>

                </div>

              </div>

            </article>
          ))}

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Home;