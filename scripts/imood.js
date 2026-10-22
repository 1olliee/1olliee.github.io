async function getImood() {
  const urlPersonal = new URL("https://imood-api-proxy.weridos-workers.workers.dev/");

  const responsePersonal = await fetch(urlPersonal);
  if (!responsePersonal.ok) throw new Error(`HTTP ${responsePersonal.status}`);

  const xmlPersonal = new DOMParser().parseFromString(
    await responsePersonal.text(),
    "application/xml"
  );

  if (xmlPersonal.querySelector("parsererror")) {
    throw new Error("couldn't parse XML");
  }

  let mood = xmlPersonal.getElementsByTagName("mood")[0].getElementsByTagName("base")[0];
  let personal = xmlPersonal.getElementsByTagName("personal")[0];
  let face = xmlPersonal.getElementsByTagName("face")[0];
  let time = xmlPersonal.getElementsByTagName("date")[0];

  let moodText = document.getElementById("mood");
  let moodFace = document.getElementById("moodface");
  let status = document.getElementById("status");

  let seeMore = document.createElement("a");
  seeMore.textContent = "see more in my microblog";
  seeMore.setAttribute("href", "microblog.html");
  seeMore.setAttribute("style", "text-align: left; font-size: small; margin: 0;");

  moodText.textContent = `i felt ${mood.textContent} `;
  status.textContent = personal.textContent;
  moodFace.setAttribute("src", face.textContent);
  moodText.append(moodFace);
  moodText.append(` at ${time.textContent}`);
  status.append(document.createElement("br"));
  status.append(seeMore);

  console.log(`mood: ${mood.textContent}\ntext: ${personal.textContent}\nface: ${face.textContent}`);
}
