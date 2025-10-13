import styled from "@emotion/styled";
import { useEffect, useState, useLayoutEffect, Fragment } from "react";
import "./comp.css";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Badge, { badgeClasses } from "@mui/material/Badge";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Alert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/Close";
import Collapse from "@mui/material/Collapse";
import Divider from "@mui/material/Divider";
import {
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Typography,
  Modal,
  Fade,
} from "@mui/material";
import TextField from "@mui/material/TextField";
import { db } from "../firebaseconfig.js";
import { collection, addDoc } from "firebase/firestore";

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

function FinalModal({
  close,
  amount,
  price,
  condition,
  result,
  draft,
  counter,
  clear,
  deets,
  handleRemove,
  mailValid
}) {
  const [openS, setOpen] = useState(false);
  const [canOrder, setCanOrder] = useState(true);
  const [error, setError] = useState("");

  const handleModal = () => {
    openS == true ? setOpen(false) : setOpen(true);
  };

  useEffect(() => {
    const check = localStorage.getItem("status");
    if (check == "sent") {
      console.log("order up");
      setCanOrder(false);
    }
  }, []);

  const handleSend = () => {
    if (!condition && !mailValid) {
      setError("Ada kesalahan, pastikan semua informasi pesanan terisi");
      console.log("fail");
    } else {
      try {
        console.log(draft);
        console.log(result);
        console.log(counter);

        const nList = Object.keys(counter).map((item) =>
          Object.assign(JSON.parse(item), { amount: counter[item] })
        );

        console.log(nList);

        // addDoc(collection(db, "test"), {
        //   order: nList,
        //   customer: deets
        // });

        localStorage.setItem("status", "sent");
        () => {handleRemove};
        setError("");
      } catch (error) {
        console.log(error);
        setError(`${error}`);
      } finally {
        handleRemove;
      }
    }
  };

  return (
    <Fade in={openS}>
      <>
        <p className="checkoutText" onClick={handleRemove}>
          Jumlah barang pemesanan: <strong>{amount}</strong>
        </p>
        <p className="checkoutText">
          Total harga: <strong>{price}</strong>
        </p>
        {error !== "" && <p className="checkoutText errorSend">{error}</p>}
        {canOrder == true && (                                                       
          <Button
            color="success"
            variant="contained"
            sx={{
              width: "clamp(25vw, 60%, 35vw)",
              left: "20%",
              margin: "8px 0",
            }}
            onClick={handleSend}
          >
            Kirim pesanan
          </Button>
        )}
        {canOrder !== true && (
          <p
            className="checkoutText errorSend"
            style={{ margin: "auto", marginLeft: "1rem" }}
          >
            Pesanan sudah terkirim, tunggu pesanan selesai di proses sebelum
            membuat pembelian lagi
          </p>
        )}
        <Button
          color="error"
          variant="contained"
          sx={{ width: "clamp(25vw, 60%, 35vw)", left: "20%", margin: "8px 0" }}
          onClick={close}
        >
          Batal
        </Button>
      </>
    </Fade>
  );
}

export default function Cart({
  onClick,
  className,
  hidden,
  itemLength,
  handleRemove,
  itemLI,
}) {
  const comp = localStorage.length !== 0;
  const [open, setIsOpen] = useState(false);
  const [nameVal, setNameVal] = useState("");
  const [addVal, setAddVal] = useState("");
  const [mailVal, setMailVal] = useState("");

  let counter = {};

  itemLI.forEach(function (obj) {
    var key = JSON.stringify(obj);
    counter[key] = (counter[key] || 0) + 1;
  });

  let price = 0;
  let form = "";
  const options2 = { style: "currency", currency: "IDR" };
  const numberFormat2 = new Intl.NumberFormat("in-IN", options2);

  itemLI.forEach((element) => {
    var prefix = "00";
    price += Number(element.price);
    console.log(price);
    form = numberFormat2.format(price);
  });

  console.log(itemLI);
  console.log(counter);

  const listType = Object.keys(counter);
  console.log(listType);

  const handleModal = () => {
    if (
      localStorage.length !== 0 &&
      localStorage.getItem("status") !== "sent"
    ) {
      open == true ? setIsOpen(false) : setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const clear = () => {
    setNameVal("");
    setMailVal("");
    setAddVal("");
  };

  const custDetails = {
    name: nameVal,
    mailVal: mailVal,
    address: addVal,
  };

  const mailValid = /@+/.test(mailVal) == false || mailVal.endsWith(".com") == false;

  return (
    <>
      <IconButton
        onClick={onClick}
        sx={{
          "&:hover": {
            backgroundColor: "var(--transp)",
          },
          zIndex: 1,
          height: "fit-content",
          margin: "auto 1rem",
        }}
      >
        <ShoppingCartIcon sx={{}} />
        <CartBadge
          badgeContent={itemLength}
          color="primary"
          overlap="circular"
          sx={{ backgroundColor: "#e8541a" }}
          className="badgeCart"
        />
      </IconButton>
      {hidden !== 0 && (
        <section
          id="void"
          style={{
            height: "100vh",
            width: "100%",
            position: "absolute",
            top: "0",
            left: "0",
            backgroundColor: "var(--noBg)",
            opacity: hidden,
          }}
        ></section>
      )}
      <aside className={className} style={{ opacity: hidden }}>
        <h2 id="shopEl">KERANJANG BELI</h2>
        {itemLI.length !== 0 && (
          <section
            style={{
              // position: "fixed",
              width: "100%",
              // bottom: "12vh",
              margin: "auto",
              backgroundColor: "var(--sec)",
              paddingBottom: "1rem",
              fontWeight: 500,
            }}
          >
            <p className="cartText">
              Jumlah Pembelian: <strong>{itemLI.length} Barang</strong>
            </p>
            <p className="cartText">
              Total Harga:
              <strong style={{ color: "var(--bgw)" }}> {form} </strong>
            </p>
          </section>
        )}
        {itemLI.length !== 0 && (
          <List
            sx={{
              width: "100%",
              maxWidth: "none",
              bgcolor: "var(--tert)",
              maxHeight: "60vh",
              minHeight: "60vh",
              overflowY: "auto",
            }}
          >
            {listType.map((item) => {
              return (
                <>
                  <ListItem
                    sx={{
                      width: "95%",
                      borderRadius: "8px",
                      // borderBottom: "solid 2px var(--sec)",
                      margin: "1rem auto",
                      padding: "4px 0",
                      backgroundColor: "var(--prim)",
                    }}
                  >
                    <CartBadge
                      badgeContent={counter[item]}
                      color="primary"
                      overlap="circular"
                      sx={{
                        backgroundColor: "#e8541a",
                        top: "-6px",
                        right: "-8px",
                        // ml:"1rem"
                      }}
                      className="badgeCart"
                    />
                    <ListItemAvatar sx={{ ml: "0.5rem" }}>
                      <Avatar
                        src={JSON.parse(item).url}
                        sx={{ objectPosition: "center", Height: "3vh" }}
                      />
                    </ListItemAvatar>
                    <ListItemText
                      sx={{
                        maxWidth: "fit-content",
                        display: "flex",
                        flexDirection: "column",
                      }}
                      primary={
                        <Typography
                          component="span"
                          variant="body2"
                          sx={{
                            color: "text.primary",
                            display: "inline",
                            padding: 0,
                            width: "fit-content",
                          }}
                        >
                          {`ID Barang: ${JSON.parse(item).id}`}
                        </Typography>
                      }
                      secondary={
                        <Typography
                          component="span"
                          variant="body2"
                          sx={{
                            color: "text.primary",
                            display: "inline",
                            padding: "0.3rem",
                          }}
                        >
                          {JSON.parse(item).title}
                        </Typography>
                      }
                    />
                    <ListItemText
                      sx={{
                        maxWidth: "fit-content",
                        margin: "4px 1rem 4px auto",
                      }}
                      primary={
                        <Typography
                          component="span"
                          variant="body2"
                          sx={{
                            color: "text.primary",
                            display: "inline",
                            padding: 0,
                            width: "fit-content",
                          }}
                        >
                          {"Subtotal: " +
                            new Intl.NumberFormat("in-IN", {
                              style: "currency",
                              currency: "IDR",
                            }).format(
                              Number(JSON.parse(item).price) * counter[item]
                            )}
                        </Typography>
                      }
                    />
                  </ListItem>
                  <Divider component="li" sx={{ borderColor: "var(--sec)" }} />
                </>
              );
            })}
          </List>
        )}
        {comp == false && <p id="shop2">Belum ada barang di keranjang beli.</p>}
        {form !== ""  && (
          <Button
            color="success"
            variant="contained"
            sx={{ top: "0.5rem", left: "auto", width: "55%" }}
            onClick={handleModal}
          >
            Check out
          </Button>
        )}
        <Button
          color="error"
          variant="contained"
          sx={{ top: "1rem", width: "55%" }}
          onClick={handleRemove}
        >
          Hapus Keranjang Beli
        </Button>
      </aside>

      <Modal open={open} onClose={handleModal}>
        <Fade in={open}>
          <aside className="modalCont sendModal">
            <IconButton
              onClick={handleModal}
              sx={{
                "&:hover": {
                  backgroundColor: "var(--transp)",
                },
                zIndex: 1,
                height: "fit-content",
                margin: "auto",
              }}
            >
              <CloseIcon
                sx={{ backgroundColor: "var(--bg2)", borderRadius: "4px" }}
              />
            </IconButton>
            <h1 className="modalText">Kirim Pesanan</h1>
            <section className="inputsModal">
              <TextField
                className="inputModal"
                variant="outlined"
                label="Nama"
                value={nameVal}   
                onChange={(v) => setNameVal(v.target.value)}
              />
              <TextField
                className="inputModal"
                variant="outlined"
                label="Alamat"
                value={addVal}
                onChange={(v) => setAddVal(v.target.value)}
              />
              <TextField
                className="inputModal"
                variant="outlined"
                label="Email"
                value={mailVal}
                error={mailValid}
                helperText={(mailValid) ? "Insure your email address is correct" : ""}
                onChange={(v) => setMailVal(v.target.value)}
                onFocus={() => console.log(mailVal)}
              />
            </section>
            <FinalModal
              close={handleModal}
              amount={itemLI.length}
              price={form}
              draft={listType}
              counter={counter}
              condition={nameVal && addVal && mailVal !== ""}
              mailValid={mailValid}
              deets={custDetails}
              result={itemLI}
              handleRemove={handleRemove}
              clear={clear}
            />
          </aside>
        </Fade>
      </Modal>
    </>
  );
}
