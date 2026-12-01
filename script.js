
async function fetchplants() {
   
        const response = await fetch("../data/plants.json")
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération des pays");
        }

        const data = await response.json();
        return data.plants;
   
    
}

let allplants=[];


const liste_plants = document.getElementById("liste-plants");
const dialog = document.getElementById("dialog");
const btn_ajouter = document.getElementById("btn_ajouter");
const Annuler_Ajouter = document.getElementById("Annuler_Ajouter");


function crreteplant(plant){
     
    const article = document.createElement("article");
 article.className = "border border-neutral-500 rounded-[10px]";
liste_plants.appendChild(article);

    const imag = document.createElement("img")
    imag.className = "rounded-t-[8px] w-full h-[250px] object-cover"
    imag.src = plant.image
    article.appendChild(imag);

   const div = document.createElement("div");
   div.className= "p-3"
   article.appendChild(div);

    
   const cateygory = document.createElement("p");
   cateygory.className="bg-green-900 text-white font-normal text-[14px] w-fit p-1 rounded-[8px]";
   cateygory.textContent = plant.category
   div.appendChild(cateygory);

   const nome = document.createElement("h3");
   nome.className = "font-semibold text-[20px]";
   nome.textContent = plant.name
   div.appendChild(nome);


   const scientificname = document.createElement("p");
   scientificname.className ="text-zinc-600 text-[14px] ";
   scientificname.textContent=plant.scientificName
   div.appendChild(scientificname);

   const price = document.createElement("p");
   price.className ="text-[18px] font-semibold"
   price.textContent = plant.price + "DH"
   div.appendChild(price);

   const div2 = document.createElement("div");
   div2.className="flex flex-wrap justify-around";
   div.appendChild(div2);


   const button_Modifier= document.createElement("button");
   button_Modifier.className ="bg-white border border-zinc-500 px-4 py-2 rounded-[8px] font-medium"
   button_Modifier.textContent = "Modifer"
    div2.appendChild(button_Modifier);

   const button_Supprimer= document.createElement("button");
   button_Supprimer.className ="bg-white border border-zinc-500 px-4 py-2 rounded-[8px] font-medium text-orange-800"
      button_Supprimer.textContent = "Supprimer"
    div2.appendChild(button_Supprimer);

    
}



function afficherplants(plantes){
    liste_plants.textContent="";
    plantes.forEach( plante => {
        crreteplant(plante);
    })
    
}


btn_ajouter.addEventListener("click",()=>{
    dialog.showModal();
    
})
Annuler_Ajouter.addEventListener("click",()=>{
    dialog.close();
    
})
































async function init(){
    allplants = await fetchplants();
    console.log(allplants);
    afficherplants(allplants)
}
 init();