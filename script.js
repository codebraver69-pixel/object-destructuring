const prof={
    name:"Ghadi",
    age: 17,
    city: "Beirut"
}

const {name, age, city} = prof;

document.getElementById("name").innerHTML ="name: "+name;
document.getElementById("age").innerHTML="age: "+age;
document.getElementById("city").innerHTML="city: "+city;
