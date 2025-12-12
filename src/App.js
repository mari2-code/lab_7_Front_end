import React from "react";
import "./App.css";

import Header from "./components/Header";
import Content from "./components/Content";
import ImageBlock from "./components/Image";
import GoodsGallery from "./components/GoodsGallery";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main">
        <section className="card">
          <Content />
          <ImageBlock />
        </section>

        <section className="card">
          <h2 className="sectionTitle">Галерея товарів</h2>
          <GoodsGallery />
        </section>
      </main>
    </div>
  );
}

export default App;
