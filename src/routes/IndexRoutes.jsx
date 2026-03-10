import React from "react";
import IndexHome from "../pages/IndexHome";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/layouts/Navbar";
import Footer from "../components/layouts/Footer";
export default function IndexRoutes() {
  return (
    <>
      <Router>
        {/* <Navbar /> */}
        <Routes>
          <Route path="/" element={<IndexHome/>} />
        </Routes>
        {/* <Footer /> */}
      </Router>
    </>
  );
}
