import { useEffect, useState, useCallback } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [length, setLength] = useState(10);

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  const generateString = useCallback((len = length) => {
    let result = "";
    for (let i = 0; i < len; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setText(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

 return (
  <div className="container">
    <h2>Random String Generator</h2>

    <input
      type="number"
      min="1"
      value={length}
      onChange={(e) => setLength(Number(e.target.value))}
    />

    <button onClick={() => generateString()}>Generate</button>

    <h3 className="output">{text}</h3>

    <button onClick={copyToClipboard}>Copy</button>
  </div>
);
}

export default App;