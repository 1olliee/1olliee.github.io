async function getSocials() {
    const urlPersonal = new URL(`${location.href.substring(0, location.href.lastIndexOf("/"))}/socials/content.xml`);

    const responsePersonal = await fetch(urlPersonal);
    if (!responsePersonal.ok) throw new Error(`HTTP ${responsePersonal.status}`);

    const xmlPersonal = new DOMParser().parseFromString(
        await responsePersonal.text(),
        "application/xml"
    );

    if (xmlPersonal.querySelector("parsererror")) {
        throw new Error("couldn't parse XML");
    }

    let morelinks = xmlPersonal.getElementsByTagName("social");

    let container = document.getElementById("socials");

    Array.from(morelinks).forEach(element => {
        let newlink = document.createElement("div");
        newlink.setAttribute("class", "paragraphcontainer");
        newlink.setAttribute("style", "padding-top: 10px;");
        container.appendChild(newlink);

        let newtitle = document.createElement("a");
        newtitle.setAttribute("class", "socialtitle");
        newtitle.setAttribute("href", element.getElementsByTagName("link")[0].textContent);
        newtitle.textContent = element.getElementsByTagName("title")[0].textContent;
        newlink.appendChild(newtitle);

        let newbody = document.createElement("p");
        newbody.setAttribute("class", "paragraph");
        newbody.textContent = element.getElementsByTagName("body")[0].textContent;
        newlink.appendChild(newbody);
    });
}