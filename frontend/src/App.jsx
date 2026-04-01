import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Cibil from "./pages/Cibil";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import UploadForm from "./components/UploadForm";
import ProtectedRoute from "./components/ProtectedRoute";
import Products from "./components/Products";
import BlogDetail from "./pages/BlogDetail";
import RefreshHandler from './components/RefreshHandler'



function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // const PrivateRoute = ({element})=>{
  //   return isAuthenticated ? element:<Navigate to='/login' />
  // }
  return (
    <Router>
      <Navbar />

      <RefreshHandler setIsAuthenticated={setIsAuthenticated}/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/products" element={<Products />} />
        <Route path="/upload" element={<ProtectedRoute><UploadForm /> </ProtectedRoute>} />
        <Route path="/cibil" element={<ProtectedRoute> <Cibil /> </ProtectedRoute>} />
        <Route path="/blog/:id" element={<BlogDetail />} />
      </Routes>
    </Router>


  );
}

export default App;