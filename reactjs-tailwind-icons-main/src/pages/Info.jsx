import {
  FiInstagram,
  FiMail,
  FiMessageCircle,
  FiClock,
  FiMapPin,
} from "react-icons/fi";

import Header from "../components/Header";
import Footer from "../components/Footer";
import flores2Img from "../assets/flores2.jpg";
import cafeBalcaoImg from "../assets/cafenobalcao.png";

function Info() {
  return (
    <div className="min-h-screen overflow-x-hidden text-black">

      <Header />

    
      <section className="mx-auto w-[92%] max-w-[1100px]">

        <h1 className="mt-[40px] font-['Caveat'] text-[65px] font-bold leading-none md:text-[80px] text-[#f9ac00]">
          Informações
        </h1>

        <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl bg-white/70 p-6 shadow-sm border border-gray-200/50 md:flex-row md:items-center md:justify-between ">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f9ac00]">
              <FiClock size={24} className="text-black" />
            </div>
            <div>
              <h2 className="font-['Caveat'] text-[28px] font-bold leading-tight">
                Horário de Funcionamento
              </h2>
              <p className="text-[13px] font-medium text-gray-800">
                Segunda a Domingo, das 07h às 21h
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#8bcfc6]/30 px-4 py-2 text-xs font-bold text-teal-900">
            <FiMapPin size={15} />
            <span>Aberto todos os dias</span>
          </div>
        </div>

      </section>





      <section className="mx-auto mt-[70px] w-[92%] max-w-[1100px]">

        <div className="grid grid-cols-1 items-center gap-[45px] md:grid-cols-2">

          {/* Imagem*/}
          <div className="overflow-hidden rounded-3xl shadow-md">
            <img
              src={flores2Img}
              alt="Sobre a Criadora"
              className="h-[300px] w-full object-cover transition duration-500 hover:scale-[1.02] md:h-[360px]"
              onError={(e) => { e.currentTarget.src = "/assets/flores2.jpg"; }}
            />
          </div>

          <div>


            <h2 className="mt-3 font-['Caveat'] text-[45px] font-bold leading-none md:text-[58px] text-[#8bcfc6]">
              Sobre a Criadora
            </h2>

            <p className="mt-[18px] text-[13px] leading-[1.8] text-gray-800">
              A Ice Brew nasceu do sonho da sua criadora de unificar a paixão pelo
              design, pela arte e por cafés de altíssima qualidade em um espaço acolhedor.
            </p>

            <p className="mt-[12px] text-[13px] leading-[1.8] text-gray-800">
              Cada canto da cafeteria, cada escolha de ingrediente e cada detalhe
              visual foram pensados com todo o carinho para transmitir aconchego e inovação.
            </p>

          </div>

        </div>

      </section>


   
      <section className="mx-auto mt-[80px] w-[92%] max-w-[1100px] pb-[70px]">

        <h2 className="text-center font-['Caveat'] text-[55px] font-bold md:text-[65px]">
          Fale com a gente!
        </h2>

        <div className="mt-[25px] flex flex-wrap justify-center gap-[20px]">

          <a
            href="#"
            className="flex items-center gap-2 rounded-full bg-[#f9ac00] px-[25px] py-[11px] text-[12px] font-bold text-black shadow-sm transition duration-300 hover:scale-105"
          >
            <FiInstagram size={18} />
            Instagram
          </a>

          <a
            href="#"
            className="flex items-center gap-2 rounded-full bg-[#8bcfc6] px-[25px] py-[11px] text-[12px] font-bold text-black shadow-sm transition duration-300 hover:scale-105"
          >
            <FiMessageCircle size={18} />
            WhatsApp
          </a>

          <a
            href="#"
            className="flex items-center gap-2 rounded-full bg-[#ead1a0] px-[25px] py-[11px] text-[12px] font-bold text-black shadow-sm transition duration-300 hover:scale-105"
          >
            <FiMail size={18} />
            E-mail
          </a>

        </div>

      </section>

      <Footer />

    </div>
  );
}

export default Info;