let input = document.querySelector(".inp")
let tugma = document.querySelector(".send-btn")
let ota = document.querySelector(".container")
let darkmode = document.querySelector(".mode-btn")



darkmode.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
function eslatma_qushish() {
  
     if(input.value.length > 0){
 let div = document.createElement("div")
    div.classList.add("todo-item")
    div.innerHTML = `
<label>
        <input  type="checkbox" class="check1">
        <span></span>
    </label>
    <p>${input.value}</p>
    <div class="icons">
        <button class="edit">✏️</button>
        <button class="delete">🗑️</button>
    </div>
`

   div.querySelector(".edit").addEventListener("click", ()=>{
   let yangi_nom = prompt("Eslatmaning yangi nomi", div.querySelector("p").innerHTML)
   div.querySelector("p").innerHTML = yangi_nom
})
   div.querySelector(".delete").addEventListener("click", ()=>{
    div.remove()
   })
   div.querySelector(".check1").addEventListener("click", ()=>{
    if(div.querySelector(".check1").checked == true){
      div.querySelector("p").classList.add("strike")
    }
    else{
       div.querySelector("p").classList.remove("strike")
    }
   })


 

ota.append(div)
input.value = ""
     }else if(input.value.length == 0){
      alert("Hali eslatmaga nom bermadingiz")}
     div.querySelector(".edit")
}


tugma.addEventListener("click", eslatma_qushish)


window.addEventListener("keydown", (e)=>{
  if(e.key == "Enter" && input.value.length > 0){
eslatma_qushish()
  }
  else if(e.key == "Enter" && input.value.length == 0){
alert("Hali eslatmaga nom bermadingiz")
    }
})