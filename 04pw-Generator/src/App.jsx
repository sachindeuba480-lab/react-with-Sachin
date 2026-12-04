
import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')

  // Reference for password input
  const passwordRef = useRef(null)

  // Password generator
  const passwordGenerator = useCallback(() => {
    let pass = ''
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'

    if (numberAllowed) str += '0123456789'
    if (charAllowed) str += '!@#$%^&*-_+=[]{}~`'

    for (let i = 0; i < length; i++) {
      const char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  // Copy password
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, password.length)
    window.navigator.clipboard.writeText(password)
  }, [password])

  // Generate password whenever settings change
  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

      {/* Main Card */}
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 shadow-2xl rounded-2xl p-6">

        {/* Heading */}
        <h1 className="text-2xl font-bold text-white text-center mb-2">
          Password Generator
        </h1>

        <p className="text-slate-400 text-sm text-center mb-6">
          Create a strong and secure password
        </p>

        {/* Password Display */}
        <div className="flex rounded-xl overflow-hidden bg-slate-950 border border-slate-600 mb-6">

          <input
            type="text"
            value={password}
            readOnly
            ref={passwordRef}
            className="outline-none w-full py-3 px-4 bg-transparent text-cyan-400 font-mono text-lg tracking-wider"
            placeholder="Your password"
          />

          <button
            onClick={copyPasswordToClipboard}
            className="bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold px-5 transition-colors"
          >
            Copy
          </button>

        </div>

        {/* Settings Section */}
        <div className="bg-slate-700 rounded-xl p-4 space-y-5">

          {/* Length Control */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-white font-medium">
                Password Length
              </label>

              <span className="bg-slate-900 text-cyan-400 px-3 py-1 rounded-lg font-semibold">
                {length}
              </span>
            </div>

            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full cursor-pointer accent-cyan-400"
            />
          </div>

          {/* Checkbox Options */}
          <div className="flex flex-wrap gap-5">

            <label className="flex items-center gap-2 text-white cursor-pointer">
              <input
                type="checkbox"
                checked={numberAllowed}
                onChange={() => setNumberAllowed((prev) => !prev)}
                className="w-4 h-4 accent-cyan-400 cursor-pointer"
              />
              <span>Numbers</span>
            </label>

            <label className="flex items-center gap-2 text-white cursor-pointer">
              <input
                type="checkbox"
                checked={charAllowed}
                onChange={() => setCharAllowed((prev) => !prev)}
                className="w-4 h-4 accent-cyan-400 cursor-pointer"
              />
              <span>Special Characters</span>
            </label>

          </div>

        </div>

        {/* Footer */}
        <p className="text-slate-500 text-xs text-center mt-5">
          Customize your password to make it stronger.
        </p>

      </div>
    </div>
  )
}

export default App
