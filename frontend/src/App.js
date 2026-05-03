import './App.css';
import Home from './pages/Home';
import Header from './components/Header'
import Footer from './components/Footer';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import ProductDetail from './pages/ProductDetail';
import { useState } from 'react';
import {ToastContainer} from 'react-toastify';
import Cart from './pages/Cart';

function App() {
  const [cartItems,setCartItems]=useState([]);

  return (
    <div className="App">
      <BrowserRouter>
        <div>
          <ToastContainer theme='dark' position='top-center'/>
          <Header cartItems={cartItems}/>
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/search' element={<Home />}></Route>
            <Route path='/product/:id' element={<ProductDetail cartItems={cartItems} setCartItems={setCartItems}/>}></Route>
            <Route path='/cart' element={<Cart cartItems={cartItems} setCartItems={setCartItems}/>}></Route>
          </Routes>
          <Footer />
        </div>
        </BrowserRouter>
    </div>
  );
}

export default App;
