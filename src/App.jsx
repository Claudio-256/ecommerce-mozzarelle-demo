import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import CartDrawer from './components/CartDrawer';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Locations from './pages/Locations';
import Story from './pages/Story';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prodotti" element={<Products />} />
          <Route path="/prodotto/:id" element={<ProductDetail />} />
          <Route path="/sedi" element={<Locations />} />
          <Route path="/storia" element={<Story />} />
          <Route path="/contatti" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
      <LoginModal />
      <CartDrawer />
    </div>
  );
}

export default App;
