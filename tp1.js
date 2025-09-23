// Partie 1:
// Exercice 1
var a = 10;
let b = 5;
const c = 9;
console.log("Avant le bloc")
console.log(a);
console.log(b);
console.log(c);

{
    var a = 200;
    let b = 44;
    const c = 16;
    console.log("A l'intérieur du bloc");
    console.log(a);
    console.log(b);
    console.log(c);
}

console.log("Après le bloc:");
console.log(a);
console.log(b); 
console.log(c);
/* c = 60 la réaffecter provoque une erreur car  les variables déclarées avec const sont constantes
on ne peut pas leur assigner une nouvelle valeur */

// Exercice 2

// Fonction classique
function somme_1(a,b)
{
    return a + b;
}
console.log(somme_1(3,2));

// Fonction fléchées
const somme_2 = (x,y) => x + y;
console.log(somme_2(3,2));

// Exercice 3:
const user = { name:"Noor",age:10,city:"Tunis"};
console.log("name: " + user.name);
console.log("Age: "+user.age);

// Exercice 4:
// 1
const T1 = [1,2,3];
const T2 = [4,5,6];
const T = [...T1,...T2];
console.log(T);

// 2 
const voiture = {marque: "Toyota", annee: 2020, couleur: "bleue"};
const nouvelleVoiture = { ...voiture, couleur: "rouge" };



// Partie 2 :
// Exercice 5
var livre = {titre: "Le Petit Prince",auteur: "Antoine de Saint-Exupéry", année: 1943};
livre.getInfo = function(){ 
    return `${this.titre} est écrite par ${this.auteur} en ${this.année}`;
}
console.log(livre.getInfo());

// Exercice 6
class Etudiant
{
    constructor(nom,note)
    {
        this.nom = nom;
        this.note = note;
    }
    getMention()
    {
        if (this.note >= 16) {
            return "Très bien";
        } else if (this.note >= 14) {
            return "Bien";
        } else if (this.note >= 10) {
            return "Passable";
        } else {
            return "Échec";
        }
    }
}

const Etudiant_1 = new Etudiant("Alice", 18);
const Etudiant_2 = new Etudiant("Jessica", 20);
const Etudiant_3 = new Etudiant("Jassmin", 9);
console.log(`${Etudiant_1.nom} : ${Etudiant_1.getMention()}`);
console.log(`${Etudiant_2.nom} : ${Etudiant_2.getMention()}`);
console.log(`${Etudiant_3.nom} : ${Etudiant_3.getMention()}`);

// Exercice 7:
const notes = [12, 5, 17, 9, 20];
const moyenne = notes.reduce(function(a, b) { return a + b} , 0) / notes.length;
console.log("la moyenne de tableau: " + moyenne);

const notes_trier = notes.sort(function(a, b){return b - a});
console.log(notes_trier);

const notes_filtred = notes.filter(function(note){return note >= 10});
console.log(notes_filtred);