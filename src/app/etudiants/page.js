// app/etudiants/page.js
"use client"
import { useState, useEffect } from "react" 

export default function Etudiants() {
  const [etudiants, setEtudiants] = useState([]);
  const [nom, setNom] = useState("");
  const [note, setNote] = useState("");

  // Récupération des données au chargement de la page 
  useEffect(() => {
    fetch("/api/etudiants") 
      .then(res => res.json()) 
      .then(data => setEtudiants(data));
  }, []);

  async function ajouter() {
    const res = await fetch("/api/etudiants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, note: parseFloat(note) })
    });
    
    if (res.ok) {
      const nouveau = await res.json();
      setEtudiants([...etudiants, nouveau]); // Mise à jour de l'affichage
      setNom(""); setNote(""); // Réinitialiser le formulaire
    }
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Gestion des étudiants</h2>
      
      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Nom de l'étudiant" value={nom} onChange={e => setNom(e.target.value)} />
        <input placeholder="Note" type="number" value={note} onChange={e => setNote(e.target.value)} />
        <button onClick={ajouter}>Ajouter</button>
      </div>

      <hr />

      <h3>Liste étudiants</h3> 
      <ul>
        {etudiants.map(e => (
          <li key={e.id}>
            {e.nom} - note : {e.note} 
          </li>
        ))}
      </ul>
    </div>
  );
}