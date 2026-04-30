//Les fonctions

function direBonjour(){
    document.write("Bonjour utilisateur"+"<br/>")
}

direBonjour()

function somme(a,b){
    document.write(a + b + "<br/>")
}
somme(10, 20)

function puissance(a, n){
    return a**n
}

document.write(puissance(5, 2) + "<br/>")