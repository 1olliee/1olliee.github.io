async function getMacro() {
    console.log(`${location.href.substring(0, location.href.lastIndexOf("/"))}/blogs.xml`);
    
    const urlPersonal = new URL(`${location.href.substring(0, location.href.lastIndexOf("/"))}/blogs.xml`);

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

    let container = document.getElementById("reader");

    let id = new URL(location.href).searchParams.get("id");

    console.log(id);

    let blog;
    Array.from(macros).forEach(element => {
        if(element.getElementsByTagName("id")[0].textContent === id) {
            blog = element;
            return;
        }
    });

    let chapters;

    try{
        chapters = blog.getElementsByTagName("chapter");
    } catch {
        let header = document.createElement("div");
        header.setAttribute("class", "paragraphcontainer");
        container.appendChild(header);

        let title = document.createElement("p");
        title.setAttribute("style", "font-size: xx-large; text-align: center;")
        title.textContent = "there's no blog with that id..."
        header.appendChild(title);

        return;
    }

    chapters = blog.getElementsByTagName("chapter");

    let header = document.createElement("div");
    header.setAttribute("class", "paragraphcontainer");
    container.appendChild(header);

    let title = document.createElement("p");
    title.setAttribute("style", "font-size: xx-large; text-align: center;")
    title.textContent = blog.getElementsByTagName("title")[0].textContent;
    header.appendChild(title);

    let date = document.createElement("p");
    date.setAttribute("style", "font-size: medium; text-align: center;")
    date.textContent = blog.getElementsByTagName("date")[0].textContent;
    header.appendChild(date);

    Array.from(chapters).forEach(element => {
        let subheader = document.createElement("div");
        subheader.setAttribute("class", "paragraphcontainer");
        subheader.setAttribute("style", "margin-top: 30px;");
        container.appendChild(subheader);

        let title = document.createElement("p");
        title.setAttribute("style", "font-size: x-large; text-align: center;")
        title.textContent = element.getElementsByTagName("subtitle")[0].textContent;
        subheader.appendChild(title);

        let body = document.createElement("div");
        body.setAttribute("class", "paragraphcontainer");
        container.appendChild(body);

        let bodytext = document.createElement("p");
        bodytext.setAttribute("class", "paragraph");
        bodytext.textContent = element.getElementsByTagName("content")[0].textContent;
        body.appendChild(bodytext);
    });
}