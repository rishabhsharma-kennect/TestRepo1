function sayHello(name){
    console.log("Hello "+name);
}

function getDetails(){
        console.log(`Name: ${this.name}, Race: ${this.race}, Planet: ${this.planet}, Rank: ${this.rank}, Comic: ${this.comic}`);
}

const obj ={
    name : "Thragg",
    race : "Viltrumite",
    planet : "Viltrum",
    rank : "General",
    comic : "Invincible",
    getDetails : getDetails
}

module.exports = obj;
