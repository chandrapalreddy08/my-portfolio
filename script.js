
// ====  Tab links =====
var tablinks = document.getElementsByClassName("tab-links");
// ==== Tab Contents ==== 
var tabcontents = document.getElementsByClassName("tab-contents");;

function opentab(tabname) {
    for(tablink of tablinks) {
        tablink.classList.remove("active-link")
    }

    for(tabcontent of tabcontents) {
        tabcontent.classList.remove("active-tab")
    }

    event.currentTarget.classList.add("active-link")
    document.getElementById(tabname).classList.add("active-tab")
}


// menu ================

var sidemenu = document.getElementById("sidemenu");

function openmenu() {
    sidemenu.style.right = "0"
}

function closemenu() {
    sidemenu.style.right = "-200px"
}

// submit button

var submit = document.getElementsByClassName(".btn2");
console.log("the submit button",submit);

function submitBut() {
    console.log("the submit button is clicked");
    var msg = document.getElementById("msg");
     msg.innerHTML = "The message sent SucessFully"
    var contactForm = document.getElementById("contactForm");
    console.log("the contact form is clicked",contactForm);
    contactForm.reset()
    

    setTimeout(function () {
         msg.innerHTML = ""
    },5000)
   
   
    
}
