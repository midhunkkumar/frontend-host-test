import { useState } from "react";
import profileImage from "./assets/profile.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://react.dev" target="_blank">
          <img
            src={profileImage}
            class="profile Image"
            alt="React logo"
            width="300"
            height="300"
          />
        </a>
      </div>
      <h1>M's Creations ಠ‿↼</h1>
    </>
  );
}

export default App;
