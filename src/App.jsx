import { BrowserRouter, Routes, Route } from 'react-router'
import  { Produkt1 }  from './pages/produkt1'
import { Produkt2 }  from './pages/produkt2'
import { Produkt3 }  from './pages/produkt3'
import { Navbar } from './components/Navbar'
import './App.css'

function App() {
 

  return (
    <>
      <BrowserRouter>
      <Navbar/>
     
        <Routes>
          <Route path="/produkt1" element={<Produkt1/>} />
          <Route path="/produkt2" element={<Produkt2/>} />
          <Route path="/produkt3" element={<Produkt3/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
