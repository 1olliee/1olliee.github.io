async function getLastFM() {
  const urlPersonal = new URL("https://last-api-proxy.weridos-workers.workers.dev/");

  const responsePersonal = await fetch(urlPersonal);
  if (!responsePersonal.ok) throw new Error(`HTTP ${responsePersonal.status}`);

  const xmlPersonal = new DOMParser().parseFromString(
    await responsePersonal.text(),
    "application/xml"
  );

  if (xmlPersonal.querySelector("parsererror")) {
    throw new Error("couldn't parse XML");
  }

  let songName = xmlPersonal.getElementsByTagName("name")[0].textContent;
  let songArtist = xmlPersonal.getElementsByTagName("artist")[0].textContent;
  let songAlbum = xmlPersonal.getElementsByTagName("album")[0].textContent;

  let songLink = xmlPersonal.getElementsByTagName("link")[0].textContent;
  let songArt = xmlPersonal.getElementsByTagName("image")[0].textContent;

  let details = document.getElementById("songdetails");
  let link = document.getElementById("songlink");
  let image = document.getElementById("songart");

  let detailString1 = `${songName} by ${songArtist}`;
  let lineBreakDetails = document.createElement("br");
  let detailString2 = `from ${songAlbum}`

  details.textContent = detailString1;
  details.append(lineBreakDetails);
  details.append(detailString2);

  link.setAttribute("href", songLink);
  image.setAttribute("src", songArt);
}
