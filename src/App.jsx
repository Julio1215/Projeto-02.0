import { useState, useEffect } from 'react'
import Header from "./components/Header/header"
import Footer from "./components/Footer/footer"
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home/Home'
import QuemSomos from './pages/QuemSomos/QuemSomos'
import Servicos from './pages/Servicos/Servicos'
import Contatos from './pages/Contatos/Contatos'
import Products from './components/Products/Products'


function App() {

  return (
    <>
      <Header />
      <main className="w-full mt-18">
        <Routes>
          <Route path="/" element={ <Home />} />
          <Route path="/quem-somos" element={ <QuemSomos />} />
          <Route path="/servicos" element={ <Servicos />} />
          <Route path="/contato" element={ <Contatos />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
