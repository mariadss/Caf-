import Header from "../components/Header";
import Footer from "../components/Footer";
import cardapioCafes from "../assets/cardapiocafes.png";
import coffeeStack from "../assets/coffeestack.png";
import macha from "../assets/macha.png";
import geloAmarelo from "../assets/geloamarelo.png";
import topoDosCafes from "../assets/topodoscafes.png";
import bolo from "../assets/bolo.png";
import massa from "../assets/massa.png";
import cookie from "../assets/cookie.png";
import sorvete from "../assets/sorvete.png";

function Cardapio() {
  // 5 bebidas baseadas na imagem cardapiocafes.png
  const cafes = [
    {
      nome: "Expresso Gelado",
      descricao: "Café expresso intenso servido com pedras de gelo.",
    },
    {
      nome: "Pink Drink",
      descricao: "Bebida gelada e cremosa de morango com leite.",
    },
    {
      nome: "Chá Laranja Ice",
      descricao: "Chá gelado tailandês cítrico e refrescante.",
    },
    {
      nome: "Matcha Ice",
      descricao: "Chá verde matcha japonês gelado e cremoso.",
    },
    {
      nome: "Cold Brew",
      descricao: "Café extraído a frio por 18h, leve e encorpado.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden text-black">

      <Header />

    
      <section className="mx-auto w-[92%] max-w-[1100px]">

        <h1 className="mt-[40px] text-center font-['Caveat'] text-[58px] font-bold leading-none md:text-[75px] text-[#f9ac00]">
          Cardápio
        </h1>

        <div className="mt-4 flex justify-center">
          <img
            src={cardapioCafes}
            alt="Os 5 cafés Ice Brew"
            className="h-auto max-h-[280px] w-full max-w-[800px] object-contain md:max-h-[320px]"
            onError={(e) => { e.currentTarget.src = "/assets/cardapiocafes.png"; }}
          />
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-center sm:grid-cols-3 md:grid-cols-5">
          {cafes.map((cafe) => (
            <div key={cafe.nome} className="rounded-xl p-2.5">
              <h2 className="font-caveat text-[22px] font-bold md:text-[26px]">
                {cafe.nome}
              </h2>
              <p className="mt-1 text-[11px] leading-relaxed text-gray-700">
                {cafe.descricao}
              </p>
            </div>
          ))}
        </div>

      </section>


      


     
      <section className="mx-auto mt-[90px] w-[92%] max-w-[1100px]">

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <div className="w-full md:w-[30%] flex justify-center">
            <img
              src={geloAmarelo}
              alt="Gelo Amarelo"
              className="h-[260px] w-full max-w-[300px] object-cover rounded-xl shadow-md md:h-[320px]"
              onError={(e) => { e.currentTarget.src = "/assets/geloamarelo.png"; }}
            />
          </div>

          <div className="w-full md:w-[45%] flex justify-center">
            <img
              src={topoDosCafes}
              alt="Topo dos cafés"
              className="h-[270px] w-full object-contain md:h-[390px]"
              onError={(e) => { e.currentTarget.src = "/assets/topodoscafes.png"; }}
            />
          </div>

          <div className="w-full text-center md:w-[25%] md:text-left">
            <h2 className="font-['Caveat'] text-[50px] font-bold leading-tight md:text-[65px] text-[#8bcfc6]">
              Mais
              <br />
              opções  ➔
            </h2>
          </div>

        </div>

      </section>



      <section className="mx-auto mt-[70px] w-[92%] max-w-[1100px]">

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:gap-6">

          <div className="overflow-hidden rounded-2xl shadow-sm transition duration-300 hover:scale-105">
            <img
              src={bolo}
              alt="Bolo"
              className="h-[200px] w-full object-cover md:h-[250px]"
              onError={(e) => { e.currentTarget.src = "/assets/bolo.png"; }}
            />
          </div>

          <div className="overflow-hidden rounded-2xl shadow-sm transition duration-300 hover:scale-105">
            <img
              src={massa}
              alt="Massa"
              className="h-[200px] w-full object-cover md:h-[250px]"
              onError={(e) => { e.currentTarget.src = "/assets/massa.png"; }}
            />
          </div>

          <div className="overflow-hidden rounded-2xl shadow-sm transition duration-300 hover:scale-105">
            <img
              src={cookie}
              alt="Cookie"
              className="h-[200px] w-full object-cover md:h-[250px]"
              onError={(e) => { e.currentTarget.src = "/assets/cookie.png"; }}
            />
          </div>

          <div className="overflow-hidden rounded-2xl shadow-sm transition duration-300 hover:scale-105">
            <img
              src={sorvete}
              alt="Sorvete"
              className="h-[200px] w-full object-cover md:h-[250px]"
              onError={(e) => { e.currentTarget.src = "/assets/sorvete.png"; }}
            />
          </div>

        </div>

      </section>


      <Footer />

    </div>
  );
}

export default Cardapio;