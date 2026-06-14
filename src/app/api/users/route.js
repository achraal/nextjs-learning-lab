export async function GET(){
const users = [
{id:1,name:"Ali"},
{id:2,name:"Sara"},
{id:3,name:"Omar"}
]
return Response.json(users)
}
