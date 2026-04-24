import React from "react";
import './App.css'
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Categories } from "./components/Categories";
import { Footer } from "./components/Footer";

const App = () => {
  return (
    <>
    <Nav />
    <Hero />
    <Categories />
    <Footer />
    </>
  )
}

export default App