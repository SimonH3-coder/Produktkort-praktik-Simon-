import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Produkt1 } from './pages/produkt1'
import './App.css'

function App() {
 

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/produkt1" element={<Produkt1 />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
