import { ALLATLISTA } from "./adat.js";
import { kartyakMegjelenit } from "./kartyak.js";
import { rendezesEsemenyKezelok, szuresek } from "./fuggvenyek.js";

kartyakMegjelenit(ALLATLISTA);

/* ezekre a gombokra rakj egy eseménykezelőt, ami kattintásra kiírja a gomb id-ját */
rendezesEsemenyKezelok(ALLATLISTA);

/* véletlen sorrend */
/* ALLATLISTA.sort(function (a,b) {
    return Math.random()-0.5;
})
 */

szuresek(ALLATLISTA);