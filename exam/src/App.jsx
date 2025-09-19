import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Calculator from './pages/Calculator'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Routes>
        {/*http://localhost:5173/*/}
        <Route path='' element={<Calculator/>}/>
      </Routes>
    </>
  )
}

export default App
