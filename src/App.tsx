import { Routes, Route } from 'react-router-dom';
import LandingPage from './Components/LandingPage/LandingPage';
import ProductPage from './Components/ProductDetail/ProductDetail';
import MenCollections from './Components/MenCollections/MenCollections';
import ClassicRemastered from './Components/ClassicRemastered/ClassicRemastered';
import WomenCollections from './Components/WomenCollections/WomenCollections';
import Cart from './Components/Cart/Cart';
import { CartProvider } from './Context/CartContext';

export default function App() {
  return (
    <CartProvider>
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/product/:category/:id" element={<ProductPage />} />
      <Route path="/menCollections" element={<MenCollections />} />
      <Route path="/womenCollections" element={<WomenCollections />} />
      <Route path="/classicRemastered" element={<ClassicRemastered  />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
    </CartProvider>
  );
}