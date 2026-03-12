
export function megjelenit(allat={fajnev,kep,tipus,atlagEletkor,erdekesseg}, ARTICLEELEM) {
    
    let kod = `
            <div class="col-lg-4">
                <div class="card">
                    <img class="card-img-top" src="${allat.kep}" alt="Card image"/>
                    <div class="card-body">
                        <h4 class="card-title">${allat.fajnev}</h4>
                        <p class="card-text">${allat.tipus}</p>
                        <p class="card-text">${allat.atlagEletkor}</p>
                        <p class="card-text">${allat.erdekesseg}</p>
                    </div>
                </div>
            </div>
        `;
        ARTICLEELEM.innerHTML += kod;
}