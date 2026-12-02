

let allplants = [];



async function fetchplants() {

    const response = await fetch("../data/plants.json")
    if (!response.ok) {
        throw new Error("Erreur lors de la récupération des pays");
    }

    const data = await response.json();
    return data.plants;


}




const liste_plants = document.getElementById("liste-plants");
const dialog = document.getElementById("dialog");
const btn_ajouter = document.getElementById("btn_ajouter");
const Annuler_Ajouter = document.getElementById("Annuler_Ajouter");
const fermer_formulaire = document.getElementById("fermer_formulaire");
const compteur_plante = document.getElementById("compteur_plante");


const nom_commun = document.getElementById("nom_commun");
const categorie_ajout = document.getElementById("categorie_ajout");
const exposition_ajout = document.getElementById("exposition_ajout");
const Quantité_nmber = document.getElementById("Quantité_nmber");
const prix_input = document.getElementById("prix_input");
const url_input = document.getElementById("url_input");
const Formailaire = document.getElementById("Formailaire");

const enregistrer_ajoute = document.getElementById("enregistrer_ajoute");
const error_nom = document.getElementById("error_nom");
const error_categorie = document.getElementById("error_categorie");
const error_exposition = document.getElementById("error_exposition");
const error_Quantité = document.getElementById("error_Quantité");
const error_prix = document.getElementById("error_prix");
const error_url = document.getElementById("error_url");


function crreteplant(plant) {

    const article = document.createElement("article");
    article.className = "border border-neutral-500 rounded-[10px]";
    liste_plants.appendChild(article);

    const imag = document.createElement("img");
    imag.className = "rounded-t-[8px] w-full h-[250px] object-cover";
    imag.src = plant?.image || "asset/Drapeau_img.png";
    article.appendChild(imag);

    const div = document.createElement("div");
    div.className = "flex flex-col gap-2 p-3";
    article.appendChild(div);

    const div1 = document.createElement("div");
    div1.className = "flex justify-between";
    div.appendChild(div1);

    const nome = document.createElement("h3");
    nome.className = "font-bold text-[14px] ";
    nome.textContent = plant.name;
    div1.appendChild(nome);

    const category = document.createElement("p");
    category.className = "text-green-700 font-medium text-[11px] h-fit bg-slate-400 p-1 rounded-[14px]";
    category.textContent = plant.category;
    div1.appendChild(category);

    const div2 = document.createElement("div");
    div2.className = "flex justify-between";
    div.appendChild(div2);

    const price = document.createElement("p");
    price.className = "text-[18px] font-bold ";
    price.textContent = plant.price + " DH";
    div2.appendChild(price);

    const scientificname = document.createElement("p");
    scientificname.className = "text-zinc-800 text-[12px]";
    scientificname.textContent = plant.scientificName;
    div2.appendChild(scientificname);

    const div3 = document.createElement("div");
    div3.className = "flex gap-2 items-center";
    div.appendChild(div3);

    const iconSun = document.createElement("i");
    iconSun.className = "fa-regular fa-sun text-yellow-400";
    div3.appendChild(iconSun);

    const soleil = document.createElement("p");
    soleil.className = "font-semibold";
    soleil.textContent = plant.exposition;
    div3.appendChild(soleil);

    const div4 = document.createElement("div");
    div4.className = "flex flex-wrap gap-2 justify-around";
    div.appendChild(div4);

    const button_Modifier = document.createElement("button");
    button_Modifier.className = "bg-white border border-zinc-500 px-4 py-2 rounded-[15px] font-medium";
    div4.appendChild(button_Modifier);

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-pen";
    button_Modifier.appendChild(icon);

    button_Modifier.append(" Modifier");

    const button_Supprimer = document.createElement("button");
    button_Supprimer.className = "bg-white border border-zinc-500 px-4 py-2 rounded-[15px] font-medium text-orange-800";
    div4.appendChild(button_Supprimer);

    const icon2 = document.createElement("i");
    icon2.className = "fa-solid fa-trash";
    button_Supprimer.appendChild(icon2);

    button_Supprimer.append(" Supprimer");

}

function afficherplants(plantes) {
    liste_plants.textContent = "";
    compteur_plante.textContent = allplants.length + "  plants";
    plantes.forEach(plante => {
        crreteplant(plante);
    })

}

btn_ajouter.addEventListener("click", () => {
    dialog.showModal();

})
Annuler_Ajouter.addEventListener("click", () => {
    dialog.close();

})
fermer_formulaire.addEventListener("click", () => {
    dialog.close();

})


function Ajouter() {
    let obj = {
        name: nom_commun.value,
        category: categorie_ajout.value,
        exposition: exposition_ajout.value,
        quantity: Quantité_nmber.value,
        price: prix_input.value,
        image: url_input.value

    }
    allplants.unshift(obj);
    Formailaire.reset();

}

function validation() {
    let valider = true;
    if (nom_commun.value == "") {
        error_nom.textContent = "le nom invalide"
         valider = false;
         
    }
    if (categorie_ajout.value == "") {
        error_categorie.textContent = "knrgnrg"
          valider = false;
         
    }
    if (exposition_ajout.value == "") {
        error_exposition.textContent = "orugbrkg"
         valider = false;
         
    }
    if (Quantité_nmber.value == "") {
        error_Quantité.textContent = "erreur de Quantité"
         valider = false;
         
    }
    if (prix_input.value == "") {
        error_prix.textContent = "erreur de prix"
         valider = false;
         
    }
    if (url_input.value == "") {
        error_url.textContent = "url invalide"
         valider = false;
         
    }

  return valider;



}

enregistrer_ajoute.addEventListener("click", (e) => {
    e.preventDefault();
    if(!validation()){
        return
    }
    Ajouter()
    afficherplants(allplants)

})





nom_commun.addEventListener("input", (e) => {
    e.preventDefault();
    if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ]+([ '-][a-zA-ZÀ-ÖØ-öø-ÿ]+)*$/) {
        error_nom.textContent = "le nom invalide"
        return
    }
    else {
        error_nom.textContent = "";
    }

})
























async function init() {
    allplants = await fetchplants();
    console.log(allplants);
    afficherplants(allplants)
}
init();
