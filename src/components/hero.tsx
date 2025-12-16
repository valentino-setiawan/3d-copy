import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';

export default function Hero() {
    return (
        <>
            <section className="hero">
                <div className="heroEl">
                    <h1 id='testext'>Kain dari Sutra terkemuka sedunia</h1>
                    <article className="heroRedir">
                        <p>Cari tahu selanjutnya</p>
                        {/* <img src="../ar-r.svg"/> */}
                        <KeyboardDoubleArrowRightIcon sx={{margin: "auto"}} />
                    </article>
                </div>
            </section>
        </>
    )
}