import Header from "./components/Header";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

import Home from "./pages/Home";
import Cardapio from "./pages/Cardapio";
import Cafeterias from "./pages/Cafeterias";
import Merch from "./pages/Merch";
import Info from "./pages/Info";

function App() {
  const caminho = window.location.pathname;

  let pagina;

  switch (caminho) {
    case "/cardapio":
      pagina = <Cardapio />;
      break;

    case "/cafeterias":
      pagina = <Cafeterias />;
      break;

    case "/merch":
      pagina = <Merch />;
      break;

    case "/info":
      pagina = <Info />;
      break;

    case "/":
    default:
      pagina = <Home />;
      break;
  }

  return (
    <>
      {pagina}

      <BackToTop />
    </>
  );
}

export default App;