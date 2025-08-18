import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header'
import Hero from './components/hero'
import Opener from './components/opener'
import Sampler from './components/sample'
import Collapse from '@mui/material/Collapse';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';

function App() {
  const [count, setCount] = useState(0);
  const e = [];
  const [open, setOpen] = useState(true);

  // useEffect(() => {
  //   console.log((e.value == ""))
  // }, [count])


  return (
    <>
      <Header />
      <Hero />
      <Sampler onAdd={() => console.log("e")} />
      <Opener />
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((v) => v + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <Collapse in={open}>
        <Alert
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => {
                setOpen(false);
              }}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
          sx={{ mb: 2 }}
        >
          Click the close icon to see the Collapse transition in action!
        </Alert>
      </Collapse>
      {/* <Button
        disabled={open}
        variant="outlined"
        onClick={() => {
          setOpen(true);
        }}
      >
        Re-open
      </Button> */}
    </>
  )
}

export default App
