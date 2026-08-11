import Header from "../components/Header";
import Footer from "../components/Footer";
import merch1 from "../assets/merch1.png";
import merch2 from "../assets/merch2.png";
import merch3 from "../assets/merch3.png";
import merch4 from "../assets/merch4.png";

function Merch() {

  const produtos = [
    {
      imagem: merch1,
      fallback: "/assets/merch1.png",
      nome: "Garrafa Inox 600ml",
      descricao: "Garrafa térmica em aço inox 600ml com tampa antivazamento. Ideal para manter sua bebida gelada.",
    },
    {
      imagem: merch2,
      fallback: "/assets/merch2.png",
      nome: "Canecas Empilhadas Ice Brew",
      descricao: "Conjunto de canecas de cerâmica exclusivas com o logotipo Ice Brew.",
    },
    {
      imagem: merch3,
      fallback: "/assets/merch3.png",
      nome: "Boné Classic Ice Brew",
      descricao: "Boné aba curva com bordado em alta definição e ajuste confortável.",
    },
    {
      imagem: merch4,
      fallback: "/assets/merch4.png",
      nome: "Garrafas Térmicas da Coleção",
      descricao: "Garrafas em edição limitada disponíveis em cores exclusivas da loja.",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden text-black">

      <Header />

     
      <section className="mx-auto w-[92%] max-w-[1100px]">

        <h1 className="mt-[40px] text-center font-['Caveat'] text-[65px] font-bold leading-none md:text-[78px] text-[#8bcfc6]">
          Merch
        </h1>

        <p className="mt-2 text-center text-xs font-semibold text-gray-700">
          📍 Produtos disponíveis exclusivamente para reserva e retirada na loja
        </p>

      </section>


     
      <section className="mx-auto mt-[35px] w-[92%] max-w-[1100px]">

        <div className="grid grid-cols-1 items-center gap-[35px] md:grid-cols-2">

          {/* Imagem */}
          <div className="flex justify-center md:justify-start">

            <img
              src={produtos[0].imagem}
              alt={produtos[0].nome}
              className="h-[280px] w-full max-w-[380px] object-contain md:h-[340px]"
            />

          </div>

          {/* Informações */}
          <div className="text-center md:text-left">


            <h2 className="mt-3 font-['Caveat'] text-[46px] font-bold leading-tight md:text-[56px]">
              {produtos[0].nome}
            </h2>

            <p className="mt-[12px] text-[13px] leading-relaxed text-gray-800 md:max-w-[380px]">
              {produtos[0].descricao}
            </p>

            {/* Aviso */}
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f9ac00] px-5 py-2.5 text-[11px] font-bold text-black shadow-sm">
              <span>Apenas para reserva • Retirar na loja</span>
            </div>

          </div>

        </div>

      </section>


    
      <section className="mx-auto mt-[80px] w-[92%] max-w-[1100px]">

        <div className="grid grid-cols-1 gap-[35px] sm:grid-cols-3 md:gap-[30px]">

          {produtos.slice(1).map((produto, idx) => (
            <article
              key={produto.nome}
              className="flex flex-col items-center text-center rounded-2xl border border-gray-200/60 p-6 bg-white/50 shadow-sm"
            >

              <div className="flex h-[180px] w-full items-center justify-center overflow-hidden">

                <img
                  src={produto.imagem}
                  alt={produto.nome}
                  className="h-full w-full object-contain transition duration-300 hover:scale-105"
                />

              </div>


              <h2 className="mt-2 font-['Caveat'] text-[30px] font-bold leading-tight text-[#f9ac00]">
                {produto.nome}
              </h2>

              <p className="mt-[8px] text-[11px] leading-relaxed text-gray-700">
                {produto.descricao}
              </p>

              <div className="mt-4 rounded-full bg-[#ead1a0] px-4 py-1 text-[10px] font-bold text-gray-900">
                Reserva • Retirar na loja
              </div>

            </article>
          ))}

        </div>

      </section>


     
      <section className="mx-auto mt-[90px] w-[92%] max-w-[1100px] pb-[70px]">

        <div className="flex justify-center">

          <h2 className="max-w-[600px] text-center font-['Caveat'] text-[48px] font-bold leading-[0.95] md:text-[62px] text-[#8bcfc6]">
            Leve um pouquinho da
            <br />
            Ice Brew com você!
          </h2>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Merch;