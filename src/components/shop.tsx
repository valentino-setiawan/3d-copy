import { Sales } from "../utils/export";
import Pagination from "@mui/material/Pagination";
import "./comp.css";
import { useEffect, useState } from "react";
import AddBtn from "./addToCartBtn";
import Modal from '@mui/material/Modal';

export default function Shop({ onAdd }) {
  const [open, setOpen] = useState(false);
  const [src, setSrc] = useState("");
  const [page, setPage] = useState(1);
  const [itemPage, setItemPage] = useState(Sales.slice(0, 4));

  const handleChange = (event, value) => {
    setPage(value);
  };

  useEffect(() => {
    page == 1 ? setItemPage(Sales.slice(0, 4)) : setItemPage(Sales.slice(4, 8));

  }, [page]);

  // const handlePage = () => {
  //   page == 1 ? setItemPage(Sales.slice(0, 4)) : setItemPage(Sales.slice(4, 8));
  // }

  const handleModal = () => {
    open == false ? setOpen(true) : setOpen(false);
  }


  return (
    <>
      <h1 className="salesH">Our Products</h1>
      <section className="salesPage">
        {itemPage.map((item) => {
          return (
            <section className="salesItem">
              <aside className="salesCont">
                <img src={item.url} className="salesImg" onClick={() => {setSrc(item.url); handleModal();}} />
              </aside>
              <section className="carDetails">
                <p className="salesTitle">{item.title}</p>
                <p className="salesPrice">Rp {item.priceForm}.000</p>
              </section>
              {/* <p>{item.url}</p> */}
              <AddBtn
                id={item.id}
                onAdd={() => onAdd(item)}
                selection={Sales}
                classes={"cartAddS"}
              />
            </section>
          );
        })}
      </section>

      {open &&  (
          <>
          <Modal open={open} onClose={handleModal}>
            <aside className="modalCont">
              {/* <p>hi</p> */}
              <img src={src} className="modalImg"/>
            </aside>
          </Modal>
          </>
        )
      }

      <Pagination
        count={2}
        shape="rounded"
        sx={{}}
        page={page}
        onChange={ handleChange}
        className="Pager"
      />
    </>
  );
}
