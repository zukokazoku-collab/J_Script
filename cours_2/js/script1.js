document.write("Bonjour tout le monde...<br>")

let nombre1 = 10
const PI = 3.14
let nom = "Seb"
let b = "<br/>"

console.log(nombre1)
console.log(PI)

document.write(nombre1)
document.write("<br/>"+ "PI")
document.write("<br/>"+ "nom")

//Tableau
const capital = ["Conakry", "Nouakchot", "Paris"]
const valeur = [1, 2, 3, 4, 5]

document.write("<br/>" + capital[0])
document.write("<br/>" + capital[1])
document.write("<br/>" + capital[2])


//Les objets
const personne = {
    nom : 'Guilavogui',
    prenom : 'Sébastien',
    age : 18
}

document.write("<br/>" + personne.nom)
document.write("<br/>" + personne.prenom)
document.write("<br/>" + personne.age + "</br>")

//Les conditions
if(personne.prenom == "Sébastien"){
    document.write("<br/>"+ "Yes it\'s "+personne.nom + " " +personne.prenom)
}

else if(personne.nom == "Guilavogui"){
    document.write("<br/>" + "it\s still me Seb")
}
else{
    document.write("<br/>"+ "Sike, it's the wrong name")
}

//Les boucles
for(let i = 0; i<10; i++){
    document.write(b + i)
} 

alert("Welcome to my 'handbuilt' page using javascript")