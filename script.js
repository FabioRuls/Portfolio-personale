const activities = [
    // --- TERZA SUPERIORE ---
    {
        year: 'terza',
        title: 'UST - Introduzione al PCTO (2 ORE)',
        shortDesc: 'Introduzione alle attività PCTO tramite Meet.',
        fullDesc: `È un’attività formativa introduttiva svolta online, focalizzata sulla presentazione dei percorsi PCTO per l'anno scolastico.

Durante l’incontro sono state presentate le opportunità di formazione e i progetti BusConnect e MontaSmonta.

Sono state sviluppate competenze come:
✔ Comprensione degli obiettivi del percorso PCTO
✔ Analisi delle diverse opportunità lavorative

Sono stati affrontati temi fondamentali come:
✔ Funzionamento del PCTO
✔ Presentazione dei progetti pratici di laboratorio`,
        img: 'UST.webp', 
        extraImg1: '',
        extraImg2: ''
    },
    {
        year: 'terza',
        title: 'MontaSmonta (4 ORE)',
        shortDesc: 'Smontaggio e analisi hardware di un PC.',
        fullDesc: `È un’attività tecnica di laboratorio incentrata sulla conoscenza dell'hardware attraverso lo smontaggio e il rimontaggio di un computer fisso.

Durante l’attività sono state sviluppate competenze come:
✔ Capacità di riconoscere i componenti hardware
✔ Abilità manuale nell'assemblaggio di componenti elettronici

Sono stati affrontati temi fondamentali come:
✔ Identificazione di CPU, RAM, GPU e schede madri
✔ Funzionamento elettrico e meccanico dei componenti del PC
✔ Documentazione tecnica dei componenti smontati`,
        img: 'montasmonta1.jpg',
        extraImg1: 'montasmonta2.jpg',
        extraImg2: 'montasmonta3.jpg'
    },
    {
        year: 'terza',
        title: 'BusConnect (10 ORE)',
        shortDesc: 'Insegnamento digitale agli anziani.',
        fullDesc: `È un’attività formativa e sociale mirata alla riduzione del divario digitale tra generazioni, svolta come tutor per persone anziane.

Durante l’incontro sono state sviluppate competenze come:
✔ Capacità di semplificare concetti tecnici complessi
✔ Pazienza e doti comunicative interpersonali

Sono stati affrontati temi fondamentali come:
✔ Utilizzo delle funzioni base dello smartphone
✔ Gestione della privacy e delle app di messaggistica
✔ Risoluzione di problemi tecnici comuni (foto, memoria, credito)`,
        img: 'busc1.jpg', 
        extraImg1: 'busconnect2.jpg',
        extraImg2: 'busconnect3.jpg'
    },
    {
        year: 'terza',
        title: 'Sicurezza (2 ORE)',
        shortDesc: 'Regole di sicurezza nei laboratori.',
        fullDesc: `È un’attività di formazione teorica obbligatoria riguardo alla sicurezza sui luoghi di lavoro e all'interno dei laboratori scolastici.

Durante l’incontro sono state sviluppate competenze come:
✔ Consapevolezza dei pericoli in ambito lavorativo
✔ Apprendimento delle procedure di sicurezza

Sono stati affrontati temi fondamentali come:
✔ Gestione dei rischi elettrici e fisici
✔ Segnaletica di sicurezza e DPI
✔ Regolamento interno per l'uso corretto delle attrezzature`,
        img: 'sicurezza.pg.gif', 
        extraImg1: 'sicurezza2.png',
        extraImg2: 'sicurezza3.png' 
    },

    // --- QUARTA SUPERIORE ---
    {
        year: 'quarta',
        title: 'Orientamento Confindustria',
        shortDesc: 'Orientamento al mondo del lavoro e CV.',
        fullDesc: `È un’attività formativa incentrata sull’orientamento al mondo del lavoro, durante la quale esperti di Confindustria hanno presentato le basi per una corretta presentazione personale.

Durante l’incontro sono state sviluppate competenze come:
✔ Scrittura di un curriculum in modo che sia efficace
✔ Capacità di presentarsi in modo chiaro e professionale
✔ Comprensione delle richieste del mondo del lavoro

Sono stati affrontati temi fondamentali come:
✔ Struttura del curriculum
✔ Esperienze e competenze da valorizzare
✔ Importanza della comunicazione personale`,
        img: 'confindustrua.jpg',
        extraImg1: '',
        extraImg2: ''
    },
    {
        year: 'quarta',
        title: 'CNA',
        shortDesc: 'Dinamiche aziendali e contratti.',
        fullDesc: `È un’attività formativa svolta presso il Tecnopolo di Reggio Emilia, incentrata sulla conoscenza delle dinamiche aziendali e dei principali contratti di lavoro.

Durante l’incontro sono state sviluppate competenze come:
✔ Conoscenza del funzionamento delle aziende
✔ Consapevolezza del mondo del lavoro

Sono stati affrontati temi fondamentali come:
✔ Tipologie di contratti di lavoro
✔ Diritti e doveri dei lavoratori dipendenti`,
        img: 'tecnopolo.jpg',
        extraImg1: '',
        extraImg2: ''
    },
    {
        year: 'quarta',
        title: 'Incontro con Polarity',
        shortDesc: 'Presentazione realtà aziendale IT.',
        fullDesc: `È un’attività formativa durante la quale professionisti dell’azienda Polarity hanno presentato la loro realtà lavorativa e i servizi offerti.

Durante l’incontro sono state sviluppate competenze come:
✔ Comprensione del funzionamento di un’azienda informatica
✔ Conoscenza dei servizi e delle attività IT svolte

Sono stati affrontati temi come:
✔ Ambiti di lavoro nel settore IT moderno
✔ Importanza delle competenze tecniche e trasversali
✔ Collegamento tra lo studio teorico e la pratica aziendale`,
        img: 'polarity.jpg',
        extraImg1: '',
        extraImg2: ''
    },
    {
        year: 'quarta',
        title: 'Presentazione Project Work',
        shortDesc: 'Analisi progetti reali classi quinte.',
        fullDesc: `È un’attività di orientamento durante la quale sono stati presentati i project work sviluppati dagli studenti delle classi quinte.

L’incontro ha permesso di osservare diversi progetti reali, spiegando tecnologie utilizzate e modalità di sviluppo.

Sono state sviluppate competenze come:
✔ Comprensione della struttura di un project work
✔ Analisi critica di progetti informatici reali

Sono stati affrontati temi come:
✔ Ciclo di sviluppo del software
✔ Lavoro di gruppo e organizzazione del tempo
✔ Tecnologie e linguaggi richiesti nel settore IT`,
        img: 'presentazione.jpg',
        extraImg1: '',
        extraImg2: ''
    }
];

// Genera vuoti per Quinta
['quinta'].forEach(y => {
    for(let i=1; i<=7; i++) {
        activities.push({
            year: y,
            title: `Attività ${i} - ${y.toUpperCase()}`,
            shortDesc: `Spazio per attività di ${y} superiore.`,
            fullDesc: `Qui inserirai la descrizione per l'attività ${i} dell'anno ${y}.`,
            img: 'https://via.placeholder.com/600x400',
            extraImg1: '',
            extraImg2: ''
        });
    }
});

const grid = document.getElementById('activities-grid');

function filterYear(year, btn) {
    if (!btn) btn = document.querySelector(`.year-btn`);
    document.querySelectorAll('.year-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    grid.innerHTML = '';
    const filtered = activities.filter(a => a.year === year);
    
    filtered.forEach(act => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${act.img}" onerror="this.src='https://via.placeholder.com/600x400?text=Immagine+Mancante'">
            <div class="card-info">
                <h3>${act.title}</h3>
                <p>${act.shortDesc}</p>
            </div>
        `;
        card.onclick = () => openActivity(act);
        grid.appendChild(card);
    });
}

function openActivity(act) {
    document.getElementById('modal-title').innerText = act.title;
    document.getElementById('modal-desc').innerText = act.fullDesc;
    
    const modalImg = document.getElementById('modal-img');
    modalImg.src = act.img;

    const gallery = document.getElementById('modal-gallery');
    gallery.innerHTML = '';
    
    if(act.extraImg1) {
        const img1 = document.createElement('img');
        img1.src = act.extraImg1;
        img1.onerror = function() { this.style.display='none'; };
        gallery.appendChild(img1);
    }
    if(act.extraImg2) {
        const img2 = document.createElement('img');
        img2.src = act.extraImg2;
        img2.onerror = function() { this.style.display='none'; };
        gallery.appendChild(img2);
    }
    
    document.getElementById('activity-modal').style.display = 'flex';
}

function openBio() { document.getElementById('bio-modal').style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }
function closeOutside(e) { if(e.target.className === 'modal') e.target.style.display = 'none'; }

window.onload = () => {
    filterYear('terza', document.querySelector('.year-btn'));
};