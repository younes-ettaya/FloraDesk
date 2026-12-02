

let allplants = [];
let array_categorie = []
let array_exposition = [];

let Valider = null;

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

const confirm_box = document.getElementById("confirm-box");
const cancle_delete = document.getElementById("cancle-delete");
const confirm_delete = document.getElementById("confirm-delete");

const filtre_categorie = document.getElementById("filtre_categorie");

//les statistique
const reference = document.getElementById("reference");
const stock_totale = document.getElementById("stock_totale");
const totale_Prix = document.getElementById("totale_Prix");
const Stock_critique_5 = document.getElementById("Stock_critique_5");


const Action_faire = document.getElementById("Action_faire");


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
    button_Modifier.addEventListener("click", () => {
        dialog.showModal();
        modifier(plant);

    })
    div4.appendChild(button_Modifier);

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-pen";
    button_Modifier.appendChild(icon);

    button_Modifier.append(" Modifier");

    const button_Supprimer = document.createElement("button");
    button_Supprimer.className = "bg-white border border-zinc-500 px-4 py-2 rounded-[15px] font-medium text-orange-800";
    button_Supprimer.addEventListener("click", () => {
        confirm_box.showModal();
        cancle_delete.onclick = () => {
            confirm_box.close();
        }

        
        confirm_delete.onclick = () => {
            Supprimer(plant.id);
            confirm_box.close();
        };

        
        
        
    });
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
    Action_faire.textContent = "Ajouter une plante";
    Formailaire.reset();
    dialog.close();


})
fermer_formulaire.addEventListener("click", () => {
    Action_faire.textContent = "Ajouter une plante";
    Formailaire.reset();
    dialog.close();

})

function Statistique() {
    let resultat1 = allplants.filter(plante => plante.quantity > 0).length
    reference.textContent = resultat1
    let resultat2 = allplants.reduce((totale, plante) => totale + plante.quantity, 0);
    stock_totale.textContent = resultat2;
    let resultat3 = allplants.reduce((totale, plante) => totale + plante.price * plante.quantity, 0);
    totale_Prix.textContent = resultat3;
    let resultat4 = allplants.filter(plante => plante.quantity <= 5).length
    Stock_critique_5.textContent = resultat4;

}


// validation pa regex
nom_commun.addEventListener("input", (e) => {
    e.preventDefault();
    if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ]+([ '-][a-zA-ZÀ-ÖØ-öø-ÿ]+)*$/.test(nom_commun.value)) {
        error_nom.textContent = "Veuillez saisir un nom valide, sans chiffres ni caractères spéciaux"
        return
    }
    else {
        error_nom.textContent = "";
    }
})
prix_input.addEventListener("input", (e) => {
    e.preventDefault();
    if (!/^(?!0+(\.0{1,2})?$)\d+(\.\d{1,2})?$/.test(prix_input.value)) {
        error_prix.textContent = "Veuillez saisir un prix valide, strictement supérieur à 0."
        return
    }
    else {
        error_prix.textContent = "";
    }
})
Quantité_nmber.addEventListener("input", (e) => {
    e.preventDefault();

    if (!/^\d+$/.test(Quantité_nmber.value)) {
        error_Quantité.textContent = "Veuillez saisir une quantité entière supérieure ou égale à 0"
        return
    }
    else {
        error_Quantité.textContent = "";
    }

})
url_input.addEventListener("input", (e) => {
    e.preventDefault();
    if (!/^https?:\/\/\S+\.(jpg|jpeg|png|gif|webp|svg)(\?\S*)?$/i.test(url_input.value)) {
        error_url.textContent = "Veuillez saisir une URL d’image valide."
        return
    }
    else {
        error_url.textContent = "";
    }
})


//fonctionnaliter de valider les champs
function validation() {
    let valider = true;
    if (nom_commun.value == "") {
        error_nom.textContent = " nom et vide "
        valider = false;

    }
    if (categorie_ajout.value == "") {
        error_categorie.textContent = "categorie et vide "
        valider = false;

    }
    if (exposition_ajout.value == "") {
        error_exposition.textContent = "exposition et vide "
        valider = false;

    }
    if (Quantité_nmber.value == "") {
        error_Quantité.textContent = "Quantité et vide "
        valider = false;

    }
    if (prix_input.value == "") {
        error_prix.textContent = "prix et vide "
        valider = false;

    }


    return valider;



}


// fonctionalite d'ajoute une plante
function Ajouter() {
    let obj = {
        name: nom_commun.value,
        category: categorie_ajout.value,
        exposition: exposition_ajout.value,
        quantity: Number(Quantité_nmber.value),
        price: prix_input.value,
        image: url_input.value

    }
    allplants.unshift(obj);
    Formailaire.reset();

}

// fonction de charer input est la fonction qui  return la modification  
function modifier(plant) {
    Valider = plant.id
    nom_commun.value = plant.name,
    categorie_ajout.value = plant.category
    exposition_ajout.value = plant.exposition
    Quantité_nmber.value = plant.quantity
    prix_input.value = plant.price
    url_input.value = plant.image
    Action_faire.textContent = "Modification";


}
function returninputModifer() {
    const plant = allplants.find((p) => p.id === Valider)
    plant.name = nom_commun.value;
    plant.category = categorie_ajout.value;
    plant.exposition = exposition_ajout.value;
    plant.quantity = Number(Quantité_nmber.value);
    plant.price = prix_input.value;
    plant.image = url_input.value;
    Formailaire.reset();
}

function Supprimer(id){
 allplants  = allplants.filter( plante => plante.id !== id)
  afficherplants(allplants);

}

// les fonction de charger les options de chaque input categories 
function getCategories() {
    allplants.forEach(plante => {
        if (!array_categorie.includes(plante.category)) {
            array_categorie.push(plante.category)
        }

    });
}
function afficherCategorie() {
    array_categorie.forEach(categorie => {
        const option = document.createElement("option");
        option.value = categorie;
        option.textContent = categorie;

        categorie_ajout.appendChild(option);
    })
}
function getexposition() {
    allplants.forEach(plante => {
        if (!array_exposition.includes(plante.exposition)) {
            array_exposition.push(plante.exposition)
        }
    })
}
function afficherexposition() {
    array_exposition.forEach(exposition => {
        const option = document.createElement("option");

        option.value = exposition;
        option.textContent = exposition;

        exposition_ajout.appendChild(option);
    })
}
function filterCategories() {
    allplants.forEach(plante => {
        if (!array_categorie.includes(plante.category)) {
            array_categorie.push(plante.category)
        }

    });
}
function AfficherfilterCategorie() {
    array_categorie.forEach(categorie => {
        const option = document.createElement("option");
        option.value = categorie;
        option.textContent = categorie;

        filtre_categorie.appendChild(option);
    })
}



enregistrer_ajoute.addEventListener("click", (e) => {
    e.preventDefault();

    if (!validation()) {
        return;
    }
    if (Valider == null) {
        Action_faire.textContent = "Ajouter une plante";
        Ajouter()
        dialog.close();
    }
    else if (Valider != 0) {
        returninputModifer();
        Action_faire.textContent = "Ajouter une plante";
        dialog.close();
    }
    Statistique()
    afficherplants(allplants)

})




























async function init() {
    allplants = await fetchplants();
    //les option de Categories
    getCategories();
    afficherCategorie();

    //les option de exposition
    getexposition();
    afficherexposition();

    // les option de filter par categories
    filterCategories();
    AfficherfilterCategorie();

    // les statistiques
    Statistique();

    afficherplants(allplants);
    console.log(allplants);



}
init();
