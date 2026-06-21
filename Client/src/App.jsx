import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Homepage } from './Pages/Homepage'
import { Productpage } from './Pages/Productpage'
import { Blogs } from './Pages/Blogs'
import { Contact } from './Pages/Contact'
import { Navbar } from './Components/Navbar'

export const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/products" element={<Productpage />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
};