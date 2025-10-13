import "./comp.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import Collapse from "@mui/material/Collapse";
import { useEffect, useState, useLayoutEffect } from "react";
import styled from "@emotion/styled";
import { Badge, badgeClasses } from "@mui/material";
import Switch from "@mui/material/Switch";
import Grow from "@mui/material/Grow";

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -7vh;
    right: -32vw;
  }
`;

export default function AddBtn({ id, onAdd, selection, classes }) {
  const [open, setIsOpen] = useState(false);
  const [alertAmount, setAlertAmount] = useState(0);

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
    if (typeof Storage !== undefined) {
      // Add to localStorage if needed
      // Call onAdd with the item
      if (onAdd) onAdd(selection[id]);
    }
  }

  return (
    <section className={classes}>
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
          // <Grow
          //   in={open}
          //   style={{ transformOrigin: "0 0 0" }}
          //   {...(open ? { timeout: 1000 } : {})}
          // >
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
          // </Grow>
        )}
      </Collapse>
    </section>
  );
}
