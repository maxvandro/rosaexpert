
export default async function handler(req,res){
if(req.method!=="POST"){return res.status(405).end()}
const {question}=req.body
res.json({answer:"Possível estresse hídrico. Verifique drenagem e sol pleno."})
}
