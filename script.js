let msacc = document.getElementsByClassName("msacc")[0];
let msaccount = document.getElementsByClassName("microsofacc")[0];
let windowsicon = document.getElementsByClassName("windowicon")[0];
let startmenu = document.getElementsByClassName("startmenu")[0];
let searchbutton = document.getElementsByClassName("searchbuttonbox")[0];
let Searchbar = document.getElementsByClassName("searchbarstartmenu")[0];
let Searchmenu =document.getElementsByClassName("Searchmenu")[0];
let csearchbutton= document.getElementsByClassName("csearchbutton")[0];
msacc.addEventListener("click", () => {
    if (msaccount.style.opacity === "1") {
        msaccount.style.opacity = "0";
    } else {
        msaccount.style.opacity = "1";
    }
});
windowsicon.addEventListener("click", () => {
    if (startmenu.style.bottom === "-1000px") {
        startmenu.style.bottom = "65px",
        csearchbutton.style.opacity="0",
        Searchmenu.style.bottom="-1000px";
    } else {
        startmenu.style.bottom = "-1000px";
    }
});
searchbutton.addEventListener("click", () => {
    if (Searchmenu.style.bottom === "-1000px") {
        Searchmenu.style.bottom = "65px",
        csearchbutton.style.opacity="1",
        startmenu.style.bottom ="-1000px";
    } else if (Searchmenu.style.bottom === "65px"){
        Searchmenu.style.bottom = "-1000px",
        csearchbutton.style.opacity="0";
    }
    else{
        Searchmenu.style.bottom = "-1000px",
        csearchbutton.style.opacity="0";
    }
    
});
Searchbar.addEventListener("click", () => {
    if (Searchmenu.style.bottom === "-1000px") {
        Searchmenu.style.bottom = "65px",
        startmenu.style.bottom ="-1000px";
    } else {
        Searchmenu.style.bottom = "-1000px";
    }
});

// searchbutton.addEventListener("click", () => {
// if (startmenu.style.bottom=== "65px"){
//     startmenu.style.bottom ="-830px"
// }
// });

// windowsicon.addEventListener("click", () => {
//     if (Searchmenu.style.bottom=== "65px"){
//            Searchmenu.style.bottom ="-830px"
//        }
       
//        });
// Searchbar.addEventListener("click", () => {
//     if (startmenu.style.bottom=== "65px"){
//         startmenu.style.bottom ="-830px"
//     }
    
//     });


        