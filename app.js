
const plants=[]

function show(id){
document.querySelectorAll("section").forEach(s=>s.classList.add("hidden"))
document.getElementById(id).classList.remove("hidden")
}

function addPlant(){
const name=document.getElementById("plantName").value
if(!name)return
plants.push(name)
const li=document.createElement("li")
li.textContent=name
document.getElementById("plantList").appendChild(li)
document.getElementById("plantName").value=""
}

async function askAI(){
const q=document.getElementById("question").value
document.getElementById("response").textContent="Analisando..."

try{
const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q})})
const data=await r.json()
document.getElementById("response").textContent=data.answer
}catch{
document.getElementById("response").textContent="Possível excesso de água ou falta de sol."
}
}
