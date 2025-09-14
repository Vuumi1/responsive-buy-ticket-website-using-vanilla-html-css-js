DOMOBJ = {
    form: document.querySelector("form"),
    formSubmit: document.querySelector(`form input[type = "submit"]`),
    fileInput: document.querySelector(`form input[type = "file"]`),
    githubInput: document.querySelector(`form input[name = "Gname"]`),
    userNameInput: document.querySelector(`form input[name = "name"]`),
    mailInput: document.querySelector(`form input[name = "mail"]`),

    // ticket
    ticket: document.querySelector(".ticket"),
    ticketUserName: document.querySelector(".ticket .ticket-content .ticket-profile .profile-name .username"),
    githubName: document.querySelector(".ticket .ticket-content .ticket-profile .profile-name .github-name"),
    ticketCode: document.querySelector(".ticket .ticket-code"),

    // user display
    userDisplay: document.querySelector("h2.header-title span"),
    mailDisplay: document.querySelector("span.header-note span"),
}





DOMOBJ.fileInput.onchange = function(eventObj) {
    console.log(document.querySelector("form label span"))
    document.querySelector("form label span").innerText = DOMOBJ.fileInput.files[0].name;
}





DOMOBJ.form.onsubmit = function (eventObj) {
    if ((DOMOBJ.fileInput.files[0].size / 1024) > 500) {
        eventObj.preventDefault();
        document.querySelector("form .file-note").classList.toggle("too-big")
    } else {
        eventObj.preventDefault();
        DOMOBJ.form.parentElement.style.display = "none";
        DOMOBJ.ticket.classList.add("show-ticket")
        DOMOBJ.ticketUserName.innerText = DOMOBJ.userNameInput.value;
        DOMOBJ.userDisplay.innerText = DOMOBJ.userNameInput.value;
        DOMOBJ.mailDisplay.innerText = DOMOBJ.mailInput.value;
        DOMOBJ.githubName.innerText = "@" + DOMOBJ.githubInput.value;
        DOMOBJ.ticketCode.innerText = `#0${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}${Math.floor(Math.random() * 10)}`
    }


}

console.log(DOMOBJ.form)
console.log(DOMOBJ.fileInput)
console.log(/^@[a-zA-Z0-9-]+$/.test("@Vuumi1"))