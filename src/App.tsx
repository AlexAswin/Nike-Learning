import { Routes, Route } from 'react-router-dom';
import LandingPage from './Components/LandingPage/LandingPage';
import ProductPage from './Components/ProductDetail/ProductDetail';
import MenCollections from './Components/MenCollections/MenCollections';
import ClassicRemastered from './Components/ClassicRemastered/ClassicRemastered';
import WomenCollections from './Components/WomenCollections/WomenCollections';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/product/:category/:id" element={<ProductPage />} />
      <Route path="/menCollections" element={<MenCollections />} />
      <Route path="/womenCollections" element={<WomenCollections />} />
      <Route path="/classicRemastered" element={<ClassicRemastered  />} />
    </Routes>
  );
}