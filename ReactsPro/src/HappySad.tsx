
import { useState } from "react";
import "./App.css";

function Face() {
  const [isHappy, setIsHappy] = useState(false);

  return (
    <>
      <h1>Happy or Sad</h1>

      <img
        src={isHappy ? "smiley.png" : "frowny.jpg"}
        alt="face"
      />

      <br />

      <button onClick={() => setIsHappy(!isHappy)}>
        Toggle Face!
      </button>
    </>
  );
}

export default Face;
