async function getImood() {
  const urlPersonal = new URL("https://xml.imood.org/query.cgi");
  urlPersonal.searchParams.set("email", "werido.contact@gmail.com");

  const responsePersonal = await fetch(urlPersonal);
  if (!responsePersonal.ok) throw new Error(`HTTP ${responsePersonal.status}`);

  const xmlPersonal = new DOMParser().parseFromString(
    await responsePersonal.text(),
    "application/xml"
  );

  if (xmlPersonal.querySelector("parsererror")) {
    throw new Error("couldn't parse XML");
  }

  const urlFace = new URL("https://xml.imood.org/faces.cgi");

  const responseFace = await fetch(urlFace);
  if (!responseFace.ok) throw new Error(`HTTP ${responseFace.status}`);

  const xmlFace = new DOMParser().parseFromString(
    await responseFace.text(),
    "application/xml"
  );

  if (xmlFace.querySelector("parsererror")) {
    throw new Error("couldn't parse XML");
  }

  let mood = xmlPersonal.getElementsByTagName("mood")[0].getElementsByTagName("base")[0];
  let personal = xmlPersonal.getElementsByTagName("personal")[0];
  let face = xmlPersonal.getElementsByTagName("face")[0];

  let allFaces = xmlFace.getElementsByTagName("face");
  let faceURL = null;

  Array.from(allFaces).forEach(element => {
    let id = element.getElementsByTagName("id")[0];

    if(id.textContent == face.textContent) {
        faceURL = element.getElementsByTagName("link")[0].textContent;
    }
  });

  let moodText = document.getElementById("mood");
  let moodFace = document.getElementById("moodface");
  let status = document.getElementById("status");

  moodText.textContent = `ollie feels ${mood.textContent}`;
  status.textContent = personal.textContent;
  moodFace.setAttribute("src", faceURL);

  console.log(`mood: ${mood.textContent}\ntext: ${personal.textContent}\nface: ${face.textContent}\n face url: ${faceURL}`);
}
