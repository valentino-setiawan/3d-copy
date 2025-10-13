import { useEffect, useState } from "react";
import Cart from "./cartList";
import "./comp.css";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const header = document.querySelector("#header");

export default function Header({ cartItems, handleRemove }) {
  const [scrollSize, setScrollSize] = useState(window.scrollY);
  const [hidden, setIsHidden] = useState(0);
  const [navClass, setNavClass] = useState("shopList");
  const [headerClass, setHeaderClass] = useState("header");

  //  membuat header ganti warna
  window.onscroll = function () {
    if (window.pageYOffset > 20) {
      setHeaderClass("header hScrolled");
    } else {
      setHeaderClass("header");
    }
  };

  const revealList = () => {
    console.log("casserole");
    hidden == 0 ? setIsHidden(1) : setIsHidden(0);
    navClass !== "shopList"
      ? setNavClass("shopList")
      : setNavClass("shopList slideIn");
  };

  window.onclick = (e) => {
    const clickOut = document.getElementById("void");

    if (e.target == clickOut) {
      console.log("yay");
      setNavClass("shopList");
      setIsHidden(0);
    }
  };

  function com() {
    if (cartItems.length == 0) {
      return 0;
    } else return 0;
  }

  useEffect(() => {
    console.log(cartItems);
    console.log(cartItems == null)
  }, [])

  return (
    <header className={headerClass} id="header">
      <img
        className="icon"
        src="../icon.png"
        // onClick={() => console.log(result)}
      />
      <section className="title">
        <a className="heroTxt">Tentang kita</a>
        <a className="heroTxt">Produk</a>
        <a className="heroTxt">Kontak</a>
      </section>
      <Cart
        onClick={revealList}
        className={navClass}
        hidden={hidden}
        itemLength={cartItems.length}
        itemLI={cartItems}
        handleRemove={handleRemove}
      />
    </header>
  );
}
