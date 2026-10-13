let title = document.getElementById("pagetitle");
let text = title.textContent //use Braille blanks (U+2800), not spaces. (⠀)

var intervalTitle = setInterval(function() {

    text = text.substring(1, text.length) + text[0];
    title.textContent = text;

}, 250);
