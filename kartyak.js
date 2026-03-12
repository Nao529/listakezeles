import { megjelenit } from "./kartya.js";

export function kartyakMegjelenit(ALLATLISTA) {
    /* for (let index = 0; index < ALLATLISTA.length; index++) {
    megjelenit(ALLATLISTA[index]);
} */
    const ARTICLEELEM = document.querySelector("article");
    const atlagEletkorELEM = document.querySelector(".atlageletkor")

    let kor = ALLATLISTA.reduce(function (ossz, akt) {
        return ossz + akt.atlagEletkor;
    },0);

    atlagEletkorELEM.innerHTML = `<p> Az állatok átlagos várható élettartama: ${kor / ALLATLISTA.length}</p>`
    ARTICLEELEM.innerHTML = "";
    ALLATLISTA.forEach(function (allat, index) {
        megjelenit(allat, ARTICLEELEM);
    })
}

