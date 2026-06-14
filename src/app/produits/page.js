"use client"
import { useState, useEffect } from "react"

export default function Produits() {
  const [produits, setProduits] = useState([]);
  const [nom, setNom] = useState("");
  const [prix, setPrix] = useState("");

  // Charger les produits au démarrage
  useEffect(() => {
    refresh();
  }, []);

  const refresh = () => {
    fetch("/api/produits")
      .then(res => res.json())
      .then(data => setProduits(data)); 
  };

  // Fonction pour AJOUTER
  async function ajouter() {
    await fetch("/api/produits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, prix: parseFloat(prix) }) 
    });
    setNom(""); setPrix("");
    refresh(); // Recharger la liste
  }

  // Fonction pour SUPPRIMER
  async function supprimer(id) {
    await fetch("/api/produits", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id })
    });
    refresh();
  }

  return (
    <div style={{ padding: "40px" }}>
      <h2>Gestion des Produits</h2>
      
      {/* Formulaire d'ajout */}
      <input placeholder="Nom" value={nom} onChange={e => setNom(e.target.value)} />
      <input placeholder="Prix" type="number" value={prix} onChange={e => setPrix(e.target.value)} />
      <button onClick={ajouter}>Ajouter Produit</button> 

      <hr />

      <ul>
        {produits.map(p => (
          <li key={p.id}>
            {p.nom} - {p.prix} € 
            <button onClick={() => supprimer(p.id)} style={{ marginLeft: "10px", color: "red" }}>
              Supprimer
            </button>
          </li>
        ))} 
      </ul>
    </div>
  );
}