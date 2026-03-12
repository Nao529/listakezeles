import { kartyakMegjelenit } from "./kartyak.js";

export function rendezesEsemenyKezelok(lista) {
    let nevNoELEM = document.getElementById("nev_no");
    let nevCsokELEM = document.getElementById("nev_csokk");
    let korNoELEM = document.getElementById("kor_no");
    let korCsokELEM = document.getElementById("kor_csokk");

    nevNoELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            /* if (a.fajnev<b.fajnev) {
                return -1;
            } else {
                return 1
            } */
           return a.fajnev < b.fajnev ? -1 : +1;
        });
        kartyakMegjelenit(lista);
    });
    nevCsokELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            return a.fajnev > b.fajnev ? -1 : +1;
        });
        kartyakMegjelenit(lista);
    });
    korNoELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            return a.atlagEletkor - b.atlagEletkor;
        });
        kartyakMegjelenit(lista);
    });
    korCsokELEM.addEventListener("click", function (event) {
        lista.sort(function (a, b) {
            return b.atlagEletkor - a.atlagEletkor;
        });
        kartyakMegjelenit(lista);
    });}



export function szuresek(ALLATLISTA) {
    /* szűrés */
    const SZUROBUTTONOK = document.querySelectorAll(".szures button");
    
    console.log(SZUROBUTTONOK);
    SZUROBUTTONOK.forEach(function (buttonElem) {
        buttonElem.addEventListener("click", function (event) {
            console.log(event.target.innerText);
            let szuro = event.target.innerText;
            const result = ALLATLISTA.filter(function (a) {
                return a.tipus === szuro;
            })
            console.log(result)
        })
    })
}
