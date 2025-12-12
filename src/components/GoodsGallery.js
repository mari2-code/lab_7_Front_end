import React from "react";
import GoodsCard from "./GoodsCard";

function GoodsGallery() {
  const goods = [
    { id: 1, title: "Apple", price: 15, image: "/goods/apple.png" },
    { id: 2, title: "Pear", price: 20, image: "/goods/pear.jpg" },
    { id: 3, title: "Grapes", price: 25, image: "/goods/grapes.jpg" },
    { id: 4, title: "Peach", price: 18, image: "/goods/peach.jpg" },
    { id: 5, title: "Kiwi", price: 22, image: "/goods/kiwi.jpg" },
    { id: 6, title: "Orange", price: 17, image: "/goods/orange.jpg" },
  ];

  return (
    <div className="goodsGrid">
      {goods.map((g) => (
        <GoodsCard key={g.id} title={g.title} price={g.price} image={g.image} />
      ))}
    </div>
  );
}

export default GoodsGallery;
