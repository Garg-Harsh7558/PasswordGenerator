import { useState, useRef, useEffect } from "react";
import "./App.css";


function App() {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [char, setChar] = useState(false);
  const [password, setPassword] = useState("");
  const passRef = useRef(null);

  let writePassword = function () {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) {
      str += "12345678901234567890";
    }
    if (char) {
      str += "@#&*()+-*/:=@!#$%";
    }
    let randomPass = "";
    for (let i = 0; i < length; i++) {
      let randomChar = Math.floor(Math.random() * str.length);
      randomPass = randomPass + str[randomChar];
    }
    setPassword(randomPass);
  };

  useEffect(() => {
    writePassword();
  }, [length, number, char]);

  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 space-y-10 px-4">
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-white drop-shadow-lg tracking-wide">
          Password Generator
        </h1>

        {/* Password Display + Copy */}
        <div className="flex  bg-white rounded-xl shadow-lg overflow-hidden">
          <input
            type="text"
            id="andt"
            value={password}
            readOnly
            ref={passRef}
            className="w-80 px-4 py-3 text-gray-700 font-mono text-lg focus:outline-none"
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            onClick={() => {
              window.navigator.clipboard.writeText(password);
              passRef.current?.select();
              
              
            }}
          >
            Copy
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-col space-y-6 bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg">
          {/* Range Slider */}
          <div className="flex items-center justify-between">
            <label
              htmlFor="length"
              className="text-lg font-semibold text-purple-700"
            >
              Length: <span className="font-bold">{length}</span>
            </label>
            <input
              type="range"
              id="length"
              value={length}
              min={8}
              max={20}
              onChange={(e) => setLength(e.target.value)}
              className="w-48 accent-pink-600 cursor-pointer"
            />
          </div>

          {/* Number Checkbox */}
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="number?"
              defaultChecked={number}
              onClick={() => {
                setNumber((prev) => !prev);
              }}
              className="w-5 h-5 accent-green-600 cursor-pointer"
            />
            <label
              htmlFor="number?"
              className="text-md font-medium text-green-700"
            >
              Include Numbers
            </label>
          </div>

          {/* Special Character Checkbox */}
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              id="char?"
              defaultChecked={char}
              onClick={() => {
                setChar((prev) => !prev);
              }}
              className="w-5 h-5 accent-red-600 cursor-pointer"
            />
            <label htmlFor="char?" className="text-md font-medium text-red-700">
              Include Special Characters
            </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
