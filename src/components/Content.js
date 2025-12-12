import React from "react";

// 10-та та 11-та стрічки (рядки) за вашим описом:
const ID_LINE_10 = "line-10-by-id";         // Подорожі...
const CLASS_LINE_11 = "line-11-by-selector"; // Читання...

class Content extends React.Component {
  componentDidMount() {
    // Нічого додатково не треба, бо ми одразу задаємо id/class в JSX.
  }

  toggleColors(el, paletteA, paletteB) {
    // toggleState: "a" або "b"
    const current = el.dataset.toggleState || "a";
    const next = current === "a" ? "b" : "a";
    const p = next === "a" ? paletteA : paletteB;

    el.style.backgroundColor = p.bg;
    el.style.color = p.color;
    el.style.textDecoration = "underline";
    el.dataset.toggleState = next;
  }

  handleClick10 = () => {
    // ВИМОГА: getElementById()
    const el = document.getElementById(ID_LINE_10);
    if (!el) return;

    this.toggleColors(
      el,
      { bg: "#00c853", color: "#0b0b0b" }, // варіант А
      { bg: "#2962ff", color: "#ffffff" }  // варіант B
    );
  };

  handleClick11 = () => {
    // ВИМОГА: querySelector()
    const el = document.querySelector(`.${CLASS_LINE_11}`);
    if (!el) return;

    this.toggleColors(
      el,
      { bg: "#ffd600", color: "#0b0b0b" }, // варіант А
      { bg: "#d500f9", color: "#ffffff" }  // варіант B
    );
  };

  render() {
    return (
      <div className="content">
        <h2 className="sectionTitle">Завдання 1: ЛР-4 на React</h2>

        <div className="profile">
          <h3 className="profileName">Крисько Марія Василівна</h3>

          <p className="profileText">
            Дата народження: 03 серпня 2006 року.
            <br />
            Місце народження: с. Носківці, Україна.
          </p>

          <p className="profileText">Освіта:</p>
          <ul className="list">
            <li>Носковецька загальноосвітня школа №1 (2012–2023)</li>
            <li>
              НТУУ «КПІ ім. Ігоря Сікорського», ФІОТ, спеціальність «Комп'ютерна
              інженерія»
            </li>
          </ul>

          <h4 className="subTitle">Хобі</h4>
          <ul className="list">
            <li>Фотографія та обробка фото</li>

            {/* 10-та стрічка — клікабельна, getElementById() */}
            <li
              id={ID_LINE_10}
              className="clickTarget"
              onClick={this.handleClick10}
              title="Клік: getElementById()"
            >
              Подорожі та дослідження нових міст
            </li>

            {/* 11-та стрічка — клікабельна, querySelector() */}
            <li
              className={`clickTarget ${CLASS_LINE_11}`}
              onClick={this.handleClick11}
              title="Клік: querySelector()"
            >
              Читання технічної та художньої літератури
            </li>
          </ul>

          <h4 className="subTitle">Улюблені фільми</h4>
          <ol className="list">
            <li>«Аватар», 2012</li>
            <li>«1+1», 2011</li>
            <li>«Академія Амбрелла», 2019</li>
            <li>«Роузі», 2010</li>
          </ol>

          <h4 className="subTitle">Моє улюблене місто — Стамбул</h4>
          <p className="profileText">
            Моє улюблене місто — Стамбул. Це неймовірне місце, де Європа
            зустрічається з Азією, а стародавня історія поєднується з сучасним
            ритмом великого мегаполіса. Мені подобається гуляти вздовж Босфору,
            милуватися мечетями та старовинними вуличками, відчувати аромат
            турецької кави й спецій на базарах. Стамбул вражає своєю атмосферою,
            різноманіттям людей і тим, що в ньому завжди є що відкривати знову.
          </p>

          <div className="lab4Hint">
            Натискай на два рядки в “Хобі”: <br />
            • “Подорожі...” — через <code>getElementById()</code> <br />
            • “Читання...” — через <code>querySelector()</code>
          </div>
        </div>
      </div>
    );
  }
}

export default Content;
