async function getMicros() {
    const urlPersonal = new URL("https://micro-blog-api-proxy.weridos-workers.workers.dev/");

    const responsePersonal = await fetch(urlPersonal);
    if (!responsePersonal.ok) throw new Error(`HTTP ${responsePersonal.status}`);

    const xmlPersonal = new DOMParser().parseFromString(
        await responsePersonal.text(),
        "application/xml"
    );

    if (xmlPersonal.querySelector("parsererror")) {
        throw new Error("couldn't parse XML");
    }

    let micros = xmlPersonal.getElementsByTagName("micro");

    let container = document.getElementById("microblog");

    Array.from(micros).forEach(element => {
        let newmicro = document.createElement("div");
        newmicro.setAttribute("class", "paragraphcontainer");
        container.appendChild(newmicro);

        let newtitle = document.createElement("p");
        newtitle.setAttribute("class", "moodtitle");
        newtitle.textContent = `i felt ${element.getElementsByTagName("mood")[0].textContent} at ${element.getElementsByTagName("time")[0].textContent}`;
        newmicro.appendChild(newtitle);

        let newbody = document.createElement("p");
        newbody.setAttribute("class", "paragraph");
        newbody.textContent = element.getElementsByTagName("body")[0].textContent;
        newmicro.appendChild(newbody);
    });
}