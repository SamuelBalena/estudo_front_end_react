import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "../src/resets.css"

import { Navbar } from './components/navbar'
import { Header } from './components/header'
import { Main } from './components/main'
import { Footer } from './components/footer'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <Header />
    <Main />
    <Footer />
  </StrictMode>,
)
