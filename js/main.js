/* ==========================================================
   GINANDO STUDIO | js/main.js
   Dit bestand bepaalt wat de website DOET.
   De inhoud staat in index.html, de vormgeving in css/style.css.

   Inhoud:
     1. Instellingen en hulpjes
     2. Jaartal in de footer
     3. Navigatie (balk, mobiel menu, actief onderdeel)
     4. Klikbaar dashboard in de hero
     5. AI-demo (simulatie)
     6. Projectvensters
     7. Voorbeeld Loof & Lijn
     8. Voorbeeld Zestienklepper
     9. Voorbeeld Klantspoor
    10. Contactformulier
    11. Rustig verschijnen tijdens het scrollen
    12. Alles starten
   ========================================================== */


/* ==========================================================
   1. INSTELLINGEN EN HULPJES
   ========================================================== */

/* Het adres waar het contactformulier naartoe gaat.
   Zolang dit leeg is, blijft het een testformulier en wordt er
   niets verstuurd. In fase 9 vullen we hier het echte adres in. */
const FORMULIER_ADRES = '';

/* Heeft de bezoeker animaties uitgezet op zijn apparaat? */
const minderBeweging = window.matchMedia('(prefers-reduced-motion: reduce)');

/* zoek: vind één onderdeel op de pagina
   zoekAlle: vind alle onderdelen die passen */
const zoek = (naam, binnen = document) => binnen.querySelector(naam);
const zoekAlle = (naam, binnen = document) => [...binnen.querySelectorAll(naam)];

/* Wacht een aantal milliseconden (1000 = 1 seconde) */
const wacht = (tijd) => new Promise((klaar) => setTimeout(klaar, tijd));

/* Laat een onderdeel zacht verschijnen */
function verschijn(onderdeel, afstand = 8, duur = 260) {
  if (minderBeweging.matches) return;

  onderdeel.animate(
    [
      { opacity: 0, transform: `translateY(${afstand}px)` },
      { opacity: 1, transform: 'none' }
    ],
    { duration: duur, easing: 'ease-out' }
  );
}

/* Zet in een groep knoppen alleen de gekozen knop "aan" */
function kiesKnop(knoppen, gekozen) {
  knoppen.forEach((knop) => {
    knop.setAttribute('aria-pressed', String(knop === gekozen));
  });
}


/* ==========================================================
   2. JAARTAL IN DE FOOTER
   ========================================================== */
function startJaartal() {
  zoek('[data-year]').textContent = new Date().getFullYear();
}


/* ==========================================================
   3. NAVIGATIE
   ========================================================== */
function startNavigatie() {
  const balk = zoek('.site-header');
  const menuknop = zoek('.menu-toggle');
  const menutekst = zoek('.menu-toggle__label');
  const menu = zoek('.site-nav');
  const links = zoekAlle('.site-nav__link');

  /* De balk wordt licht doorzichtig zodra je scrolt */
  const controleerBalk = () => {
    balk.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', controleerBalk, { passive: true });
  controleerBalk();

  /* Mobiel menu openen en sluiten */
  const isOpen = () => menuknop.getAttribute('aria-expanded') === 'true';
  const zetMenu = (open) => {
    menuknop.setAttribute('aria-expanded', String(open));
    menutekst.textContent = open ? 'Sluiten' : 'Menu';
  };

  menuknop.addEventListener('click', () => {
    zetMenu(!isOpen());
    if (isOpen()) verschijn(menu, -8, 180);
  });

  /* Sluit het menu na een klik op een link */
  menu.addEventListener('click', (gebeurtenis) => {
    if (gebeurtenis.target.closest('a')) zetMenu(false);
  });

  /* Sluit het menu met Escape, of met een klik naast het menu */
  document.addEventListener('keydown', (gebeurtenis) => {
    if (gebeurtenis.key === 'Escape' && isOpen()) {
      zetMenu(false);
      menuknop.focus();
    }
  });

  document.addEventListener('click', (gebeurtenis) => {
    if (isOpen() && !balk.contains(gebeurtenis.target)) zetMenu(false);
  });

  /* Sluit het menu als het scherm breed genoeg wordt voor de gewone balk */
  window.matchMedia('(min-width: 60rem)').addEventListener('change', () => zetMenu(false));

  /* Laat in het menu zien bij welk onderdeel je bent.
     De demo hoort bij Diensten. */
  const markeer = (sectie) => {
    const doel = sectie === 'demo' ? 'diensten' : sectie;
    links.forEach((link) => {
      if (link.getAttribute('href') === `#${doel}`) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const kijker = new IntersectionObserver((secties) => {
    secties.forEach((sectie) => {
      if (sectie.isIntersecting) markeer(sectie.target.id);
    });
  }, { rootMargin: '-40% 0px -59% 0px' });

  zoekAlle('main > section').forEach((sectie) => kijker.observe(sectie));
}


/* ==========================================================
   4. KLIKBAAR DASHBOARD IN DE HERO
   ========================================================== */
function startDashboard() {
  const dashboard = zoek('[data-tabs]');
  const knoppen = zoekAlle('[role="tab"]', dashboard);

  const kies = (gekozen) => {
    knoppen.forEach((knop) => {
      const actief = knop === gekozen;
      const paneel = document.getElementById(knop.getAttribute('aria-controls'));

      knop.setAttribute('aria-selected', String(actief));
      knop.tabIndex = actief ? 0 : -1;
      paneel.hidden = !actief;
      if (actief) verschijn(paneel, 6, 220);
    });
  };

  knoppen.forEach((knop, plek) => {
    knop.addEventListener('click', () => {
      if (knop.getAttribute('aria-selected') !== 'true') kies(knop);
    });

    /* Met de pijltjestoetsen door de lijst */
    knop.addEventListener('keydown', (gebeurtenis) => {
      const laatste = knoppen.length - 1;
      const nieuwePlek = {
        ArrowDown: plek === laatste ? 0 : plek + 1,
        ArrowUp: plek === 0 ? laatste : plek - 1,
        Home: 0,
        End: laatste
      }[gebeurtenis.key];

      if (nieuwePlek === undefined) return;
      gebeurtenis.preventDefault();
      kies(knoppen[nieuwePlek]);
      knoppen[nieuwePlek].focus();
    });
  });
}


/* ==========================================================
   5. AI-DEMO (SIMULATIE)
   Alle teksten staan vooraf in index.html.
   Er is geen AI-model gekoppeld en er wordt niets verstuurd.
   ========================================================== */
function startDemo() {
  const demo = zoek('[data-demo]');
  const stappen = zoekAlle('[data-demo-step]', demo);
  const panelen = zoekAlle('[data-demo-panel]', demo);
  const podium = zoek('.demo__stage', demo);
  const startknop = zoek('[data-demo-start]', demo);
  const opnieuwknop = zoek('[data-demo-restart]', demo);
  const goedkeurknop = zoek('[data-demo-approve]', demo);
  const status = zoek('[data-demo-status]', demo);
  const concept = zoek('[data-demo-draft]', demo);
  const antwoord = zoek('#demo-antwoord', demo);
  const feiten = zoekAlle('.demo__facts > div', demo);
  const conceptTekst = concept.textContent.trim();

  let huidigeStap = 0;

  /* Elke keer dat de demo opnieuw begint, krijgt hij een nieuw nummer.
     Zo stopt een oude ronde die nog bezig was vanzelf. */
  let ronde = 0;

  podium.tabIndex = -1;

  const toonStap = (nummer, bericht) => {
    huidigeStap = nummer;
    status.textContent = bericht;

    panelen.forEach((paneel) => {
      const actief = Number(paneel.dataset.demoPanel) === nummer;
      paneel.hidden = !actief;
      if (actief) verschijn(paneel);
    });

    stappen.forEach((stap) => {
      const stapNummer = Number(stap.dataset.demoStep);
      const actief = stapNummer === nummer && nummer < 5;
      stap.classList.toggle('is-active', actief);
      stap.classList.toggle('is-done', stapNummer < nummer || nummer === 5);
      if (actief) {
        stap.setAttribute('aria-current', 'step');
      } else {
        stap.removeAttribute('aria-current');
      }
    });
  };

  const begin = () => {
    ronde += 1;
    antwoord.value = conceptTekst;
    startknop.hidden = false;
    startknop.textContent = 'Verwerk deze aanvraag';
    opnieuwknop.hidden = true;
    toonStap(1, 'Stap 1 van 5. Lees de aanvraag en laat hem verwerken.');
  };

  const verwerk = async () => {
    const dezeRonde = ronde;
    const gestopt = () => dezeRonde !== ronde;

    startknop.hidden = true;
    opnieuwknop.hidden = false;
    podium.focus({ preventScroll: true });

    /* Stap 2: de gegevens verschijnen één voor één */
    feiten.forEach((feit) => { feit.style.visibility = 'hidden'; });
    toonStap(2, 'Stap 2 van 5. De aanvraag wordt gelezen.');
    for (const feit of feiten) {
      await wacht(minderBeweging.matches ? 0 : 480);
      if (gestopt()) return;
      feit.style.visibility = '';
      verschijn(feit, 4);
    }
    await wacht(2400);
    if (gestopt()) return;

    /* Stap 3: het antwoord wordt woord voor woord zichtbaar.
       Het deel dat nog komt is al aanwezig maar onzichtbaar,
       zodat de pagina niet verspringt. */
    toonStap(3, 'Stap 3 van 5. Het antwoord wordt opgesteld.');
    if (!minderBeweging.matches) {
      const zichtbaar = document.createElement('span');
      const rest = document.createElement('span');
      const woorden = conceptTekst.split(/\s+/);
      rest.style.visibility = 'hidden';
      concept.replaceChildren(zichtbaar, rest);

      for (let aantal = 0; aantal <= woorden.length; aantal += 1) {
        zichtbaar.textContent = woorden.slice(0, aantal).join(' ') + ' ';
        rest.textContent = woorden.slice(aantal).join(' ');
        await wacht(60);
        if (gestopt()) return;
      }
    }
    concept.textContent = conceptTekst;
    await wacht(1200);
    if (gestopt()) return;

    /* Stap 4: de demo wacht op de bezoeker */
    toonStap(4, 'Stap 4 van 5. Controleer het antwoord en keur het goed.');
  };

  startknop.addEventListener('click', () => {
    if (huidigeStap === 0) {
      begin();
    } else {
      verwerk();
    }
  });

  opnieuwknop.addEventListener('click', () => {
    begin();
    startknop.focus({ preventScroll: true });
  });

  goedkeurknop.addEventListener('click', () => {
    if (antwoord.value.trim() === '') {
      status.textContent = 'Het antwoord is leeg. Schrijf eerst een tekst.';
      antwoord.focus();
      return;
    }
    toonStap(5, 'De simulatie is klaar. Er is niets echt verstuurd.');
    podium.focus({ preventScroll: true });
  });
}


/* ==========================================================
   6. PROJECTVENSTERS
   ========================================================== */
function startProjectvensters() {
  zoekAlle('[data-open-project]').forEach((knop) => {
    const venster = document.getElementById(knop.dataset.openProject);

    knop.addEventListener('click', () => {
      venster.showModal();
      venster.scrollTop = 0;
      verschijn(venster, 16);
    });
  });

  zoekAlle('.project-dialog').forEach((venster) => {
    zoek('[data-close-project]', venster).addEventListener('click', () => venster.close());

    /* Klikken op de donkere rand sluit het venster ook.
       De Escape-toets werkt vanzelf. */
    venster.addEventListener('mousedown', (gebeurtenis) => {
      if (gebeurtenis.target !== venster) return;
      const vlak = venster.getBoundingClientRect();
      const ernaast =
        gebeurtenis.clientX < vlak.left || gebeurtenis.clientX > vlak.right ||
        gebeurtenis.clientY < vlak.top || gebeurtenis.clientY > vlak.bottom;
      if (ernaast) venster.close();
    });
  });
}


/* ==========================================================
   7. VOORBEELD LOOF & LIJN
   ========================================================== */
function startTuinvoorbeeld() {
  const venster = zoek('#project-tuin');
  const tuinen = zoekAlle('[data-garden]', venster);
  const resultaat = zoek('[data-garden-result]', venster);

  tuinen.forEach((tuin) => {
    tuin.addEventListener('click', () => {
      kiesKnop(tuinen, tuin);
      resultaat.textContent = '';
    });
  });

  zoekAlle('[name="tuin-werk"]', venster).forEach((keuze) => {
    keuze.addEventListener('change', () => { resultaat.textContent = ''; });
  });

  zoek('[data-garden-submit]', venster).addEventListener('click', () => {
    const tuin = zoek('[data-garden][aria-pressed="true"]', venster).dataset.garden;
    const werk = zoek('[name="tuin-werk"]:checked', venster).value;
    resultaat.textContent =
      `Jouw aanvraag: ${tuin}, ${werk}. Op een echte website gaat deze nu naar het hoveniersbedrijf.`;
  });
}


/* ==========================================================
   8. VOORBEELD ZESTIENKLEPPER
   ========================================================== */
function startGaragevoorbeeld() {
  const venster = zoek('#project-garage');
  const momenten = zoekAlle('[data-slot]', venster);
  const resultaat = zoek('[data-slot-result]', venster);
  const filters = zoekAlle('[data-car-filter]', venster);
  const autos = zoekAlle('[data-fuel]', venster);

  momenten.forEach((moment) => {
    moment.addEventListener('click', () => {
      kiesKnop(momenten, moment);
      resultaat.textContent =
        `Je koos ${moment.dataset.slot}. Op een echte website bevestig je nu de afspraak.`;
    });
  });

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const keuze = filter.dataset.carFilter;
      kiesKnop(filters, filter);
      autos.forEach((auto) => {
        auto.hidden = keuze !== 'alle' && auto.dataset.fuel !== keuze;
      });
    });
  });
}


/* ==========================================================
   9. VOORBEELD KLANTSPOOR
   ========================================================== */
function startKlantvoorbeeld() {
  const venster = zoek('#project-dashboard');
  const filters = zoekAlle('[data-client-filter]', venster);
  const klanten = zoekAlle('[data-client]', venster);
  const resultaat = zoek('[data-client-result]', venster);

  filters.forEach((filter) => {
    filter.addEventListener('click', () => {
      const keuze = filter.dataset.clientFilter;
      kiesKnop(filters, filter);
      klanten.forEach((klant) => {
        klant.hidden = keuze !== 'alle' && klant.dataset.client !== keuze;
      });
    });
  });

  klanten.forEach((klant) => {
    const knop = zoek('[data-client-done]', klant);

    knop.addEventListener('click', () => {
      klant.classList.add('is-done');
      knop.textContent = 'Afgerond';
      knop.removeAttribute('aria-label');
      knop.disabled = true;

      const klaar = klanten.filter((rij) => rij.classList.contains('is-done')).length;
      resultaat.textContent = klaar === klanten.length
        ? 'Alle stappen zijn afgerond. Niemand wacht nog op een reactie.'
        : `${klaar} van de ${klanten.length} stappen afgerond.`;

      /* Ga voor toetsenbordgebruikers door naar de volgende open stap */
      const volgende = klanten.find((rij) => !rij.hidden && !rij.classList.contains('is-done'));
      if (volgende) {
        zoek('[data-client-done]', volgende).focus({ preventScroll: true });
      } else {
        zoek('[data-close-project]', venster).focus({ preventScroll: true });
      }
    });
  });
}


/* ==========================================================
   10. CONTACTFORMULIER
   ========================================================== */

/* Per veld: wanneer is het goed, en wat zeggen we als het fout is?
   Een lege tekst ('') betekent: dit veld is goed ingevuld. */
const veldregels = {
  naam: (waarde) => (waarde ? '' : 'Vul je naam in.'),

  bedrijfsnaam: (waarde) => (waarde ? '' : 'Vul je bedrijfsnaam in.'),

  email: (waarde) => {
    if (!waarde) return 'Vul je e-mailadres in.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(waarde)
      ? ''
      : 'Dit e-mailadres klopt niet. Gebruik de vorm naam@bedrijf.nl.';
  },

  telefoon: (waarde) => {
    if (!waarde) return '';
    const cijfers = waarde.replace(/\D/g, '');
    const alleenToegestaan = /^[+\d\s()-]+$/.test(waarde);
    return alleenToegestaan && cijfers.length >= 10 && cijfers.length <= 15
      ? ''
      : 'Dit telefoonnummer klopt niet. Gebruik minimaal 10 cijfers of laat het veld leeg.';
  },

  dienst: (waarde) => (waarde ? '' : 'Kies een dienst.'),

  bericht: (waarde) => {
    if (!waarde) return 'Schrijf een bericht.';
    return waarde.length >= 10 ? '' : 'Vertel iets meer, in minimaal 10 tekens.';
  }
};

function startFormulier() {
  const formulier = zoek('#contactformulier');
  const knop = zoek('[type="submit"]', formulier);
  const knoptekst = knop.textContent;
  const status = zoek('[data-form-status]', formulier);
  const velden = Object.keys(veldregels).map((naam) => formulier.elements[naam]);

  /* Wij tonen eigen Nederlandse meldingen in plaats van die van de browser */
  formulier.noValidate = true;
  knop.disabled = false;

  /* De testmelding verdwijnt pas als er een echt adres is ingevuld */
  zoek('#formulier-melding').hidden = FORMULIER_ADRES !== '';

  const controleer = (veld) => {
    const fout = veldregels[veld.name](veld.value.trim());
    const melding = document.getElementById(`fout-${veld.name}`);

    melding.textContent = fout;
    melding.hidden = fout === '';
    if (fout) {
      veld.setAttribute('aria-invalid', 'true');
    } else {
      veld.removeAttribute('aria-invalid');
    }
    return fout === '';
  };

  velden.forEach((veld) => {
    /* Controleer zodra iemand een ingevuld veld verlaat */
    veld.addEventListener('blur', () => {
      if (veld.value.trim()) controleer(veld);
    });

    /* Haal een foutmelding weg zodra het veld goed is */
    veld.addEventListener('input', () => {
      status.textContent = '';
      if (veld.hasAttribute('aria-invalid')) controleer(veld);
    });
  });

  formulier.addEventListener('submit', async (gebeurtenis) => {
    gebeurtenis.preventDefault();
    if (knop.disabled) return;

    const fouteVelden = velden.filter((veld) => !controleer(veld));
    if (fouteVelden.length > 0) {
      status.textContent = 'Nog niet alles is goed ingevuld. Kijk bij de rode meldingen.';
      fouteVelden[0].focus();
      return;
    }

    /* Testmodus: er is nog geen echt adres, dus we versturen niets */
    if (FORMULIER_ADRES === '') {
      status.textContent = 'Alles is goed ingevuld. Dit is een test: er is niets verstuurd of opgeslagen.';
      return;
    }

    knop.disabled = true;
    knop.textContent = 'Bezig met versturen…';
    status.textContent = '';

    try {
      const antwoord = await fetch(FORMULIER_ADRES, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(formulier))),
        signal: AbortSignal.timeout(15000)
      });

      /* Alleen als de ontvanger bevestigt, melden we dat het gelukt is */
      if (!antwoord.ok) throw new Error(`Foutcode ${antwoord.status}`);
      formulier.reset();
      status.textContent = 'Je aanvraag is verstuurd. Ik neem contact met je op.';
    } catch (fout) {
      status.textContent = 'Versturen is niet gelukt. Je tekst staat er nog, dus probeer het zo opnieuw.';
    } finally {
      knop.disabled = false;
      knop.textContent = knoptekst;
    }
  });
}


/* ==========================================================
   11. RUSTIG VERSCHIJNEN TIJDENS HET SCROLLEN
   Alleen voor onderdelen die bij het openen nog buiten beeld zijn.
   ========================================================== */
function startVerschijnen() {
  if (minderBeweging.matches) return;

  const onderdelen = zoekAlle(
    '.services .section-head, .service, .demo .section-head, .demo__board, .projects .section-head, .project, .timeline, .about__inner, .contact__inner'
  ).filter((onderdeel) => onderdeel.getBoundingClientRect().top > window.innerHeight);

  const kijker = new IntersectionObserver((gezien) => {
    gezien.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.style.opacity = '';
      verschijn(target, 16, 500);
      kijker.unobserve(target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  onderdelen.forEach((onderdeel) => {
    onderdeel.style.opacity = '0';
    kijker.observe(onderdeel);
  });

  /* Bij afdrukken moet alles zichtbaar zijn */
  window.addEventListener('beforeprint', () => {
    onderdelen.forEach((onderdeel) => { onderdeel.style.opacity = ''; });
  });
}


/* ==========================================================
   12. ALLES STARTEN
   Gaat er in één onderdeel iets mis, dan werkt de rest gewoon door.
   De fout zie je in de browser met F12, onder "Console".
   ========================================================== */
[
  startJaartal,
  startNavigatie,
  startDashboard,
  startDemo,
  startProjectvensters,
  startTuinvoorbeeld,
  startGaragevoorbeeld,
  startKlantvoorbeeld,
  startFormulier,
  startVerschijnen
].forEach((start) => {
  try {
    start();
  } catch (fout) {
    console.error(`Fout in ${start.name}:`, fout);
  }
});
