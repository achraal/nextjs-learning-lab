export async function generateStaticParams() {
  return [
    { id: "1" },
    { id: "2" },
    { id: "3" }
  ]
}

export default function Product({ params }) {
  return (
    <div style={{ padding: "40px" }}>
      <h2>Fiche Produit</h2>
      <p>Affichage du produit numéro : {params.id}</p>
    </div>
  )
}