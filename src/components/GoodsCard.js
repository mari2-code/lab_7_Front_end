import React from "react";

function GoodsCard({ title, price, image }) {
  return (
    <article className="goodsCard">
      <img className="goodsImage" src={image} alt={title} />
      <h3 className="goodsTitle">{title}</h3>
      <p className="goodsPrice">Cost: {price} грн</p>
    </article>
  );
}

export default GoodsCard;
