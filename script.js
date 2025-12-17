if (window.location.pathname.includes("index")){

    function NeRancigald(){
        alert("Kérem ne próbálja meg elmozgatni a Tanár urat, direkt van ott")
    }
    
    document.getElementById("Range").addEventListener('change', () =>{
        document.getElementById("RangeValue").innerHTML = "";
        document.getElementById("RangeValue").innerHTML += `Érték: ${document.getElementById("Range").value}`;
    })
    
    document.getElementById("Submit").addEventListener("click", () =>{
        if (document.getElementById("Range").value <= 8){
            alert("Rossz válasz")
        }
        if (document.getElementById("Range").value == 9){
            alert("Csak?")
        }
            if (document.getElementById("Range").value == 10){
            alert("Szerintem is")
        }
    })
}

//paligameplay
let i = 0;
if (window.location.pathname.includes("jatek")){
    document.getElementById("paligameplay").addEventListener("click", (event) =>{
        event = event || window.event;
        if (event.offsetX > 123 && event.offsetX < 280 && event.offsetY > 51 && event.offsetY < 305){
            document.getElementById("counter").innerHTML = `Simogatás számláló: ${i++}`;
            switch (i){
                case 10:
                    document.getElementById("happiness").innerHTML = "Tanár úr boldogsági szintje: Alakul";
                    break;
                case 20:
                    document.getElementById("happiness").innerHTML = "Tanár úr boldogsági szintje: Vidul";
                    break;
                case 30:
                    document.getElementById("happiness").innerHTML = "Tanár úr boldogsági szintje: Már jó kedve van";
                    break;
                case 40:
                    document.getElementById("happiness").innerHTML = "Tanár úr boldogsági szintje: Vidám";
                    break;
                case 50:
                    document.getElementById("happiness").innerHTML = "Tanár úr boldogsági szintje: Boldog Pali";
                    break;
            }
        }
    })

}


// 256 512

//122, 285