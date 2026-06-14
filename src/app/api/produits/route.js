// app/api/produits/route.js

let produits = [
  { id: 1, nom: "PC", prix: 800 },
  { id: 2, nom: "Souris", prix: 20 }
];

// LIRE (Read)
export async function GET() {
  return Response.json(produits); 
}

// AJOUTER (Create)
export async function POST(req) {
  const data = await req.json();
  const nouveau = {
    id: Date.now(),
    nom: data.nom,
    prix: data.prix
  }; 
  produits.push(nouveau); 
  return Response.json(nouveau); 
}

// SUPPRIMER (Delete)
export async function DELETE(req) {
  const { id } = await req.json(); 
  produits = produits.filter(p => p.id != id); 
  return Response.json({ message: "supprimé" }); 
}