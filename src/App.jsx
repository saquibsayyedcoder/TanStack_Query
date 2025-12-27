import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Products from './components/Products';

import './App.css';
import Product from './components/Product';
import {

  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const App = () => {
  const queryClient = new QueryClient()

  return (
    <Router>
      <div>
        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
            <Route path="/products/:productId" element={<Product />} />
        </Routes>
      </div>
    </Router>

  );
};

export default App;