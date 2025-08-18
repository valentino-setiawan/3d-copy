import AddBtn from "./addToCartBtn";


export default function Sampler({onAdd}) {
  return (
    <>
      <h1 className="sampleText">Karya Terbaru Kita</h1>
      <article className="sampler">

        <section className="sampleImg">
          <img src="../assets/cereal.jpg" alt="" />
          <h1 className="sampleName">Seragam Formal Kantor</h1>
          <AddBtn id={0} onAdd={onAdd}/>
        </section>

        <section className="sampleImg">
          <img src="../assets/ghor.jpg" alt="" />
          <h1 className="sampleName">Jas Kain Tubuh </h1>
          <AddBtn id={1}/>
        </section>

        <section className="sampleImg">
          <img src="../assets/bail.jpg" alt="" />
          <h1 className="sampleName">Jubah Anggota Dewan</h1>
          <AddBtn id={2}/>
        </section>
      </article>
    </>
  );
}
