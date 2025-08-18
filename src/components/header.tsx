import { useEffect, useState } from "react";
import Cart from "./cartList";
import "./comp.css";

export default function Header() {
  const [scrollSize, setScrollSize] = useState(window.scrollY);
  const [hidden, setIsHidden] = useState(0);
  const [navClass, setNavClass] = useState("shopList");

  let headerClass = "header";
  window.addEventListener("scroll", () => setScrollSize(window.scrollY));
  scrollSize > 20 ? (headerClass = "header hScrolled") : (headerClass = "header");

  const revealList = () => {
    console.log("casserole");
    hidden == 0 ? setIsHidden(1) : setIsHidden(0);
    navClass !== "shopList" ? setNavClass("shopList") : setNavClass("shopList slideIn");
  }

  window.onclick = (e) => {

    const clickOut = document.getElementById("void");

    if (e.target == clickOut) {
      console.log("yay");
      setNavClass("shopList");
      setIsHidden(0); 
    } 
  }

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
