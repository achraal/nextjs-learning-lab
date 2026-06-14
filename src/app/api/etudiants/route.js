// app/api/etudiants/route.js

let etudiants = [
  { id: 1, nom: "Ali", note: 14 },
  { id: 2, nom: "Sara", note: 16 }
]; 

export async function GET() {
  return Response.json(etudiants); 
}

export async function POST(req) {
  const data = await req.json(); 
  const e = {
    id: Date.now(), 
    nom: data.nom, 
    note: data.note 
  };
  etudiants.push(e); 
  return Response.json(e); 
}