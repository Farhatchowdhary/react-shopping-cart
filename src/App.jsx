// import { useState } from 'react'
import React from "react";
import "./App.css";
import ProductList from "./components/ProductList";

function App() {
  return (
    <>
      <h1>Product Display</h1>
      <p>Check variety of products here</p>
      <ProductList />
    </>
  );
}

export default App;
