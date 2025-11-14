let btn = document.querySelector("button");

let nameInput = document.querySelector("input#name");

btn.addEventListener("click", () => {
    let h2 = document.createElement("h2");
    h2.innerText = "Hej " + nameInput.value;
    
    nameInput.value = "";
    
 
    document.body.append(h2);
})