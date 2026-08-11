import { useState } from "react";
import {
  FiMenu,
  FiX,
  FiHome,
  FiCoffee,
  FiMapPin,
  FiShoppingBag,
  FiInfo,
  FiArrowRight,
} from "react-icons/fi";
import logoImg from "../assets/logo.png";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const currentPath =
    typeof window !== "undefined" ? window.location.pathname : "/";

  const menuItems = [
    { name: "Home", href: "/", icon: <FiHome size={14} /> },
    { name: "Cardápio", href: "/cardapio", icon: <FiCoffee size={14} /> },
    { name: "Cafeterias", href: "/cafeterias", icon: <FiMapPin size={14} /> },
    { name: "Merch", href: "/merch", icon: <FiShoppingBag size={14} /> },
    { name: "Info", href: "/info", icon: <FiInfo size={14} /> },
  ];

  return (
    <header className="sticky top-3 z-50 mx-auto w-[94%] max-w-[1100px]">
      {/* Barra principal estilo pílula moderna */}
      <div className="relative flex h-[58px] items-center justify-between rounded-full bg-[#8bcfc6] px-5 shadow-md backdrop-blur-md md:px-7 border border-white/40">

        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 transition duration-300 hover:scale-105"
        >
          <img
            src={logoImg}
            alt="Ice Brew Logo"
            className="h-[38px] w-auto object-contain md:h-[44px]"
            onError={(e) => {
              e.currentTarget.src = "/assets/logo.png";
            }}
          />
        </a>

        {/* Menu desktop com botões estilizados */}
        <nav className="hidden items-center gap-2 md:flex">
          {menuItems.map((item) => {
            const isActive =
              currentPath === item.href ||
              (item.href !== "/" && currentPath.startsWith(item.href));
            return (
              <a
                key={item.name}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-white text-black shadow-sm scale-105"
                    : "text-gray-900 hover:bg-white/60 hover:scale-105"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Botão menu mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/30 text-black transition hover:bg-white/60 md:hidden"
          aria-label="Abrir menu"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Menu mobile em card expansível */}
      {menuOpen && (
        <nav className="mt-2 flex flex-col gap-2 rounded-[22px] bg-[#8bcfc6] p-4 shadow-xl border border-white/40 md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {menuItems.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-white text-black shadow-sm"
                    : "text-gray-900 hover:bg-white/50"
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

export default Header;