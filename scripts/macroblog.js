async function getMacroPreviews() {
    console.log(`${location.href.substring(0, location.href.lastIndexOf("/"))}/macroblog/blogs.xml`);
    
    const urlPersonal = new URL(`${location.href.substring(0, location.href.lastIndexOf("/"))}/macroblog/blogs.xml`);

    const responsePersonal = await fetch(urlPersonal);
    if (!responsePersonal.ok) throw new Error(`HTTP ${responsePersonal.status}`);

    const xmlPersonal = new DOMParser().parseFromString(
        await responsePersonal.text(),
        "application/xml"
    );

    if (xmlPersonal.querySelector("parsererror")) {
        throw new Error("couldn't parse XML");
    }

    let macros = xmlPersonal.getElementsByTagName("entry");

    let container = document.getElementById("macroblog");

    Array.from(macros).forEach(element => {
        let newmacro = document.createElement("div");
        newmacro.setAttribute("class", "paragraphcontainer");
        container.appendChild(newmacro);

        let newtitle = document.createElement("p");
        let titlelink = document.createElement("a");
        titlelink.setAttribute("href", `${location.href.substring(0, location.href.lastIndexOf("/"))}/macroblog/reader.html?id=${element.getElementsByTagName("id")[0].textContent}`);
        titlelink.setAttribute("class", "macrotitle");
        titlelink.textContent = element.getElementsByTagName("title")[0].textContent;
        newtitle.appendChild(titlelink);
        newtitle.append(` - written on ${element.getElementsByTagName("date")[0].textContent}`);
        newmacro.appendChild(newtitle);

        let newbody = document.createElement("p");
        newbody.setAttribute("class", "paragraph");
        newbody.textContent = element.getElementsByTagName("summary")[0].textContent;
        newmacro.appendChild(newbody);
    });
}