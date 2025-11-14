let p = document.createElement("p");
p.innerText = "Hej från Javascript!"
document.body.append(p);

let h1 = document.querySelector("h1");
h1.innerText = "Rubrik från Javascript"

let changeBgBtn = document.querySelector("#changeBg");
changeBgBtn.addEventListener("click", () => {

    if(document.body.style.background === "peachpuff"){
        document.body.style.background = "#fff";
    } else {
        document.body.style.background = "peachpuff";
    }
})

let changeTextColorBtn = document.createElement("button");
changeTextColorBtn.innerText = "Change text color"
document.body.prepend(changeTextColorBtn);

changeTextColorBtn.addEventListener("click", () => {
    let allParagraphs = document.querySelectorAll("p");
    allParagraphs.forEach(p => p.style.color = "darkgreen")
})

//Uppgift 2

let numbers = [2,5,10,15,20,25,30,50,60,92];

let ul = document.createElement("ul");
numbers.forEach((num,i) => {
    let li = document.createElement("li");
    li.innerText = num;

    if((i+1) % 5 === 0) {
        li.style.color = "purple";
    } else if(num % 2 === 0){
        li.style.color = "red";
    } else {
        li.style.color = "blue";
    }


    ul.append(li);
})


document.body.append(ul);

//Uppgift 3

let profiles = [{
    name: "Dana",
    age: 33,
    amountOfPets: 2,
    email: "dana@test.se",
    favoriteAuthor: "Astrid Lindgren",
    lovesWinter: true
},{
    name: "Harry",
    age: 25,
    amountOfPets: 7,
    email: "harry@test.se",
    favoriteAuthor: "Dan Brown",
    lovesWinter: false
},{
    name: "Ingrid",
    age: 73,
    amountOfPets:13,
    email: "Ingrid@test.se",
    favoriteAuthor: "J.K Rowling",
    lovesWinter: true
}
]

let getProfilesBtn = document.querySelector("#getProfiles")
let profileList = document.querySelector("#profile-cards")

getProfilesBtn.addEventListener("click", () => {
    profiles.forEach(profile => {
        
        let profileDiv = document.createElement("div");
        // if(profile.lovesWinter){
        //     profileDiv.classList.add("winter");
        // } else {
        //     profileDiv.classList.add("summer");
        // }

        profile.lovesWinter ? profileDiv.classList.add("winter") : profileDiv.classList.add("summer")


        profileDiv.style.border = "2px solid black";
        profileDiv.innerHTML = `
        <p><strong>Namn:</strong> ${profile.name}</p>
        <p><strong>Ålder:</strong> ${profile.age}</p>
        <p><strong>Antal husdjur:</strong> ${profile.amountOfPets}</p>
        <p><strong>Email:</strong> ${profile.email}</p>
        <p><strong>Favoritförfattare:</strong> ${profile.favoriteAuthor}</p>
        <strong>${profile.lovesWinter ? "Tycker om vinter!" : "Föredrar sommar!" } </strong>
        `
        //Ternary Conditional Operator - WTF
        profileList.append(profileDiv);
    })
})