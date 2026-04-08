let taches = [];
let tacheEnCours = null;
let tachesSauvegardees = localStorage.getItem("taches")
if(tachesSauvegardees) {
    taches = JSON.parse(tachesSauvegardees)
} else {
      taches =[
    {
        nom:"Faire les courses",
        processus:"Aller au supermarché, acheter les produits nécessaires, revenir à la maison",
        duree:"1 heure",
        statut:"En cours",
        priorite:"Haute",
        conclusion:"Non conclue"

    },
    {
        nom:"Faire le ménage",
        processus:"Nettoyer les sols, dépoussiérer les meubles, faire la lessive",
        duree:"2 heures",
        statut:"Non commencé",
        priorite:"Moyenne",
        conclusion:"Non conclue",
    },
    {
        nom:"Préparer le dîner",
        processus:"Couper les légumes, cuire le plat, servir le repas",
        duree:"1 heure",
        statut:"Non commencé",
        priorite:"Basse",
        conclusion:"Non conclue"

    }
]};

let inputTache = document.getElementById("inputTaches");
let btnAjouter = document.getElementById("btnAjouter");
let listeTaches = document.getElementById("listeTaches");

let modal = document.getElementById("modal")
let modalNom = document.getElementById("modalNom")
let modalProcessus = document.getElementById("modalProcessus")
let modalDuree = document.getElementById("modalDuree")
let modalPriorite = document.getElementById("modalPriorite")
let modalStatut = document.getElementById("modalStatut")
let modalConclusion = document.getElementById("modalConclusion")
let modalFermer = document.getElementById("modalFermer")
let modalSauvegarder = document.getElementById("modalSauvegarder")


function ajouterTache(){
    let nomTache = inputTache.value
    console.log(nomTache.trim());
    if(nomTache.trim() === ""){
        alert("Veuillez entrer une tâche valide.");
        return;

    }
    let tache = {
        nom: nomTache,
        processus: "Processus à définir",
        duree: "Durée à définir",
        statut: "Non commencé",
        priorite: "Moyenne",
        conclusion: "Non conclue"
    }
    taches.push(tache);
    sauvegarderTaches();
    let li = document.createElement("li")
    let btnSupprimer = document.createElement("button");
    btnSupprimer.textContent = "Supprimer";
    li.textContent = tache.nom
    li.addEventListener("click", function(){
        modalNom.textContent = tache.nom;
        modalProcessus.value = "Processus : " + tache.processus;
        modalDuree.value = "Durée : " + tache.duree;
        modalPriorite.value = "Priorité : " + tache.priorite;
        modalStatut.value = "Statut : " + tache.statut;
        modalConclusion.value = "Conclusion : " + tache.conclusion;
        modal.style.display = "block";
        tacheEnCours = tache;
        
    });
        
        
    li.appendChild(btnSupprimer);
    listeTaches.appendChild(li)
    inputTache.value = "";

btnSupprimer.addEventListener("click",function(){
li.remove();
let index = taches.indexOf(tache);
taches.splice(index,1);
sauvegarderTaches();

})
let btnTerminer = document.createElement("button");
btnTerminer.textContent = "Terminer";
li.appendChild(btnTerminer);


btnTerminer.addEventListener("click", function(){
    tache.statut = "Terminé";
    li.classList.add("terminee");
    btnTerminer.disabled = true;
});

}
modalFermer.addEventListener("click", function(){
            modal.style.display = "none";
           
        })

btnAjouter.addEventListener("click", ajouterTache);

function afficherTaches(){
    listeTaches.innerHTML ="";
    for(let i=0 ; i<taches.length;i++) {
        let li = document.createElement("li");
        li.textContent= taches[i].nom;
        // ajoute le clic ici
        let tache = taches[i]
        li.addEventListener("click", function() {
            modalNom.textContent = tache.nom
            modalProcessus.value = "Processus : " + tache.processus
            modalDuree.value = "Durée : " + tache.duree
            modalPriorite.value = "Priorité : " + tache.priorite
            modalStatut.value = "Statut : " + tache.statut
            modalConclusion.value = "Conclusion : " + tache.conclusion
            modal.style.display = "block"
            tacheEnCours = tache
        });
        listeTaches.appendChild(li)
    }
}

afficherTaches();

function sauvegarderTaches(){
    localStorage.setItem("taches", JSON.stringify(taches));
}
modalSauvegarder.addEventListener("click", function() {
    if(tacheEnCours) {
        tacheEnCours.processus = modalProcessus.value
        tacheEnCours.duree = modalDuree.value
        tacheEnCours.priorite = modalPriorite.value
        tacheEnCours.statut = modalStatut.value
        tacheEnCours.conclusion = modalConclusion.value
        sauvegarderTaches()
        modal.style.display = "none"
        afficherTaches()
    }
})