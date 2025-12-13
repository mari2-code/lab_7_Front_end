import React from "react";
import GoodsCard from "./GoodsCard";

function GoodsGallery() {
  const goods = [
    {
      id: 1,
      title: "Apple",
      price: 15,
      image: process.env.PUBLIC_URL + "/goods/apple.png",
    },
    {
      id: 2,
      title: "Pear",
      price: 20,
      image: process.env.PUBLIC_URL + "/goods/pear.jpg",
    },
    {
      id: 3,
      title: "Grapes",
      price: 25,
      image: process.env.PUBLIC_URL + "/goods/grapes.jpg",
    },
    {
      id: 4,
      title: "Peach",
      price: 18,
      image: process.env.PUBLIC_URL + "/goods/peach.jpg",
    },
    {
      id: 5,
      title: "Kiwi",
      price: 22,
      image: process.env.PUBLIC_URL + "/goods/kiwi.jpg",
    },
    {
      id: 6,
      title: "Orange",
      price: 17,
      image: process.env.PUBLIC_URL + "/goods/orange.jpg",
    },
  ];

  return (
    <div className="goodsGrid">
      {goods.map((g) => (
        <GoodsCard
          key={g.id}
          title={g.title}
          price={g.price}
          image={g.image}
        />
      ))}
    </div>
  );
}

export default GoodsGallery;
