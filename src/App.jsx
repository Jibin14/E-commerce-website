import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { setProducts } from './redux/productSlice'; // ✅ import
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './componentsss/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Footer from './componentsss/Footer';
import Products from './pages/Products';
import Cart from './componentsss/Cart';
import ProductDetails from './componentsss/ProductDetails';
import { ToastContainer } from 'react-toastify';
import "./App.css"
import Search from './componentsss/Search';

function App() {
  const dispatch = useDispatch();
  const [showSearch, setShowSearch] = useState(false);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => dispatch(setProducts(data.products))) // ✅ save to Redux
      .catch((err) => console.log("Error fetching products:", err));
  }, []);

  return (
    <BrowserRouter>
      <Header onSearchOpen={() => setShowSearch(true)} />

      {/* ✅ Search overlay */}
      {showSearch && (
        <Search onClose={() => setShowSearch(false)} />
        // ✅ no products prop needed anymore!
      )}

      <ToastContainer position="top-center" autoClose={2000} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/details/:id' element={<ProductDetails />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;