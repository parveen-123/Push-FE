import React from 'react'
import { Routes, Route } from 'react-router-dom'
import "./App.css";
import Navbar from "./Component/Navbar";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Home from "./Component/Home";
export default function App() {
  return (
    <div>
      <h1>Kodnest</h1>
      <Navbar />
      <Routes>
        <Route path="/" element = {<Home />}></Route>
        <Route path="/About" element = {<About/>}></Route>
        <Route path="/Contact" element = {<Contact/>}></Route>
        </Routes>
    </div>
  )
}
