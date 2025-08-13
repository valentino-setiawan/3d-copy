import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header'
import Hero from './components/hero'
import Opener from './components/opener'

function App() {
  const [count, setCount] = useState(0);
  const e = [];

  useEffect(() => {
    console.log((e.value == ""))
  }, [count])

  return (
    <>
      <Header />
      <Hero />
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
    </>
  )
}

export default App
