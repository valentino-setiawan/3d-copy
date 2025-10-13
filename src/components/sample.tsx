import AddBtn from "./addToCartBtn";
import { Items } from "../utils/export";


export default function Sampler({onAdd}) {
  return (
    <>
      <h1 className="sampleText">Karya Terbaru Kita</h1>
      <article className="sampler">
        {Items.map((item, idx) => (
          <section className="sampleImg" key={idx}>
            <img src={item.url} alt="" />
            <h1 className="sampleName">{item.title}</h1>
            <h1 className="samplePrice">Rp {item.priceForm}.000</h1>
            <AddBtn id={idx} onAdd={() => onAdd(item)} selection={Items} classes={"cartAdd"}/>
          </section>
        ))}
      </article>
    </>
  );
}
