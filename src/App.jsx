import { useRef, useState } from "react";
import "./App.css";

function App() {
  const [imageSrc, setImageSrc] = useState("");
  const [topText, setTopText] = useState("КОЛИ ВСЕ ПРАЦЮЄ");
  const [bottomText, setBottomText] = useState("АЛЕ ТИ БОЇШСЯ ЧІПАТИ");
  const [fontSize, setFontSize] = useState(40);
  const [topOffset, setTopOffset] = useState(8);
  const [bottomOffset, setBottomOffset] = useState(8);
  const [textColor, setTextColor] = useState("#ffffff");
  const [strokeColor, setStrokeColor] = useState("#111111");

  const fileInputRef = useRef(null);

  const memePresets = [
    {
      top: "КОЛИ КЛІЄНТ КАЖЕ",
      bottom: "ЗРОБІТЬ ПРОСТО КРАСИВО",
    },
    {
      top: "Я НА 5 ХВИЛИН",
      bottom: "ЗАЙШОВ ПОФІКСИТИ БАГ",
    },
    {
      top: "КОЛИ ВСЕ ПРАЦЮЄ",
      bottom: "НЕ ЧІПАЙ ЦЕ",
    },
    {
      top: "ЗАРАЗ ШВИДЕНЬКО",
      bottom: "І МИНУЛО 4 ГОДИНИ",
    },
  ];

  const handleUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function () {
      setImageSrc(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const applyPreset = (preset) => {
    setTopText(preset.top);
    setBottomText(preset.bottom);
  };

  const resetAll = () => {
    setImageSrc("");
    setTopText("КОЛИ ВСЕ ПРАЦЮЄ");
    setBottomText("АЛЕ ТИ БОЇШСЯ ЧІПАТИ");
    setFontSize(40);
    setTopOffset(8);
    setBottomOffset(8);
    setTextColor("#ffffff");
    setStrokeColor("#111111");
  };

  const downloadMeme = () => {
    if (!imageSrc) {
      alert("Спочатку завантаж картинку");
      return;
    }

    const img = new Image();
    img.src = imageSrc;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = img.width;
      canvas.height = img.height;

      ctx.drawImage(img, 0, 0);
      ctx.fillStyle = textColor;
      ctx.strokeStyle = strokeColor;
      ctx.textAlign = "center";
      ctx.lineWidth = 5;
      ctx.font = `bold ${Math.max(26, img.width * (fontSize / 900))}px Impact, Arial Black, sans-serif`;

      const maxWidth = img.width * 0.88;

      function drawWrappedText(text, y, fromBottom = false) {
        const words = text.toUpperCase().split(" ");
        const lines = [];
        let line = "";

        for (let i = 0; i < words.length; i++) {
          const testLine = line + words[i] + " ";
          const metrics = ctx.measureText(testLine);

          if (metrics.width > maxWidth && i > 0) {
            lines.push(line.trim());
            line = words[i] + " ";
          } else {
            line = testLine;
          }
        }

        lines.push(line.trim());

        const lineHeight = Math.max(34, img.width * 0.05);

        let startY = y;
        if (fromBottom) {
          startY = y - (lines.length - 1) * lineHeight;
        }

        lines.forEach((currentLine, index) => {
          const lineY = startY + index * lineHeight;
          ctx.strokeText(currentLine, canvas.width / 2, lineY);
          ctx.fillText(currentLine, canvas.width / 2, lineY);
        });
      }

      drawWrappedText(topText, img.height * (topOffset / 100 + 0.05), false);
      drawWrappedText(bottomText, img.height * (1 - bottomOffset / 100 - 0.02), true);

      const link = document.createElement("a");
      link.download = "meme.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
  };

  return (
    <div className="app">
      <div className="background-blur blur-1"></div>
      <div className="background-blur blur-2"></div>

      <div className="container">
        <header className="hero">
          <div className="badge">🔥 Meme Studio</div>
          <h1>Генератор мемів</h1>
          <p className="subtitle">
            Завантаж картинку, додай смішний текст, налаштуй стиль і скачай готовий мем.
          </p>
        </header>

        <div className="main-grid">
          <aside className="sidebar">
            <div className="card glass">
              <h2>Картинка</h2>
              <p className="card-text">Додай свою фотку і починай творити хаос 😎</p>
              <button className="primary-btn" onClick={() => fileInputRef.current.click()}>
                Завантажити картинку
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                style={{ display: "none" }}
              />
            </div>

            <div className="card glass">
              <h2>Шаблони фраз</h2>
              <div className="preset-list">
                {memePresets.map((preset, index) => (
                  <button
                    key={index}
                    className="preset-btn"
                    onClick={() => applyPreset(preset)}
                  >
                    <span>{preset.top}</span>
                    <small>{preset.bottom}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="card glass">
              <h2>Текст</h2>

              <label>Текст зверху</label>
              <input
                type="text"
                value={topText}
                onChange={(e) => setTopText(e.target.value)}
              />

              <label>Текст знизу</label>
              <input
                type="text"
                value={bottomText}
                onChange={(e) => setBottomText(e.target.value)}
              />
            </div>

            <div className="card glass">
              <h2>Налаштування</h2>

              <label>Розмір тексту: {fontSize}</label>
              <input
                type="range"
                min="20"
                max="80"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
              />

              <label>Відступ зверху: {topOffset}%</label>
              <input
                type="range"
                min="3"
                max="25"
                value={topOffset}
                onChange={(e) => setTopOffset(Number(e.target.value))}
              />

              <label>Відступ знизу: {bottomOffset}%</label>
              <input
                type="range"
                min="3"
                max="25"
                value={bottomOffset}
                onChange={(e) => setBottomOffset(Number(e.target.value))}
              />

              <div className="color-grid">
                <div>
                  <label>Колір тексту</label>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                  />
                </div>

                <div>
                  <label>Колір обводки</label>
                  <input
                    type="color"
                    value={strokeColor}
                    onChange={(e) => setStrokeColor(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="card glass action-card">
              <button className="download-btn" onClick={downloadMeme}>
                Скачати мем
              </button>
              <button className="reset-btn" onClick={resetAll}>
                Скинути все
              </button>
            </div>
          </aside>

          <section className="preview-panel">
            <div className="preview-header">
              <div>
                <h2>Прев’ю</h2>
                <p>Так буде виглядати твій мем</p>
              </div>
              <div className="status-pill">
                {imageSrc ? "Картинка завантажена" : "Чекаю картинку"}
              </div>
            </div>

            <div className="preview-frame">
              <div className="meme-box">
                {imageSrc ? (
                  <>
                    <img src={imageSrc} alt="meme preview" />
                    <div
                      className="meme-text top"
                      style={{
                        top: `${topOffset}%`,
                        fontSize: `${fontSize}px`,
                        color: textColor,
                        WebkitTextStroke: `2px ${strokeColor}`,
                      }}
                    >
                      {topText}
                    </div>

                    <div
                      className="meme-text bottom"
                      style={{
                        bottom: `${bottomOffset}%`,
                        fontSize: `${fontSize}px`,
                        color: textColor,
                        WebkitTextStroke: `2px ${strokeColor}`,
                      }}
                    >
                      {bottomText}
                    </div>
                  </>
                ) : (
                  <div className="empty-preview">
                    <div className="empty-icon">🖼️</div>
                    <h3>Тут буде твій мем</h3>
                    <p>Завантаж картинку зліва, щоб почати</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;