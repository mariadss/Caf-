import {
  FiInstagram,
  FiMessageCircle,
  FiMusic,
} from "react-icons/fi";

function Footer() {
  return (
    <footer className="mt-[80px] bg-[#ead1a0] px-6 py-8 text-[#8a603b]">

      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-center text-center">

        <h2 className="font-['Caveat'] text-[42px] font-bold leading-none md:text-[50px]">
          ice brew © all copyrights
        </h2>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-[12px]">

          <a
            href="#"
            className="flex items-center gap-1 transition duration-300 hover:scale-105"
          >
            insta
            <FiInstagram size={17} />
          </a>

          <span>•</span>

          <a
            href="#"
            className="flex items-center gap-1 transition duration-300 hover:scale-105"
          >
            tiktok
            <FiMusic size={17} />
          </a>

          <span>•</span>

          <a
            href="#"
            className="flex items-center gap-1 transition duration-300 hover:scale-105"
          >
            whatsapp
            <FiMessageCircle size={17} />
          </a>

        </div>

        <p className="mt-4 text-[9px] text-black/60">
          © 2026 Ice Brew. Todos os direitos reservados.
        </p>

      </div>

    </footer>
  );
}

export default Footer;