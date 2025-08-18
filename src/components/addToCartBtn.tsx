import "./comp.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import Collapse from "@mui/material/Collapse";
import { useEffect, useState, useLayoutEffect } from "react";
import styled from "@emotion/styled";
import { Badge, badgeClasses } from "@mui/material";
import { Items } from "../utils/export";

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -7vh;
    right: -32vw;
  }
`;

export default function AddBtn({ id, onAdd }) {
  const [open, setIsOpen] = useState(false);
  // const [preValue, setPreValue] = useState()
  const [itemLI, setItemLI] = useState();
  const [alertAmount, setAlertAmount] = useState(0);

  function determine() {
    if (localStorage.length == 0) {
      setItemLI([]);
    } else {
      setItemLI([JSON.parse(localStorage.getItem("list"))]);
      // console.log(preValue);
    }
  }
  useLayoutEffect(() => {
    // if (localStorage.length == 0) {
    //   setPreValue([])
    // } else {
    //   setPreValue([JSON.parse(localStorage.getItem("list"))]);
    //   console.log(preValue);
    //   setItemLI([...itemLI, JSON.parse(localStorage.getItem("list"))]);
    //   console.log(itemLI);
    // }
  }, [])

  useEffect(() => {
    determine();
    console.log(`array is ${itemLI}`);
    if (localStorage.length > 0) {
      // setItemLI([JSON.parse(localStorage.getItem("list"))]);
      // console.log(itemLI);
    }
  }, []);

  function addItem() {
    if (open) return;
    setIsOpen(true);
    setTimeout(() => {
      setIsOpen(false);
    }, 4500);
  }

  function countAlert() {
    const alertOpen = document.querySelectorAll(".addAlert").length <= 0;
    return alertOpen;
  }

  function sendToCart() {
    if (typeof Storage !== undefined  || localStorage.length == 0) {
      localStorage.setItem("list", JSON.stringify(Items[id]));
      console.log("a")
      // onAdd();
      // if (onAdd) onAdd();
    } else if (localStorage.length !== 0) {
      setItemLI([...itemLI, JSON.stringify(Items[id])]);
      console.log(itemLI);
    } else {
      console.log("error");
    }
  }

  return (
    <section className="cartAdd">
      <button
        className="cartAddBtn"
        onClick={() => {
          addItem();
          sendToCart();
          onAdd;
        }}
      >
        <ShoppingCartIcon sx={{ width: "0.7em" }} />
        <p>Add to cart</p>
      </button>
      <Collapse
        in={open}
        sx={{
          position: "fixed",
          top: "95vh",
          width: "100vw",
          left: "8vw",
          zIndex: "1",
        }}
      >
        {open && countAlert() == true && (
          <>
            <CartBadge
              badgeContent={alertAmount}
              color="primary"
              overlap="circular"
            />
            <Alert
              className="addAlert"
              action={
                <IconButton
                  aria-label="close"
                  color="inherit"
                  size="small"
                  onClick={() => {
                    setIsOpen(false);
                    setAlertAmount(0);
                  }}
                >
                  <CloseIcon fontSize="inherit" />
                </IconButton>
              }
              sx={{
                mb: 0,
                position: "absolute",
                bottom: "1vh",
                width: "80%",
                alignItems: "center",
              }}
            >
              Barang telah di tambah di Keranjang Beli
            </Alert>
          </>
        )}
      </Collapse>
    </section>
  );
}
