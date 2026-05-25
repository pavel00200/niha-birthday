import { useState, useRef } from "react";
import "./App.css";

const photos = [
  "/images/niha-photo.jpeg",
  "/images/niha-photo (1).jpeg",
  "/images/niha-photo (2).jpeg",
  "/images/niha-photo (3).jpeg",
  "/images/niha-photo (4).jpeg",
  "/images/niha-photo (5).jpeg",
];

function App() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [answer, setAnswer] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  const musicRef = useRef(null);

  const startSurprise = () => {
    setStarted(true);

    if (musicRef.current) {
      musicRef.current.volume = 0.2;
      musicRef.current.play().catch(() => {
        alert("Tap again for music 🎵");
      });
    }
  };

  const checkAnswer = () => {
    const a = answer.toLowerCase().trim();

    if (
      a.includes("cousin") ||
      a.includes("friend") ||
      a.includes("family") ||
      a.includes("happy")
    ) {
      setUnlocked(true);
      setStep(2);
    } else {
      alert("Hint: cousin / friend / family / happy ✨");
    }
  };

  return (
    <div className="page">
      <audio ref={musicRef} loop preload="auto">
        <source src="/music/birthday.mp3" type="audio/mpeg" />
      </audio>

      {step !== 4 && (
        <div className="floatArea">
          {["🎈", "🎁", "🎂", "✨", "🎊", "🌸", "🎈", "🎁", "✨"].map(
            (item, i) => (
              <span key={i} className={`floatItem f${i}`}>
                {item}
              </span>
            )
          )}
        </div>
      )}

      {!started && (
        <section className="card center">
          <h1>🎂 Happy Birthday Niha 🎂</h1>
          <p>
            A small birthday surprise made especially for you ✨
            <br />
            Explore slowly and enjoy the memories 🎀
          </p>
          <button onClick={startSurprise}>Start Surprise ✨</button>
        </section>
      )}

      {started && step === 0 && (
        <section className="card center">
          <h2>Hi Niha 🌸</h2>
          <p>Before the surprise opens, complete one tiny birthday quest 🎁</p>
          <button onClick={() => setStep(1)}>Start Quest 🔐</button>
        </section>
      )}

      {started && step === 1 && (
        <section className="card center">
          <h2>Question Time 🎀</h2>
          <p>What makes birthdays special?</p>

          <input
            placeholder="Type answer..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <button onClick={checkAnswer}>Unlock Memories 🔓</button>
        </section>
      )}

      {unlocked && step === 2 && (
        <section className="card center">
          <h2>Memory Gallery Unlocked 📸</h2>

          <div className="gallery">
            {photos.map((photo, index) => (
              <img key={index} src={photo} alt={`memory ${index + 1}`} />
            ))}
          </div>

          <p>
            Happy Birthday Niha 🎂✨
            <br />
            <br />
            You are a wonderful cousin and a good friend. I hope this birthday
            brings happiness, peace, success, and beautiful memories.
            <br />
            <br />
            May Allah bless you with good health, endless smiles, and a great
            year ahead 🌷
          </p>

          <button onClick={() => setStep(3)}>Next Surprise 🎁</button>
        </section>
      )}

      {step === 3 && (
        <section className="card center">
          <h2>One More Thing ✨</h2>

          <p>
            Thank you for being such a kind and cheerful person 🌸
            <br />
            <br />
            I hope you enjoy your special day and create many happy memories
            with family and friends 🎉
          </p>

          <button onClick={() => setStep(4)}>Final Boom 💥</button>
        </section>
      )}

      {step === 4 && (
        <section className="fireworkScreen">
          <div className="stars"></div>

          <div className="fanFirework fan1">
            <span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span>
          </div>

          <div className="fanFirework fan2">
            <span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span>
          </div>

          <div className="fanFirework fan3">
            <span></span><span></span><span></span><span></span><span></span>
            <span></span><span></span><span></span><span></span>
          </div>

          <div className="countText">FINAL BOOM 💥</div>

          <div className="finalMessage3D">
            <h1>🎆 Happy Birthday 🎆</h1>
            <h2>Niha ✨</h2>

            <p>
              May this new year of your life bring success, happiness, peace
              and beautiful memories.
              <br />
              <br />
              Stay happy and keep smiling 🌷
            </p>

            <h3>From your cousin & friend ✨</h3>
          </div>
        </section>
      )}
    </div>
  );
}

export default App;