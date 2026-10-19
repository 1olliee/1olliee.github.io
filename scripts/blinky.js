function setblinky() {
    let blinky = document.getElementById("randomblinky")

    let number = Math.round(Math.random() * 24);

    let path = `blinkies/b${number}.gif`;

    if(blinky.hasAttribute("src")) {
        blinky.setAttribute("src", path)
        console.log(`attribute src of blinky set to ${path}`)

        setInterval(function(){
            number = Math.round(Math.random() * 24);
            path = `blinkies/b${number}.gif`;

            blinky.setAttribute("src", path)
            console.log(`attribute src of blinky set to ${path}`)
        }, 1000);
        
        
    } else {
        alert(`attribute src of blinky doesn't exist.\npath is ${path}`)
    }
}