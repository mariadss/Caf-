import Header from "../components/Header";
import Footer from "../components/Footer";
import bannerCafeterias from "../assets/bannercafeterias.png";
import estabelecimento1 from "../assets/estabelecimento1.png";
import cafeBalcao from "../assets/cafenobalcao.png";
import estabelecimento2 from "../assets/estabelecimento2.png";

function Cafeterias() {
  const unidades = [
    {
      nome: "Unidade Jardins",
      endereco: "Alameda Santos, 1420 - Jardins, São Paulo",
      horario: "Segunda a Domingo: 07h às 21h",
      imagem: estabelecimento1,
      fallback: "/assets/estabelecimento1.png",
    },
    {
      nome: "Unidade Vila Madalena",
      endereco: "Rua Harmonia, 530 - Vila Madalena, São Paulo",
      horario: "Segunda a Domingo: 08h às 22h",
      imagem: cafeBalcao,
      fallback: "/assets/cafenobalcao.png",
    },
    {
      nome: "Unidade Pinheiros",
      endereco: "Rua dos Pinheiros, 890 - Pinheiros, São Paulo",
      horario: "Segunda a Domingo: 07h30 às 20h30",
      imagem: estabelecimento2,
      fallback: "/assets/estabelecimento2.png",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden text-black">

      <section className="relative h-[320px] w-full overflow-hidden md:h-[380px]">
        <img
          src={bannerCafeterias}
          alt="Cafeterias Ice Brew"
          className="absolute inset-0 h-full w-full object-cover brightness-90"
          onError={(e) => { e.currentTarget.src = "/assets/bannercafeterias.png"; }}
        />

        <div className="absolute left-0 top-0 z-20 w-full pt-2">
          <Header />
        </div>

        <div className="absolute bottom-[40px] left-[6%] z-20">
          <h1 className="font-['Caveat'] text-[55px] font-bold text-white drop-shadow-md md:text-[75px]">
            Nossas Cafeterias
          </h1>
        </div>
      </section>

      <section className="mx-auto mt-[50px] w-[90%] max-w-[1000px] pb-[60px]">
        <div className="flex flex-col gap-[50px]">
          {unidades.map((unidade, index) => (
            <div
              key={unidade.nome}
              className="flex flex-col items-center gap-6 md:flex-row md:items-start"
            >
              <img
                src={unidade.imagem}
                alt={unidade.nome}
                className="h-[240px] w-full rounded-2xl object-cover shadow-md md:w-[48%] md:h-[280px]"
                onError={(e) => { e.currentTarget.src = unidade.fallback; }}
              />

              <div className="flex flex-col justify-center text-center md:text-left md:pt-4">
                <h2 className="font-['Caveat'] text-[40px] font-bold md:text-[48px] text-[#ead1a0]">
                  {unidade.nome}
                </h2>
                <p className="mt-2 text-[13px] text-gray-800">
                  📍 {unidade.endereco}
                </p>
                <p className="mt-1 text-[13px] text-gray-800">
                  🕒 {unidade.horario}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

    </div>
  );
}

export default Cafeterias;