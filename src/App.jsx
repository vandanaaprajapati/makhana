import { Routes, Route } from "react-router-dom"
import { Navbar } from "./constants/Navbar.jsx"
import Home from "./pages/Home.jsx"
import About from "./pages/About.jsx"
import MakhanaGuide from "./pages/MakhanaGuide.jsx"
import Cultivation from "./pages/Cultivation.jsx"
import Process from "./pages/Process.jsx"
import Sustaibility from "./pages/Sustaibility.jsx"
import Product from "./pages/Product.jsx"
import Footer from "./component/home/Footer.jsx"
import ScrollToTop from "./component/home/ScrollToTop.jsx"
import CustomCursor from "./component/home/CustomCursor.jsx"
import SmoothScroll from "./component/home/SmoothScroll.jsx"
import Contact from "./pages/Contact.jsx"

function App() {
  return (
    <div className="min-h-screen">
      {/* 1. Logic aur Global UI components Routes ke bahar rakhein */}
      <ScrollToTop />
      <CustomCursor />
      
      <Navbar /> 

      {/* 2. SmoothScroll ko main content aur footer ke upar wrap karein */}
      <SmoothScroll>
        <main>
          <Routes>
            {/* Routes ke andar sirf Route components honge */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/makhana-legacy" element={<MakhanaGuide />} />
            <Route path="/cultivation" element={<Cultivation />} />
            <Route path="/Processing" element={<Process />} />
            <Route path="/sustainability" element={<Sustaibility />} />
            <Route path="/products" element={<Product />} />
            <Route path="/contact" element={<Contact />} />

            <Route path="/test" element={
              <h1 className="text-3xl text-red-400 font-bold underline p-8">
                Makhana Institute Project Testing
              </h1>
            } />
          </Routes>
        </main>
        
        {/* Footer ko bhi SmoothScroll ke andar rakhein taaki scroll smooth ho */}
        <Footer />
      </SmoothScroll>
    </div>
  )
}

export default App