import styled from "@emotion/styled";
import {useEffect, useState, useLayoutEffect} from "react"
import "./comp.css"
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Badge, { badgeClasses } from '@mui/material/Badge'
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Alert from '@mui/material/Alert';
import CloseIcon from '@mui/icons-material/Close';
import Collapse from '@mui/material/Collapse';
import { List }  from '@mui/material';

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

export default function Cart( {onClick, className, hidden} ) {
    const [itemLI, setItemLI] = useState([JSON.parse(localStorage.getItem("list"))]);
    const [itemLength, setItemLength] = useState(localStorage.length);
    const comp = (localStorage.length !== 0);
    const [open, setIsOpen] = useState(false);


    useEffect(() => {
        // if (localStorage.length > 0) {
            setItemLI([
                ...itemLI,
                JSON.parse(localStorage.getItem("list"))
            ]);
            console.log(itemLI);
        // }
            // console.log(itemLI);
    }, []);

    useEffect(() => {
        if (localStorage.list !== "") {
            setItemLength(localStorage.length);
            console.log(itemLength);
        }
        console.log("test");
    }, [itemLength]);

    useEffect(() => {
        // if (itemLI.length >)
    }, [])


    return (
        <>
            <IconButton onClick={onClick} sx={{
                    '&:hover': {
                        backgroundColor: "var(--transp)",
                    },
                    zIndex: 1,
                    height: "fit-content",
                    margin: "auto"
                }
            }>
                <ShoppingCartIcon sx={{}}/>
                <CartBadge badgeContent={itemLength} color="primary" overlap="circular" />
            </IconButton>
            {hidden !== 0 && (
                <section id="void" style={{height: "100vh", width: "100%", position: "absolute", top: "0", left: "0", backgroundColor: "var(--noBg)", opacity: hidden}}>

                </section>
            )}
            <aside  className={className} style={{opacity: hidden}}>
                <h2 id="shopEl">
                    KERANJANG BELI
                </h2>
                <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                    
                </List>
                {comp == false && (
                    <p id="shop2">
                        Belum ada barang di keranjang beli.
                    </p>
                )}
                <Button color="error" variant="outlined" sx={{margin: "1rem"}} onClick={() => {localStorage.removeItem("list"); setItemLength(0);}}>Hapus Keranjang Beli</Button>
            </aside>
            <Collapse in={open}>
                <Alert
                    action={
                        <IconButton
                        aria-label="close"
                        color="inherit"
                        size="small"
                        onClick={() => {
                            setIsOpen(false);
                        }}
                        >
                        <CloseIcon fontSize="inherit" />
                        </IconButton>
                    }
                    sx={{ mb: 0, position: "absolute", bottom: "1vh" }}
                >
            Click the close icon to see the Collapse transition in action!
            </Alert>
        </Collapse>
        </>
    )
}


