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

