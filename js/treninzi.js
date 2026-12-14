const lista = document.querySelector("#lista-treninga");
const brojac = document.querySelector("#brojac");

function prikaziTreninge(niz) {

    lista.innerHTML = "";

    niz.forEach((t) => {

        lista.innerHTML += `
            <article class="kartica">

                <span class="oznaka">${t.kategorija}</span>

                <h3>${t.naziv}</h3>

                <ul class="detalji">
                    <li>${t.dan}</li>
                    <li>${t.trener}</li>
                    <li>${t.trajanje}</li>
                </ul>

                <div class="kartica-dno">
                    <span class="cena">${t.cena}</span>
                    <span class="mesta">${t.mesta}</span>
                </div>

                <a href="rezervacija.html" class="dugme">
                    Rezerviši
                </a>

            </article>
        `;

    });

    brojac.textContent = `Prikazano ${niz.length} od ${treninzi.length} treninga`;

}

prikaziTreninge(treninzi);