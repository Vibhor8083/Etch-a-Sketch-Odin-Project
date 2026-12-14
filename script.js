
let a = Number(prompt("Enter the grid size:"));
if (!Number.isInteger(a) || a <= 0 || a > 100) {
    alert("Please enter a grid size between 1 and 100!");
} else {
    const div = document.createElement("div");

    div.style.display = "flex";
    div.style.flexDirection = "column";
    div.style.alignItems = "center";
    div.style.height = "1000px";
    div.style.justifyContent = "space-between";
    let g = "5px"
    if( a >= 30){
        g = "2px"
    }
    if( a > 50) g = "1px"
    div.style.gap = g;
    for (let i = 0; i < a; i++) {

        const box = document.createElement("div");

        box.style.display = "flex";
        box.style.alignItems = "center";
        box.style.justifyContent = "space-between"
        box.style.gap = g;
        box.style.flex = "1";
        box.style.width = "100%"
        box.style.height = "100%"
        for (let j = 0; j < a; j++) {
            const innerbox = document.createElement("div");
            innerbox.style.height = "100%";
            innerbox.style.border = "1px solid black";
            innerbox.style.flex = "1";
            innerbox.style.opacity = "0";
            let r = Math.floor(Math.random() * 256), g = Math.floor(Math.random() * 256), b = Math.floor(Math.random() * 256);
            innerbox.style.backgroundColor = `rgb(${r}, ${g}, ${b})`
            innerbox.addEventListener("click", () =>{
                let a = Number(innerbox.style.opacity)
                let newa = Math.min(1, a + 0.1)
                innerbox.style.opacity = String(newa)
            })
            box.appendChild(innerbox);
        }

        div.appendChild(box);
    }

    document.body.appendChild(div);
}



