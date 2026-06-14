export default async function Page() {
  const time = new Date().toLocaleTimeString()
  
  return (
    <div style={{ padding: "40px" }}>
      <h2>Heure serveur</h2>
      <p>L'heure actuelle générée par le serveur est : {time}</p>
    </div>
  )
}