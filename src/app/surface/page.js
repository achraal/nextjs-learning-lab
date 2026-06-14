"use client"
import { useState } from "react"

export default function Surface() {
  const [largeur, setLargeur] = useState("")
  const [hauteur, setHauteur] = useState("")
  const [forme, setForme] = useState("rectangle")
  const [resultat, setResultat] = useState(null)

  function calculerSurface() {
    const L = parseFloat(largeur)
    const H = parseFloat(hauteur)
    let s = 0
    if (forme === "rectangle") {
      s = L * H
    } else {
      s = (L * H) / 2
    }
    setResultat(s)
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Calcul de Surface</h2>
      <input placeholder="Largeur" type="number" value={largeur} onChange={(e) => setLargeur(e.target.value)} />
      <input placeholder="Hauteur" type="number" value={hauteur} onChange={(e) => setHauteur(e.target.value)} />
      <select value={forme} onChange={(e) => setForme(e.target.value)}>
        <option value="rectangle">Rectangle</option>
        <option value="triangle">Triangle</option>
      </select>
      <button onClick={calculerSurface}>Calculer</button>
      {resultat !== null && <p>La surface est : {resultat}</p>}
    </div>
  )
}