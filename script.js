console.log("Script started");


function start(){
    console.log("click");

    //1. Creates heading.
    let heading = document.createElement("h1");

    //2. Sets text and styles.
    heading.innerText = "Attendance";
    heading.style.color = "black";

    //3. Add heading to page.
    document.body.appendChild(heading);
    
    let userName = prompt("What is your name? ");
    console.log(userName);
}

function addName(newName){
    console.log(userName);


    let text = document.createElement("h2");

    text.innerText = "";
    text.style.color = "blue";

    document.body.appendChild(text);

}