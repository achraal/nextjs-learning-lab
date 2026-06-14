"use client"
import { useState } from "react"

export default function Calculatrice() {
  const [a, setA] = useState("")
  const [b, setB] = useState("")
  const [op, setOp] = useState("+")
  const [result, setResult] = useState(null)

  function calcul() {
    const x = parseFloat(a)
    const y = parseFloat(b)
    let r = 0
    if (op === "+") r = x + y
    if (op === "-") r = x - y
    if (op === "*") r = x * y
    if (op === "/") r = x / y
    setResult(r)
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Calculatrice Next.js</h2>
      <input type="number" value={a} onChange={(e) => setA(e.target.value)} />
      <select value={op} onChange={(e) => setOp(e.target.value)}>
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>
      <input type="number" value={b} onChange={(e) => setB(e.target.value)} />
      <br /><br />
      <button onClick={calcul}>Calculer</button>
      <br /><br />
      <div>Résultat : {result}</div>
    </div>
  )
}