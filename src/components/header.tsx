import { useEffect, useState } from "react";
import Cart from "./cartList";
import "./comp.css";

export default function Header() {
  const [scrollSize, setScrollSize] = useState(window.scrollY);
  const [hidden, setIsHidden] = useState(false);
  const [navClass, setNavClass] = useState("shopList");

  let headerClass = "header";
  window.addEventListener("scroll", () => setScrollSize(window.scrollY));
  scrollSize > 20
    ? (headerClass = "header hScrolled")
    : (headerClass = "header");

  const revealList = () => {
    // console.log("casserole");
    // hidden == false ? setIsHidden(true) : setIsHidden(false);
    const dialog = document.querySelector("dialog");
    dialog.open ? dialog.close() : dialog.showModal();
    // navClass !== "shopList" ? setNavClass("shopList") : setNavClass("shopList slideIn");
    window.onclick = function (event) {
      if (event.target == dialog) {
        dialog.close();
        // dialog.remove();
      }
    };
  };

  return (
    <header className={headerClass}>
      <img className="icon" src="../icon.png" />
      <section className="title">
        <a className="heroTxt">Tentang kita</a>
        <a className="heroTxt">Produk</a>
        <a className="heroTxt">Kontak</a>
      </section>
      <Cart onClick={revealList} className={navClass} hidden={hidden} />
    </header>
  );
}
