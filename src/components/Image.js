import React from "react";

function ImageBlock() {
  return (
    <div className="imageBlock">
      <a
        href="https://uk.wikipedia.org/wiki/%D0%A1%D1%82%D0%B0%D0%BC%D0%B1%D1%83%D0%BB"
        target="_blank"
        rel="noreferrer"
        title="Відкрити статтю про Стамбул"
      >
        <img
          className="cityImage"
          <img
          className="cityImage"
          src={process.env.PUBLIC_URL + "/stambul.jpg"}
          alt="Фото мого улюбленого міста Стамбул"
/>

          alt="Фото мого улюбленого міста Стамбул"
        />
      </a>
      <div className="imageCaption">
        Стамбул (натисни на зображення, щоб відкрити Wikipedia)
      </div>
    </div>
  );
}

export default ImageBlock;

