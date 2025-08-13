import "./comp.css"

export default function Cart( {onClick, className, hidden} ) {
    const itemLI = [];
    const comp = (itemLI.value == "");
    // const dialog = document.querySelector("dialog");

    function alterModal() {

    }

    return (
        <>
            <img onClick={onClick} className="cart" src="../shopping-cart.svg"/>
            <dialog className={className} open={hidden}>
                <h2>
                    Daftar keranjang beli
                </h2>
                {comp == false && (
                    <p>
                        Belum ada barang di keranjang beli.
                    </p>
                )}
            </dialog>
        </>
    )
}