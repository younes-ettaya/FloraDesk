
let allplants = [];
let array_categorie = []
let array_exposition = [];

let Valider = null;

async function fetchplants() {
    try {

        const response = await fetch("./data/plants.json")
        if (!response.ok) {
            throw new Error("Erreur lors de la récupération des pays");
        }

        const data = await response.json();
        return data.plants;
    } catch (error) {
        console.error(error);
        throw error;
    }


}


//la liste des plantes
const liste_plants = document.getElementById("liste-plants");

//formulaire pour ajouter une plante
const dialog = document.getElementById("dialog");
const btn_ajouter = document.getElementById("btn_ajouter");
const enregistrer_ajoute = document.getElementById("enregistrer_ajoute");
const Annuler_Ajouter = document.getElementById("Annuler_Ajouter");
const fermer_formulaire = document.getElementById("fermer_formulaire");


// compteur des plantes
const compteur_plante = document.getElementById("compteur_plante");

//les input de ajouter une plante 
const nom_commun = document.getElementById("nom_commun");
const categorie_ajout = document.getElementById("categorie_ajout");
const exposition_ajout = document.getElementById("exposition_ajout");
const Quantité_nmber = document.getElementById("Quantité_nmber");
const prix_input = document.getElementById("prix_input");
const url_input = document.getElementById("url_input");
const Formailaire = document.getElementById("Formailaire");

//button pour faire reset a formulaire de recherche ou filtre ou tri
const reset_formulaire_recherche = document.getElementById("reset_formulaire_recherche");

//formulaire pour faire reset a formulaire de recherche ou filtre ou tri
const Formailaire_recherhce = document.getElementById("Formailaire_recherhce");

//regex pour valider input D'ajoute une plante
const error_nom = document.getElementById("error_nom");
const error_categorie = document.getElementById("error_categorie");
const error_exposition = document.getElementById("error_exposition");
const error_Quantité = document.getElementById("error_Quantité");
const error_prix = document.getElementById("error_prix");
const error_url = document.getElementById("error_url");

// dialog de confirmer la suppression ou annuler
const confirm_box = document.getElementById("confirm-box");
const cancle_delete = document.getElementById("cancle-delete");
const confirm_delete = document.getElementById("confirm-delete");


//pour les options de categories pour filtrer
const filtre_categorie = document.getElementById("filtre_categorie");

//les statistique ou dasbord
const reference = document.getElementById("reference");
const stock_totale = document.getElementById("stock_totale");
const totale_Prix = document.getElementById("totale_Prix");
const Stock_critique_5 = document.getElementById("Stock_critique_5");

//tout les case de Tri
const Tri = document.getElementById("tout_case_de_Tri");

//la frase qui affiche selon l'action faire
const Action_faire = document.getElementById("Action_faire");

// Recherche une plante par nom
const recherche_nom = document.getElementById("recherche_nom");

//affichage de ville saisir
const ville_localiser = document.getElementById("ville_localiser");

//les Conditions climatiques qui changer dans la carte de meteo selon la Ville
const temperateur = document.getElementById("temperateur");
const wind_speed = document.getElementById("wind_speed");
const Pluie = document.getElementById("Pluie");

//les information selon input button recherche et message afficher 
const input_ville = document.getElementById("input_ville");
const button_recher_ville = document.getElementById("button_recher_ville");
const message_meteo = document.getElementById("message_meteo");
const info_ville = document.getElementById("info_ville");

//if aucune plante
const Aucune_plante = document.getElementById("Aucune_plante");

const ilya_ville = document.getElementById("ilya_ville");
const Aucune_ville = document.getElementById("Aucune_ville");
const message_erreur = document.getElementById("message_erreur");



function createPlant(plant) {

    const article = document.createElement("article");
    article.className = "border-2 border-emerald-800 rounded-[10px] hover:shadow-2xl";
    liste_plants.appendChild(article);

    const imag = document.createElement("img");
    imag.className = "rounded-t-[8px] w-full h-[250px] object-cover";
    imag.src = plant?.image || "asset/plante_par_defaut.webp";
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
    category.className = "text-green-700 font-medium text-[13px] bg-orange-300 p-1 rounded-[14px] ";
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
    scientificname.className = "text-white bg-gray-400 rounded-[10px] p-1 font-bold text-[12px]";
    scientificname.textContent = "Quantité : " + plant.quantity;
    div2.appendChild(scientificname);

    const div3 = document.createElement("div");
    div3.className = "flex justify-between gap-2 items-center";
    div.appendChild(div3);

    const soleil = document.createElement("p");
    soleil.className = "font-semibold";
    div3.appendChild(soleil);

    const iconSun = document.createElement("i");
    iconSun.className = "fa-regular fa-sun text-yellow-400";
    soleil.appendChild(iconSun);

    soleil.append(" " + plant.exposition);

    if (plant.quantity <= 5) {

        const stock = document.createElement("p");

        stock.className = "bg-orange-700 p-1 border border-y-orange-950 rounded-[12px] font-medium text-slate-950";
         
        stock.textContent = "Stock critique";
        article.className =" border-2 border-red-900 rounded-[14px]"
        div3.appendChild(stock);
    }

    const div4 = document.createElement("div");
    div4.className = "flex flex-wrap gap-2 justify-around";
    div.appendChild(div4);

    const button_Modifier = document.createElement("button");
    button_Modifier.className = "bg-white border hover:shadow-md border-zinc-500 px-4 py-2 rounded-[15px] font-medium";
    button_Modifier.addEventListener("click", () => {
        dialog.showModal();
        charge_form_modf(plant);

    })
    div4.appendChild(button_Modifier);

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-pen";
    button_Modifier.appendChild(icon);

    button_Modifier.append(" Modifier");

    const button_Supprimer = document.createElement("button");
    button_Supprimer.className = "bg-white border hover:shadow-md border-zinc-500 px-4 py-2 rounded-[15px] font-medium text-orange-800";
    button_Supprimer.addEventListener("click", () => {
        confirm_box.showModal();
        cancle_delete.onclick = () => {
            confirm_box.close();
        }


        confirm_delete.onclick = () => {
            Supprimer(plant.id);
            Statistique();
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
    compteur_plante.textContent = allplants.length + "  plantes ";
    if (plantes.length === 0) {
        Aucune_plante.hidden = false;
    } else {
        Aucune_plante.hidden = true;

    }
    plantes.forEach(plante => {
        createPlant(plante);
    })

}


//fonctionnaliter de valider les champs
function validation_input() {

    let cheker = true;

    if (!nom_commun.disabled &&
        !/^[a-zA-ZÀ-ÖØ-öø-ÿ]+([ '-][a-zA-ZÀ-ÖØ-öø-ÿ]+)*$/.test(nom_commun.value.trim())) {

        error_nom.textContent = "Veuillez saisir un nom valide.";
        cheker = false;

    } else {
        error_nom.textContent = "";
    }

    if (categorie_ajout.value === "") {

        error_categorie.textContent = "Veuillez choisir une catégorie.";
        cheker = false;

    } else {
        error_categorie.textContent = "";
    }

    if (!exposition_ajout.disabled && exposition_ajout.value === "") {

        error_exposition.textContent = "Veuillez choisir une exposition.";
        cheker = false;

    } else {
        error_exposition.textContent = "";
    }

    if (!/^\d+$/.test(Quantité_nmber.value)) {

        error_Quantité.textContent = "Veuillez saisir une quantité entière supérieure ou égale à 0.";
        cheker = false;

    } else {
        error_Quantité.textContent = "";
    }

    if (!/^(?!0+(\.0{1,2})?$)\d+(\.\d{1,2})?$/.test(prix_input.value)) {

        error_prix.textContent = "Veuillez saisir un prix strictement supérieur à 0.";
        cheker = false;

    } else {
        error_prix.textContent = "";
    }

    if (!url_input.disabled &&
        url_input.value.trim() !== "" &&
        !/^https?:\/\/\S+\.(jpg|jpeg|png|gif|webp|svg)(\?\S*)?$/i.test(url_input.value.trim())) {

        error_url.textContent = "Veuillez saisir une URL d’image valide.";
        cheker = false;

    } else {
        error_url.textContent = "";
    }

    return cheker;
}

function Statistique() {
    let resultat1 = allplants.filter(plante => plante.quantity > 0).length
    reference.textContent = resultat1
    let resultat2 = allplants.reduce((totale, plante) => totale + plante.quantity, 0);
    stock_totale.textContent = resultat2;
    let resultat3 = allplants.reduce((totale, plante) => totale + plante.price * plante.quantity, 0);
    totale_Prix.textContent = resultat3 + " DH"
    let resultat4 = allplants.filter(plante => plante.quantity <= 5).length
    Stock_critique_5.textContent = resultat4;

}


// fonctionalite d'ajoute une plante
function Ajouter_plant() {
    let obj = {
        id: "plt-" + Date.now(),
        name: nom_commun.value,
        category: categorie_ajout.value,
        exposition: exposition_ajout.value,
        scientificName: "N/B",
        quantity: Number(Quantité_nmber.value),
        price: prix_input.value,
        image: url_input.value

    }
    allplants.unshift(obj);
    Formailaire.reset();
    Tri.selectedIndex = 0;
    filtre_categorie.selectedIndex = 0;
    recherche_nom.value = "";
    Formailaire_recherhce.reset();
    localStorage.setItem("data", JSON.stringify(allplants))


}

// fonction de charger formulaire par les information de plante 
function charge_form_modf(plant) {
    reset_errors()
    Valider = plant.id
    nom_commun.value = plant.name,
        nom_commun.setAttribute("disabled", "")
    categorie_ajout.value = plant.category
    exposition_ajout.value = plant.exposition
    exposition_ajout.setAttribute("disabled", "")
    Quantité_nmber.value = plant.quantity
    prix_input.value = plant.price
    url_input.value = plant.image
    url_input.setAttribute("disabled", "")
    Action_faire.textContent = "Modification";


}


function reset_errors() {
    error_nom.textContent = "";
    error_categorie.textContent = "";
    error_exposition.textContent = "";
    error_Quantité.textContent = "";
    error_prix.textContent = "";
    error_url.textContent = "";
}
// fonction qui return les information changer a la carte plante
function Modifier(id) {
    const plant = allplants.find((p) => p.id === id)
    plant.name = nom_commun.value;
    plant.category = categorie_ajout.value;
    plant.exposition = exposition_ajout.value;
    plant.quantity = Number(Quantité_nmber.value);
    plant.price = prix_input.value;
    plant.image = url_input.value;
    nom_commun.removeAttribute("disabled");
    exposition_ajout.removeAttribute("disabled");
    url_input.removeAttribute("disabled");
    Valider = null;
    Formailaire.reset();
    Tri.selectedIndex = 0;
    filtre_categorie.selectedIndex = 0;
    recherche_nom.value = "";
    Formailaire_recherhce.reset();
    localStorage.setItem("data", JSON.stringify(allplants))

}

//fonction de suppression (plante)
function Supprimer(id) {
    allplants = allplants.filter(plante => plante.id !== id)
    afficherplants(allplants);
    Tri.selectedIndex = 0;
    filtre_categorie.selectedIndex = 0;
    recherche_nom.value = "";
    Formailaire_recherhce.reset();
    localStorage.setItem("data", JSON.stringify(allplants))

}

// les fonction qui charger les options de  categories et exposition dans tout les formulaire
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


//fonction de recherche par nom ou filtrer par categorie et tri par touts les options
function recherche_plante() {
    const input_recherche = recherche_nom.value.toLowerCase().trim();
    let resultat5 = allplants.filter(plante => {
        let recherche_test1 = plante.name.toLowerCase().includes(input_recherche)
        let recherche_test2 = plante.scientificName.toLowerCase().includes(input_recherche)

        let categorie_test
        if (filtre_categorie.value === "all") {
            categorie_test = true;
        } else {
            categorie_test = plante.category === filtre_categorie.value
        }
        return (recherche_test1 || recherche_test2) && categorie_test
    });
    if (Tri.value == "Croissante_Quantité") {
        resultat5.sort((a, b) => a.quantity - b.quantity);
    }
    if (Tri.value == "Décroissante_Quantité") {
        resultat5.sort((a, b) => b.quantity - a.quantity);
    }
    if (Tri.value == "Croissante_Prix") {
        resultat5.sort((a, b) => a.price - b.price);
    }
    if (Tri.value == "Décroissante_Prix") {
        resultat5.sort((a, b) => b.price - a.price);
    }
    if (Tri.value == "Décroissante_Prix") {
        resultat5.sort((a, b) => b.price - a.price);
    }
    if (Tri.value == "A_de_Z") {
        resultat5.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (Tri.value == "Z_de_A") {
        resultat5.sort((a, b) => b.name.localeCompare(a.name));
    }
    afficherplants(resultat5);
    compteur_plante.textContent = resultat5.length + "  plants";
}

// fetch data meteo 
async function fetchmeteo(city) {
    try {

        const response1 = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`)
        if (!response1.ok) {
            throw new Error("Erreur lors de la recupiration de data ")
        }
        const data1 = await response1.json()

        const place = data1.results?.[0]
        if (place == undefined) {
            message_meteo.textContent = "Ville introuvable. Veuillez vérifier le nom saisi."
            message_erreur.textContent = "Ville introuvable";
            Aucune_ville.hidden = false;
            ilya_ville.hidden = true;
            return;
        } else {
            Aucune_ville.hidden = true;
            ilya_ville.hidden = false
        }

        console.log(place);

        const response2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code,relative_humidity_2m`)
        if (!response2.ok) {
            throw new Error("Erreur lors de la recupiration de data ")
        }
        const data2 = await response2.json()
        console.log(data2.current);
        const ville = data2.current
        ville_localiser.textContent = place.name + " , " + place.country
        temperateur.textContent = ville.temperature_2m + " °C ";
        wind_speed.innerHTML = `<i class="fa-solid fa-wind"></i> Vent ${ville.wind_speed_10m} km/h `
        Pluie.innerHTML = `<i class="fa-solid fa-droplet"></i>  Pluie ${ville.precipitation} mm`
        if (ville.precipitation > 0) {
            info_ville.textContent = "Il pleut aujourd’hui. Réduisez l’arrosage extérieur.";
        }
        else if (ville.temperature_2m >= 30) {
            info_ville.textContent = "Forte chaleur : arrosez vos plantes tôt le matin ou en soirée.";
        }
        else if (ville.temperature_2m <= 5) {
            info_ville.textContent = "Risque de froid : protégez les plantes sensibles.";
        }
        else if (ville.wind_speed_10m >= 40) {
            info_ville.textContent = "Vent fort : protégez les plantes fragiles.";
        }
        else {
            info_ville.textContent = "Conditions favorables : maintenez votre routine habituelle d’entretien.";
        }
                message_meteo.textContent = "Données météorologiques actualisées avec succès.";

    } catch (error) {
        console.error(error);
        Aucune_ville.hidden = false;
        ilya_ville.hidden = true;
        message_erreur.textContent =" Erreur de connexion";
         message_meteo.textContent = "Impossible de récupérer les données météo.";
    }

}



async function init() {
    const savedData = localStorage.getItem("data");

    if (savedData === null || savedData === "undefined") {

        allplants = await fetchplants();

        localStorage.setItem("data", JSON.stringify(allplants));

    } else {

        allplants = JSON.parse(savedData);

    }




    fetchmeteo(input_ville.value)

    //les options de Categories pour formulaire d'ajoute
    getCategories();
    afficherCategorie();

    //les options de expositions pour formulaire d'ajoute
    getexposition();
    afficherexposition();

    // les options de filter par categories pour formulaire de recherche
    filterCategories();
    AfficherfilterCategorie();

    // les statistiques (dasbord)
    Statistique();

    //buton pour afficher dialog ou formulaire  D'ajoute
    btn_ajouter.addEventListener("click", () => {
        reset_errors()
        dialog.showModal();

    })

    //button D'annuler l'ajoute
    Annuler_Ajouter.addEventListener("click", () => {

        Action_faire.textContent = "Ajouter une plante";
        nom_commun.removeAttribute("disabled")
        exposition_ajout.removeAttribute("disabled")
        url_input.removeAttribute("disabled")
        Valider = null
        Formailaire.reset();
        reset_errors()
        dialog.close();



    })

    // comme button annuler (X) pour fermer formulaire
    fermer_formulaire.addEventListener("click", () => {
        Action_faire.textContent = "Ajouter une plante";
        nom_commun.removeAttribute("disabled")
        exposition_ajout.removeAttribute("disabled")
        url_input.removeAttribute("disabled")
        Valider = null;
        Formailaire.reset();
        reset_errors()
        dialog.close();

    })

    // validation de input par regex 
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
        if (url_input.value.trim() !== "" &&
            !/^https?:\/\/\S+\.(jpg|jpeg|png|gif|webp|svg)(\?\S*)?$/i.test(url_input.value.trim())) {
            error_url.textContent = "Veuillez saisir une URL d’image valide."
            return
        }
        else {
            error_url.textContent = "";
        }
    })

    // button d'ajouter une plante a tableaux
    enregistrer_ajoute.addEventListener("click", (e) => {
        e.preventDefault();

        if (!validation_input()) {
            return;
        }
        if (Valider == null) {
            Action_faire.textContent = "Ajouter une plante";
            Ajouter_plant();
            console.log(allplants);

            dialog.close();
        }
        else if (Valider) {
            Modifier(Valider);
            Valider = null;
            Action_faire.textContent = "Ajouter une plante";
            dialog.close();
        }
        Statistique()
        afficherplants(allplants)

    })

    // recherche par nom et filtre par categories et tri
    recherche_nom.addEventListener("input", recherche_plante);
    filtre_categorie.addEventListener("change", recherche_plante);
    Tri.addEventListener("change", recherche_plante)

    // button de reset formulaire de recherche et filtre
    reset_formulaire_recherche.addEventListener("click", (e) => {
        e.preventDefault();
        Tri.selectedIndex = 0;
        filtre_categorie.selectedIndex = 0;
        recherche_nom.value = "";
        afficherplants(allplants);
        Formailaire_recherhce.reset();
    })

    //button l'orsque utilisateur saisir une ville pour afficher meteo
    button_recher_ville.addEventListener("click", (e) => {
        e.preventDefault();
        if (input_ville.value.trim() === "") {
            message_meteo.textContent = "Veuillez saisir le nom d’une ville."
             return
        }
       
        fetchmeteo(input_ville.value.trim());
    })
    afficherplants(allplants);



}
init();
