/* OpenDoor House Manual – seven site languages, version 1.7. */
(() => {
'use strict';
const data={
  "it": {
    "title": "Manuale della casa",
    "intro": "Benvenuti in OpenDoor. Prendetevi cura della casa come fareste con la vostra.",
    "quick": [
      "Vietato fumare, anche sigarette elettroniche e IQOS, salvo sul balcone.",
      "Niente animali domestici, salvo gli obblighi applicabili agli animali di assistenza.",
      "Solo ospiti registrati; niente visitatori, feste o eventi.",
      "Silenzio dalle 22:00 alle 08:00.",
      "Vietati candele, incensi e fiamme libere estranee alla cucina.",
      "Non usate insieme più apparecchi ad alto consumo. Non scollegate o modificate i dispositivi smart.",
      "Non spostate arredi e dotazioni. Sorvegliate i bambini. Segnalate subito guasti e danni."
    ],
    "checkout": "Check-out entro le 10:00",
    "green": "Risparmio energetico e riduzione delle emissioni di CO₂",
    "temp": "Temperatura di riferimento in tutta la casa",
    "schedule": "Programmazione dello scaldabagno – tutto l’anno",
    "water": "Manca l’acqua calda? Chiamate subito il gestore: può attivare lo scaldabagno da remoto, anche fuori orario, e verificare eventuali guasti. Non scollegatelo né modificatene le impostazioni.",
    "sections": [
      [
        "Accesso e soggiorno",
        "Gli orari di accesso vengono comunicati direttamente. Arrivo anticipato e partenza posticipata solo previo accordo. Non condividete il codice; chiudete e verificate le porte dell’appartamento e del condominio. Le chiavi fisiche servono solo per l’ingresso condominiale. In caso di smarrimento o problemi chiamateci subito; non forzate le serrature. Eventuali costi documentati imputabili agli ospiti potranno essere addebitati. Rispettate i residenti e lasciate liberi e puliti gli spazi comuni. La porta dell’appartamento può essere aperta dall’interno anche senza batterie o alimentazione elettrica."
      ],
      [
        "Energia e comfort",
        "Riscaldamento e climatizzazione sono gestiti automaticamente in tutta la casa. Potete regolare la temperatura manualmente con buon senso; tenete chiuse porte e finestre durante il funzionamento, non coprite i termosifoni ed evitate sprechi. Non cambiate le programmazioni. La fornitura elettrica ha potenza limitata: usate in momenti diversi phon, bollitore, macchina del caffè, pompa di calore e altri apparecchi energivori. Lo scaldabagno può accendersi automaticamente."
      ],
      [
        "Smart Home e sicurezza elettrica",
        "Usate normalmente luci, interruttori e apparecchi. Non scollegate, spostate, resettate o riconfigurate prese smart, termostati, router, centraline e dispositivi installati; non liberate prese occupate da questi. In caso di guasto non intervenite: chiamateci. Solo se necessario per evitare un pericolo e se è possibile farlo senza rischi, interrompete l’alimentazione mediante un comando normalmente accessibile. Non toccate apparecchi bagnati, surriscaldati o danneggiati."
      ],
      [
        "Cucina e bagno",
        "Pulite stoviglie e superfici dopo l’uso, riponete gli utensili, proteggete i piani da pentole calde e sorvegliate la cottura. Non versate grassi o residui negli scarichi. Nel WC solo carta igienica; altri rifiuti nei cestini. Usate gli asciugamani per l’igiene personale, non per trucco, scarpe o superfici."
      ],
      [
        "Biancheria, arredi e rifiuti",
        "Biancheria e asciugamani puliti all’arrivo; cambio gratuito per soggiorni superiori a sette giorni, da concordare. Riponete gli oggetti al loro posto e non spostate mobili o dotazioni. Raccogliamo noi i rifiuti: lasciate i sacchetti ben chiusi all’ingresso, dentro l’appartamento e senza ostruire il passaggio, mai negli spazi comuni."
      ],
      [
        "Balcone e fumo",
        "Fumate solo sul balcone, con porta chiusa e posacenere. Non gettate cenere, mozziconi o oggetti all’esterno. Potete stendere vestiti e asciugamani fissandoli bene; non appoggiate oggetti sulla ringhiera. Gli ospiti rispondono degli eventuali danni causati dalla caduta dei loro oggetti nei limiti di legge."
      ],
      [
        "SICUREZZA DEI BAMBINI",
        "L’appartamento è al quinto piano. Sorvegliate sempre i bambini, soprattutto vicino a balcone, finestre, apparecchi elettrici e superfici calde. Non lasciateli soli sul balcone e non permettete che si arrampichino su ringhiere, mobili o davanzali."
      ],
      [
        "Privacy e identificazione",
        "OpenDoor informa gli ospiti che sono presenti dispositivi video esterni in corrispondenza dell’ingresso e sul balcone, destinati alla sicurezza della struttura, alla tutela del patrimonio e, per il dispositivo all’ingresso, alla verifica degli accessi. Il dispositivo sul balcone inquadra il balcone e non registra audio. Al check-in il gestore verifica personalmente a distanza la corrispondenza tra ciascun ospite presente e il documento di identità, anche ai fini degli obblighi di identificazione previsti dalla normativa applicabile. Non viene effettuato riconoscimento biometrico automatizzato. Il trattamento delle immagini e dei dati identificativi è soggetto al Regolamento (UE) 2016/679 e alla normativa nazionale applicabile, inclusi i principi di liceità, trasparenza, limitazione delle finalità, minimizzazione e limitazione della conservazione. Per le informazioni complete di cui all’art. 13 del GDPR, incluse le modalità di esercizio dei diritti, rivolgetevi al gestore all’indirizzo opendoor46020@gmail.com. La presente comunicazione sintetica non sostituisce l’informativa completa."
      ],
      [
        "Dispositivi di sicurezza e danni",
        "Non toccate, scollegate, coprite, rimuovete o manomettete sensori, allarmi e dispositivi di sicurezza. Se non funzionano, chiamateci: interverremo noi. Segnalate subito danni e guasti; non riparateli autonomamente. Danni imputabili agli ospiti, macchie che richiedono trattamenti straordinari, sostituzioni, riparazioni e rimozione dell’odore di fumo potranno comportare l’addebito dei costi documentati secondo le condizioni di prenotazione e la legge."
      ],
      [
        "È saltata la corrente?",
        "Spegnete gli apparecchi energivori. Scendete con le scale al piano terra (0), proseguite per l’ulteriore rampa: al termine trovate i contatori. Individuate quello con scritto OPENDOOR. Solo in caso di normale sovraccarico e in sicurezza riattivate la leva. Se non torna la corrente o salta di nuovo chiamateci. Non toccate altri contatori o componenti; con acqua, scintille o odore di bruciato non intervenite."
      ],
      [
        "Perdita d’acqua, Wi-Fi o accesso",
        "Se c’è una perdita, chiudete, se accessibile in sicurezza, la valvola generale dell’acqua, situata in bagno a destra del WC e chiamateci subito. Non usate dispositivi elettrici vicino all’acqua. Per il Wi-Fi controllate la rete ospiti, senza resettare il router. Per problemi di accesso chiamateci, senza forzare la serratura."
      ],
      [
        "Allarmi ed emergenze",
        "Per incendio, fumo, sospetto monossido di carbonio o pericolo immediato uscite in sicurezza usando le scale, non l’ascensore, e chiamate il 112. Per qualsiasi problema di soggiorno siamo sempre a disposizione: chiamateci."
      ],
      [
        "Prima di partire",
        "Riponete gli oggetti, lasciate pulite le stoviglie, gli asciugamani in bagno e la biancheria sui letti. Lasciate i sacchetti chiusi all’ingresso. Spegnete luci, TV e climatizzatore senza scollegare i dispositivi smart né cambiare le programmazioni. Chiudete finestre e balcone; controllate gli effetti personali, lasciate le chiavi del condominio sul tavolo o nella posizione originale presso il citofono e chiudete la porta d’ingresso con il codice, verificando che sia bloccata. Se ritroviamo oggetti dimenticati, organizziamo su richiesta la spedizione a vostro carico."
      ]
    ],
    "privacy": "ALL’INTERNO DEGLI AMBIENTI ABITATIVI NON SONO INSTALLATE TELECAMERE.",
    "clean": "Non è necessario effettuare le pulizie dell’appartamento. Vi chiediamo semplicemente di lasciarlo in condizioni rispettose.",
    "contact": "Assistenza OpenDoor – siamo sempre a disposizione",
    "primary": "Contatto principale",
    "secondary": "Contatto secondario",
    "emergency": "Emergenze e pericolo immediato",
    "close": "Chiudete la porta dell’appartamento con il codice e verificate che sia bloccata.",
    "waste": "Raccogliamo noi i rifiuti. Lasciate i sacchetti ben chiusi all’ingresso, dentro l’appartamento, senza ostacolare il passaggio.",
    "head": [
      "Regole essenziali",
      "Accesso e soggiorno",
      "Utilizzo degli ambienti",
      "Sicurezza e privacy",
      "Kit di primo soccorso e prodotti di emergenza",
      "Guida agli imprevisti",
      "Check-out",
      "Contatti e assistenza"
    ],
    "aidLocation": "Nell’armadietto situato all’ingresso dell’appartamento trovate:",
    "aid": [
      "Kit di primo soccorso",
      "Cerotti",
      "Acqua ossigenata (perossido di idrogeno)",
      "Assorbenti igienici"
    ],
    "aidNote": "Utilizzate questi prodotti responsabilmente, seguendo le indicazioni sulle confezioni. Se utilizzate o esaurite un prodotto, avvisateci per permetterci di ripristinare le scorte.",
    "aidEmergency": "Per qualsiasi necessità siamo a vostra disposizione. In caso di emergenza sanitaria chiamate il 112.",
    "times": [
      "Mattina",
      "Pomeriggio",
      "Sera"
    ],
    "greenTitle": "Ospitalità responsabile",
    "quickHelp": "Per qualsiasi problema chiamateci. In caso di emergenza o pericolo immediato chiamate il 112.",
    "key": "Lasciate le chiavi dell’ingresso principale del condominio sul tavolo dell’appartamento oppure riponetele dove le avete trovate, presso il citofono.",
    "services": "Servizi e prodotti a disposizione",
    "food": "Caffè e acqua sono offerti da OpenDoor. Gli altri prodotti alimentari e di uso comune messi a disposizione possono essere utilizzati a condizione di reintegrare quanto consumato con prodotti equivalenti, nella stessa quantità. Ad esempio, se utilizzate 1 kg di pasta, reintegrate 1 kg di pasta. Questa regola non riguarda i prodotti di cortesia e di primo soccorso.",
    "extras": "Il deposito bagagli è disponibile previo accordo. Per soggiorni prolungati potete richiedere pulizie aggiuntive a pagamento, da concordare. Sono consentite le consegne di cibo a domicilio, nel rispetto del condominio; ritirate la consegna personalmente senza consentire l’accesso all’appartamento a persone non registrate.",
    "evTitle": "Ricarica dei veicoli elettrici",
    "ev": "A circa 100 metri dall’appartamento, secondo le indicazioni della nostra guida, si trova la colonnina Plenitude On The Road, in Strada Provinciale 52, 23A, Pegognaga. Verificate disponibilità, tariffe e compatibilità tramite il gestore della ricarica.",
    "map": "Indicazioni stradali",
    "detTitle": "Rilevatore di fumo e monossido di carbonio",
    "det": "Il rilevatore combinato di fumo e monossido di carbonio (CO) è installato all’inizio del corridoio. Non toccatelo, non copritelo e non disattivatelo. In caso di allarme uscite immediatamente all’aperto con tutti gli ospiti, utilizzando le scale, e chiamate il 112. Non rientrate finché i soccorritori non confermano che è sicuro. Avvisate OpenDoor dopo esservi messi al sicuro.",
    "ext": "L’estintore si trova dietro la porta d’ingresso dell’appartamento.",
    "address": "Indirizzo da comunicare ai soccorsi"
  },
  "en": {
    "title": "House Manual",
    "intro": "Welcome to OpenDoor. Please take care of the apartment as you would your own home.",
    "quick": [
      "No smoking, including e-cigarettes and IQOS, except on the balcony.",
      "No pets, subject to applicable assistance animal requirements.",
      "Registered guests only; no visitors, parties or events.",
      "Quiet hours: 22:00–08:00.",
      "No candles, incense or open flames unrelated to normal cooking.",
      "Do not run several high-power appliances together or unplug or reconfigure smart devices.",
      "Do not move furniture or equipment. Supervise children and report faults or damage immediately."
    ],
    "checkout": "Check-out by 10:00",
    "green": "Saving energy and reducing CO₂ emissions",
    "temp": "Reference temperature throughout the apartment",
    "schedule": "Water heater schedule – all year",
    "water": "No hot water? Call the host immediately. We can activate the water heater remotely, even outside scheduled hours, and check for faults. Do not unplug it or change its settings.",
    "sections": [
      [
        "Access and your stay",
        "Arrival times are communicated directly. Early arrival and late departure must be agreed in advance. Do not share the code; close and check the apartment and building doors. Physical keys are only for the building entrance. If lost or access fails, call us immediately; do not force locks. Documented costs attributable to guests may be charged. Respect residents and keep common areas clean and clear. The apartment door can be opened from inside even without batteries or electrical power."
      ],
      [
        "Energy and comfort",
        "Heating and air conditioning are managed automatically throughout the apartment. Adjust the temperature manually with care; keep doors and windows closed while operating, do not cover radiators and avoid waste. Do not change schedules. Electricity capacity is limited: use hairdryers, kettles, coffee machines, heat pumps and other high-power devices at different times. The water heater can start automatically."
      ],
      [
        "Smart home and electrical safety",
        "Use lights, switches and appliances normally. Do not unplug, move, reset or reconfigure smart plugs, thermostats, routers, hubs or installed devices, or free sockets they occupy. If anything fails, call us rather than intervening. Only if needed to prevent danger and safe to do so, switch off power using a normally accessible control. Do not touch wet, overheated or damaged appliances."
      ],
      [
        "Kitchen and bathroom",
        "Clean dishes and surfaces after use, put utensils back, protect surfaces from hot pans and supervise cooking. Do not pour grease or food waste down drains. Only toilet paper goes in the toilet; use bins for other waste. Towels are for personal hygiene, not makeup, shoes or cleaning surfaces."
      ],
      [
        "Linen, furnishings and waste",
        "Clean linen and towels are provided on arrival; a free change is available for stays over seven days by arrangement. Put items back and do not move furniture or equipment. We collect waste: leave securely closed bags inside the entrance without blocking access, never in communal areas."
      ],
      [
        "Balcony and smoking",
        "Smoke only on the balcony, with the door closed and an ashtray. Never throw ash, cigarette ends or objects outside. Secure clothes and towels when drying them; do not place items on the railing. Guests are responsible for damage caused by their falling belongings within legal limits."
      ],
      [
        "CHILD SAFETY",
        "The apartment is on the fifth floor. Always supervise children, especially near the balcony, windows, electrical appliances and hot surfaces. Never leave them alone on the balcony or allow climbing on railings, furniture or windowsills."
      ],
      [
        "Privacy and identification",
        "OpenDoor informs guests that exterior video devices are installed at the entrance and on the balcony for property security and protection and, at the entrance, access verification. The balcony device covers the balcony and does not record audio. At check-in the host personally verifies remotely that each person present matches their identity document, including for applicable identification obligations. No automated biometric recognition is performed. Processing of images and identification data is subject to Regulation (EU) 2016/679 and applicable national law, including lawfulness, transparency, purpose limitation, data minimisation and storage limitation. For the complete information required by Article 13 GDPR, including how to exercise your rights, contact the host at opendoor46020@gmail.com. This summary does not replace the full privacy notice."
      ],
      [
        "Safety devices and damage",
        "Do not touch, unplug, cover, remove or tamper with sensors, alarms or safety devices. If they fail, call us; we will intervene. Report damage and faults immediately; do not repair them yourself. Documented costs for guest-caused damage, extraordinary stain treatment, replacements, repairs or smoke removal may be charged under booking terms and applicable law."
      ],
      [
        "Power outage",
        "Switch off high-power appliances. Take the stairs to the ground floor (0), then down the additional flight; the meters are at the bottom. Find the one marked OPENDOOR. Only for a normal overload and if safe, reset its lever. If power does not return or trips again, call us. Do not touch other meters or components; do not intervene if there is water, sparking or a burning smell."
      ],
      [
        "Water leak, Wi-Fi or access",
        "For a leak, close the main water shut-off valve on the right-hand side of the toilet in the bathroom if safely accessible and call us immediately. Do not use electrical devices near water. For Wi-Fi, check the guest network without resetting the router. For access problems, call us rather than forcing the lock."
      ],
      [
        "Alarms and emergencies",
        "For fire, smoke, suspected carbon monoxide or immediate danger, leave safely by the stairs, not the lift, and call 112. For any stay-related issue we are always available: call us."
      ],
      [
        "Before leaving",
        "Put items back; leave dishes clean, used towels in the bathroom and linen on beds. Leave closed waste bags inside the entrance. Switch off lights, TV and air conditioning without unplugging smart devices or changing schedules. Close windows and balcony door, check belongings, leave the building keys on the table or in their original place by the intercom and lock the entrance door with the code; verify it is locked. Found belongings can be shipped on request at your expense."
      ]
    ],
    "privacy": "NO CAMERAS ARE INSTALLED INSIDE THE LIVING AREAS.",
    "clean": "You do not need to clean the apartment. Please simply leave it in a respectful condition.",
    "contact": "OpenDoor assistance – we are always available",
    "primary": "Primary contact",
    "secondary": "Secondary contact",
    "emergency": "Emergencies and immediate danger",
    "close": "Lock the apartment door with the code and check that it is locked.",
    "waste": "We collect waste. Leave securely closed bags inside the apartment entrance without obstructing access.",
    "head": [
      "Essential rules",
      "Access and your stay",
      "Using the apartment",
      "Safety and privacy",
      "First-aid kit and emergency supplies",
      "Troubleshooting",
      "Check-out",
      "Contacts and assistance"
    ],
    "aidLocation": "In the cupboard at the apartment entrance you will find:",
    "aid": [
      "First-aid kit",
      "Adhesive bandages",
      "Hydrogen peroxide",
      "Sanitary pads"
    ],
    "aidNote": "Use these products responsibly and follow the instructions on their packaging. Let us know if you use or finish a product so we can replenish supplies.",
    "aidEmergency": "We are available if you need anything. In a medical emergency, call 112.",
    "times": [
      "Morning",
      "Afternoon",
      "Evening"
    ],
    "greenTitle": "Responsible hospitality",
    "quickHelp": "Call us for any problem. In an emergency or immediate danger, call 112.",
    "key": "Leave the building entrance keys on the apartment table or return them to their original place by the intercom.",
    "services": "Available supplies and services",
    "food": "Coffee and water are complimentary. Other shared food and everyday supplies may be used provided that you replace what you consume with equivalent products in the same quantity. For example, replace 1 kg of pasta if you use 1 kg. This does not apply to complimentary or first-aid supplies.",
    "extras": "Luggage storage is available by prior arrangement. Additional paid cleaning can be arranged for longer stays. Food deliveries are welcome; respect the building and collect deliveries personally without admitting unregistered people into the apartment.",
    "evTitle": "Electric vehicle charging",
    "ev": "According to our local guide, the Plenitude On The Road charging station is about 100 metres away at Strada Provinciale 52, 23A, Pegognaga. Check availability, prices and compatibility with the charging provider.",
    "map": "Directions",
    "detTitle": "Smoke and carbon monoxide detector",
    "det": "The combined smoke and carbon monoxide (CO) detector is at the beginning of the corridor. Do not touch, cover or disable it. If the alarm sounds, immediately go outside with all guests using the stairs and call 112. Do not return until emergency responders confirm it is safe. Notify OpenDoor once you are safe.",
    "ext": "The fire extinguisher is behind the apartment entrance door.",
    "address": "Address to give emergency responders"
  },
  "de": {
    "title": "Haushandbuch",
    "intro": "Willkommen bei OpenDoor. Bitte behandeln Sie die Wohnung wie Ihr eigenes Zuhause.",
    "quick": [
      "Rauchen, auch E-Zigaretten und IQOS, nur auf dem Balkon.",
      "Keine Haustiere; geltende Vorschriften für Assistenztiere bleiben unberührt.",
      "Nur registrierte Gäste; keine Besucher, Partys oder Veranstaltungen.",
      "Ruhezeit: 22:00–08:00.",
      "Keine Kerzen, Räucherstäbchen oder offenen Flammen außerhalb des normalen Kochens.",
      "Keine leistungsstarken Geräte gleichzeitig betreiben; Smart-Geräte nicht ausstecken oder umkonfigurieren.",
      "Möbel und Ausstattung nicht verschieben. Kinder beaufsichtigen; Schäden und Störungen sofort melden."
    ],
    "checkout": "Check-out bis 10:00 Uhr",
    "green": "Energie sparen und CO₂-Emissionen reduzieren",
    "temp": "Richttemperatur in der gesamten Wohnung",
    "schedule": "Zeitprogramm des Warmwasserboilers – ganzjährig",
    "water": "Kein Warmwasser? Rufen Sie sofort den Gastgeber an. Wir können den Boiler auch außerhalb der Zeiten aus der Ferne einschalten und Störungen prüfen. Nicht ausstecken oder Einstellungen ändern.",
    "sections": [
      [
        "Zugang und Aufenthalt",
        "Die Ankunftszeit wird direkt mitgeteilt. Frühe Anreise und spätere Abreise nur nach Absprache. Code nicht weitergeben; Wohnungs- und Haustür schließen und prüfen. Physische Schlüssel sind nur für den Hauseingang. Bei Verlust oder Zugangsproblemen sofort anrufen; Schlösser nicht gewaltsam öffnen. Nachgewiesene, von Gästen verursachte Kosten können berechnet werden. Bewohner respektieren; Gemeinschaftsflächen sauber und frei halten. Die Wohnungstür lässt sich von innen auch ohne Batterien oder Strom öffnen."
      ],
      [
        "Energie und Komfort",
        "Heizung und Klimaanlage werden in der ganzen Wohnung automatisch geregelt. Temperatur manuell mit Bedacht einstellen; während des Betriebs Türen und Fenster schließen, Heizkörper nicht abdecken und Energieverschwendung vermeiden. Zeitprogramme nicht ändern. Die elektrische Leistung ist begrenzt: Föhn, Wasserkocher, Kaffeemaschine, Wärmepumpe und andere leistungsstarke Geräte zeitversetzt verwenden. Der Boiler kann automatisch einschalten."
      ],
      [
        "Smart Home und elektrische Sicherheit",
        "Licht, Schalter und Geräte normal benutzen. Smart-Steckdosen, Thermostate, Router, Steuerzentralen und installierte Geräte nicht ausstecken, versetzen, zurücksetzen oder umkonfigurieren; belegte Steckdosen nicht freimachen. Bei Störungen anrufen, nicht selbst eingreifen. Nur wenn zur Gefahrenabwehr nötig und sicher möglich, die Stromzufuhr über ein normalerweise zugängliches Bedienelement abschalten. Nasse, überhitzte oder beschädigte Geräte nicht berühren."
      ],
      [
        "Küche und Bad",
        "Geschirr und Flächen reinigen, Utensilien zurücklegen, heiße Töpfe nicht ungeschützt abstellen und beim Kochen dabeibleiben. Kein Fett oder Essensreste in Abflüsse. Nur Toilettenpapier ins WC; andere Abfälle in den Mülleimer. Handtücher nur zur Körperpflege, nicht für Make-up, Schuhe oder Flächen."
      ],
      [
        "Wäsche, Einrichtung und Abfall",
        "Saubere Bettwäsche und Handtücher bei Ankunft; bei Aufenthalten über sieben Tagen kostenloser Wechsel nach Absprache. Gegenstände zurücklegen, Möbel und Ausstattung nicht verschieben. Wir entsorgen den Müll: verschlossene Beutel innen am Wohnungseingang abstellen, Durchgang frei halten, nie im Gemeinschaftsbereich."
      ],
      [
        "Balkon und Rauchen",
        "Nur auf dem Balkon rauchen, bei geschlossener Tür und mit Aschenbecher. Keine Asche, Kippen oder Gegenstände hinauswerfen. Kleidung und Handtücher beim Trocknen sichern; nichts aufs Geländer legen. Gäste haften im gesetzlichen Rahmen für Schäden durch herabfallende eigene Gegenstände."
      ],
      [
        "KINDERSICHERHEIT",
        "Die Wohnung liegt im fünften Stock. Kinder stets beaufsichtigen, besonders am Balkon, an Fenstern, Elektrogeräten und heißen Flächen. Nie allein auf den Balkon lassen; nicht auf Geländer, Möbel oder Fensterbänke klettern lassen."
      ],
      [
        "Datenschutz und Identifizierung",
        "OpenDoor informiert Gäste über die außen am Eingang und am Balkon installierten Videogeräte zum Schutz und zur Sicherheit der Unterkunft sowie am Eingang zur Zugangskontrolle. Das Balkongerät erfasst den Balkon und zeichnet keinen Ton auf. Beim Check-in gleicht der Gastgeber persönlich aus der Ferne die anwesenden Gäste mit ihren Ausweisdokumenten ab, auch zur Erfüllung geltender Identifizierungspflichten. Eine automatisierte biometrische Erkennung findet nicht statt. Die Verarbeitung von Bildern und Identifizierungsdaten unterliegt der Verordnung (EU) 2016/679 und dem anwendbaren nationalen Recht, insbesondere den Grundsätzen der Rechtmäßigkeit, Transparenz, Zweckbindung, Datenminimierung und Speicherbegrenzung. Die vollständigen Informationen nach Art. 13 DSGVO einschließlich der Ausübung Ihrer Rechte erhalten Sie beim Gastgeber unter opendoor46020@gmail.com. Diese Kurzmitteilung ersetzt nicht die vollständige Datenschutzerklärung."
      ],
      [
        "Sicherheitsgeräte und Schäden",
        "Sensoren, Alarme und Sicherheitsgeräte nicht berühren, ausstecken, abdecken, entfernen oder manipulieren. Bei Störung anrufen; wir kümmern uns darum. Schäden und Störungen sofort melden, nicht selbst reparieren. Nachgewiesene Kosten für von Gästen verursachte Schäden, Sonderreinigung von Flecken, Ersatz, Reparaturen oder Rauchgeruchsbeseitigung können nach Buchungsbedingungen und geltendem Recht berechnet werden."
      ],
      [
        "Stromausfall",
        "Leistungsstarke Geräte ausschalten. Über die Treppe ins Erdgeschoss (0), dann eine weitere Treppe hinunter; unten befinden sich die Zähler. Den Zähler mit OPENDOOR suchen. Nur bei normaler Überlastung und wenn sicher möglich den Hebel wieder einschalten. Kommt der Strom nicht zurück oder fällt erneut aus, anrufen. Andere Zähler oder Komponenten nicht berühren; bei Wasser, Funken oder Brandgeruch nicht eingreifen."
      ],
      [
        "Wasserleck, WLAN oder Zugang",
        "Bei Wasserleck das Hauptabsperrventil rechts neben dem WC im Bad schließen, sofern sicher erreichbar, und sofort anrufen. Keine Elektrogeräte in Wassernähe benutzen. Beim WLAN Gastnetz prüfen, Router nicht zurücksetzen. Bei Zugangsproblemen anrufen, Schloss nicht gewaltsam öffnen."
      ],
      [
        "Alarm und Notfälle",
        "Bei Feuer, Rauch, Verdacht auf Kohlenmonoxid oder unmittelbarer Gefahr das Gebäude sicher über die Treppe verlassen, nicht den Aufzug benutzen, und 112 anrufen. Bei allen Anliegen zum Aufenthalt sind wir jederzeit erreichbar."
      ],
      [
        "Vor der Abreise",
        "Gegenstände zurücklegen, Geschirr sauber, Handtücher im Bad und Bettwäsche auf den Betten lassen. Geschlossene Müllbeutel innen am Eingang abstellen. Licht, TV und Klimaanlage ausschalten, Smart-Geräte angeschlossen lassen und Programme nicht ändern. Fenster und Balkontür schließen, persönliche Dinge prüfen, Hausschlüssel auf dem Tisch oder am ursprünglichen Platz bei der Gegensprechanlage hinterlassen und Wohnungstür mit Code verriegeln; Verriegelung prüfen. Gefundene Gegenstände versenden wir auf Wunsch auf Ihre Kosten."
      ]
    ],
    "privacy": "IN DEN WOHNRÄUMEN SIND KEINE KAMERAS INSTALLIERT.",
    "clean": "Sie müssen die Wohnung nicht reinigen. Bitte hinterlassen Sie sie einfach in einem respektvollen Zustand.",
    "contact": "OpenDoor-Hilfe – wir sind jederzeit erreichbar",
    "primary": "Erster Kontakt",
    "secondary": "Zweiter Kontakt",
    "emergency": "Notfälle und unmittelbare Gefahr",
    "close": "Wohnungstür mit dem Code verriegeln und Verriegelung prüfen.",
    "waste": "Wir entsorgen den Müll. Verschlossene Beutel innen am Wohnungseingang abstellen und den Durchgang frei halten.",
    "head": [
      "Wichtige Hausregeln",
      "Zugang und Aufenthalt",
      "Nutzung der Wohnung",
      "Sicherheit und Datenschutz",
      "Erste-Hilfe-Set und Notfallbedarf",
      "Hilfe bei Problemen",
      "Check-out",
      "Kontakt und Hilfe"
    ],
    "aidLocation": "Im Schrank am Wohnungseingang finden Sie:",
    "aid": [
      "Erste-Hilfe-Set",
      "Pflaster",
      "Wasserstoffperoxid",
      "Damenbinden"
    ],
    "aidNote": "Verwenden Sie diese Produkte verantwortungsvoll und beachten Sie die Hinweise auf den Verpackungen. Informieren Sie uns, wenn Sie ein Produkt verwenden oder aufbrauchen, damit wir den Vorrat ergänzen können.",
    "aidEmergency": "Bei Fragen sind wir erreichbar. Rufen Sie bei einem medizinischen Notfall die 112 an.",
    "times": [
      "Morgens",
      "Nachmittags",
      "Abends"
    ],
    "greenTitle": "Verantwortungsvolle Gastfreundschaft",
    "quickHelp": "Rufen Sie uns bei Problemen an. Bei einem Notfall oder unmittelbarer Gefahr wählen Sie 112.",
    "key": "Lassen Sie die Hauseingangsschlüssel auf dem Tisch in der Wohnung oder legen Sie sie an ihren ursprünglichen Platz bei der Gegensprechanlage zurück.",
    "services": "Verfügbare Produkte und Dienstleistungen",
    "food": "Kaffee und Wasser sind kostenlos. Andere bereitgestellte Lebensmittel und Verbrauchsprodukte dürfen Sie nutzen, sofern Sie die verbrauchte Menge durch gleichwertige Produkte ersetzen. Wer beispielsweise 1 kg Nudeln verbraucht, ersetzt 1 kg Nudeln. Kostenlose Willkommensprodukte und Erste-Hilfe-Material sind davon ausgenommen.",
    "extras": "Gepäckaufbewahrung ist nach vorheriger Absprache möglich. Bei längeren Aufenthalten können zusätzliche Reinigungen gegen Gebühr vereinbart werden. Essenslieferungen sind erlaubt; nehmen Sie diese persönlich entgegen und gewähren Sie nicht registrierten Personen keinen Zutritt zur Wohnung.",
    "evTitle": "Laden von Elektrofahrzeugen",
    "ev": "Laut unserem Ortsführer befindet sich die Ladestation Plenitude On The Road etwa 100 Meter entfernt, Strada Provinciale 52, 23A, Pegognaga. Prüfen Sie Verfügbarkeit, Preise und Kompatibilität beim Ladeanbieter.",
    "map": "Wegbeschreibung",
    "detTitle": "Rauch- und Kohlenmonoxidmelder",
    "det": "Der kombinierte Rauch- und Kohlenmonoxidmelder (CO) befindet sich am Anfang des Flurs. Nicht berühren, abdecken oder deaktivieren. Bei Alarm sofort mit allen Gästen über die Treppe ins Freie gehen und 112 anrufen. Erst zurückkehren, wenn die Einsatzkräfte Entwarnung geben. Informieren Sie OpenDoor, sobald Sie in Sicherheit sind.",
    "ext": "Der Feuerlöscher befindet sich hinter der Wohnungseingangstür.",
    "address": "Adresse für die Rettungskräfte"
  },
  "fr": {
    "title": "Guide de la maison",
    "intro": "Bienvenue chez OpenDoor. Prenez soin du logement comme de votre propre maison.",
    "quick": [
      "Interdiction de fumer, y compris cigarettes électroniques et IQOS, sauf sur le balcon.",
      "Pas d’animaux domestiques, sous réserve des obligations concernant les animaux d’assistance.",
      "Uniquement les voyageurs enregistrés ; pas de visiteurs, fêtes ou événements.",
      "Heures de tranquillité : 22 h–8 h.",
      "Pas de bougies, d’encens ou de flammes nues hors cuisson normale.",
      "N’utilisez pas plusieurs appareils puissants ensemble ; ne débranchez ni ne reconfigurez les appareils connectés.",
      "Ne déplacez pas le mobilier. Surveillez les enfants et signalez immédiatement pannes et dommages."
    ],
    "checkout": "Départ avant 10 h",
    "green": "Économies d’énergie et réduction des émissions de CO₂",
    "temp": "Température de référence dans tout le logement",
    "schedule": "Programmation du chauffe-eau – toute l’année",
    "water": "Pas d’eau chaude ? Appelez immédiatement le gestionnaire. Nous pouvons activer le chauffe-eau à distance, même hors horaires, et vérifier les pannes. Ne le débranchez pas et ne modifiez pas ses réglages.",
    "sections": [
      [
        "Accès et séjour",
        "Les horaires d’arrivée sont communiqués directement. Arrivée anticipée et départ tardif sur accord préalable. Ne partagez pas le code ; fermez et vérifiez les portes du logement et de l’immeuble. Les clés physiques servent uniquement à l’entrée de l’immeuble. En cas de perte ou de problème, appelez-nous immédiatement, sans forcer la serrure. Les frais justifiés imputables aux voyageurs pourront être facturés. Respectez les résidents et gardez les espaces communs propres et dégagés. La porte du logement peut être ouverte de l’intérieur même sans piles ni alimentation électrique."
      ],
      [
        "Énergie et confort",
        "Chauffage et climatisation sont gérés automatiquement dans tout le logement. Réglez la température manuellement avec bon sens ; fermez portes et fenêtres pendant le fonctionnement, ne couvrez pas les radiateurs et évitez le gaspillage. Ne modifiez pas les programmes. La puissance électrique est limitée : utilisez séparément sèche-cheveux, bouilloire, machine à café, pompe à chaleur et autres appareils puissants. Le chauffe-eau peut démarrer automatiquement."
      ],
      [
        "Domotique et sécurité électrique",
        "Utilisez normalement éclairage, interrupteurs et appareils. Ne débranchez, déplacez, réinitialisez ni reconfigurez prises connectées, thermostats, routeur, centrales et appareils installés ; ne libérez pas leurs prises. En cas de panne, appelez-nous sans intervenir. Uniquement pour éviter un danger et si cela est sans risque, coupez l’alimentation via une commande normalement accessible. Ne touchez pas les appareils mouillés, surchauffés ou endommagés."
      ],
      [
        "Cuisine et salle de bains",
        "Nettoyez vaisselle et surfaces, rangez les ustensiles, protégez les surfaces des casseroles chaudes et surveillez la cuisson. Ne versez ni graisse ni restes dans les canalisations. Uniquement du papier toilette dans les WC ; autres déchets dans les poubelles. Serviettes réservées à l’hygiène personnelle, pas au maquillage, aux chaussures ou aux surfaces."
      ],
      [
        "Linge, mobilier et déchets",
        "Linge et serviettes propres à l’arrivée ; changement gratuit pour les séjours de plus de sept jours, sur accord. Rangez les objets et ne déplacez pas meubles ou équipements. Nous collectons les déchets : laissez les sacs bien fermés à l’intérieur de l’entrée sans bloquer le passage, jamais dans les parties communes."
      ],
      [
        "Balcon et tabac",
        "Fumez uniquement sur le balcon, porte fermée, avec un cendrier. Ne jetez ni cendres, mégots ni objets dehors. Fixez bien vêtements et serviettes à sécher ; ne posez rien sur la rambarde. Les voyageurs répondent des dommages causés par la chute de leurs affaires dans les limites légales."
      ],
      [
        "SÉCURITÉ DES ENFANTS",
        "Le logement est au cinquième étage. Surveillez toujours les enfants, notamment près du balcon, des fenêtres, des appareils électriques et des surfaces chaudes. Ne les laissez jamais seuls sur le balcon ni grimper aux rambardes, meubles ou rebords de fenêtres."
      ],
      [
        "Confidentialité et identification",
        "OpenDoor informe les voyageurs de la présence de dispositifs vidéo extérieurs à l’entrée et sur le balcon, destinés à la sécurité et à la protection du logement et, à l’entrée, à la vérification des accès. Le dispositif du balcon filme le balcon et n’enregistre pas le son. À l’arrivée, le gestionnaire vérifie personnellement à distance la correspondance entre chaque voyageur présent et sa pièce d’identité, notamment pour respecter les obligations d’identification applicables. Aucune reconnaissance biométrique automatisée n’est effectuée. Le traitement des images et des données d’identification est soumis au règlement (UE) 2016/679 et au droit national applicable, notamment aux principes de licéité, transparence, limitation des finalités, minimisation et limitation de la conservation. Pour obtenir les informations complètes prévues à l’article 13 du RGPD, notamment les modalités d’exercice de vos droits, contactez le gestionnaire à opendoor46020@gmail.com. Ce résumé ne remplace pas la notice complète."
      ],
      [
        "Dispositifs de sécurité et dommages",
        "Ne touchez, débranchez, couvrez, retirez ni manipulez capteurs, alarmes et dispositifs de sécurité. En cas de panne, appelez-nous : nous interviendrons. Signalez immédiatement dommages et pannes, sans réparer vous-même. Les frais justifiés de dommages imputables aux voyageurs, traitement exceptionnel des taches, remplacement, réparation ou élimination des odeurs de fumée pourront être facturés selon les conditions de réservation et la loi."
      ],
      [
        "Coupure électrique",
        "Éteignez les appareils puissants. Descendez par l’escalier au rez-de-chaussée (0), puis descendez encore une volée : les compteurs sont en bas. Repérez celui marqué OPENDOOR. Uniquement en cas de surcharge normale et sans risque, réenclenchez son levier. Si le courant ne revient pas ou disjoncte à nouveau, appelez-nous. Ne touchez pas les autres compteurs ou composants ; n’intervenez pas en présence d’eau, d’étincelles ou d’odeur de brûlé."
      ],
      [
        "Fuite d’eau, Wi-Fi ou accès",
        "En cas de fuite, fermez la vanne d’arrêt générale de l’eau, située à droite des WC dans la salle de bains si elle est accessible sans risque et appelez-nous immédiatement. N’utilisez pas d’appareils électriques près de l’eau. Vérifiez le réseau Wi-Fi invités sans réinitialiser le routeur. Pour l’accès, appelez-nous sans forcer la serrure."
      ],
      [
        "Alarmes et urgences",
        "En cas d’incendie, fumée, suspicion de monoxyde de carbone ou danger immédiat, sortez en sécurité par les escaliers, pas l’ascenseur, et appelez le 112. Pour tout problème lié au séjour, nous sommes toujours disponibles."
      ],
      [
        "Avant le départ",
        "Rangez les objets ; laissez la vaisselle propre, les serviettes dans la salle de bains et le linge sur les lits. Laissez les sacs fermés à l’intérieur de l’entrée. Éteignez lumières, TV et climatisation sans débrancher les appareils connectés ni modifier les programmes. Fermez fenêtres et balcon, vérifiez vos affaires, laissez les clés de l’immeuble sur la table ou à leur emplacement d’origine près de l’interphone et verrouillez la porte avec le code ; vérifiez le verrouillage. Les objets retrouvés peuvent être expédiés à votre demande et à vos frais."
      ]
    ],
    "privacy": "AUCUNE CAMÉRA N’EST INSTALLÉE À L’INTÉRIEUR DES ESPACES HABITABLES.",
    "clean": "Il n’est pas nécessaire de faire le ménage du logement. Laissez-le simplement dans un état respectueux.",
    "contact": "Assistance OpenDoor – toujours à votre disposition",
    "primary": "Contact principal",
    "secondary": "Contact secondaire",
    "emergency": "Urgences et danger immédiat",
    "close": "Verrouillez la porte du logement avec le code et vérifiez le verrouillage.",
    "waste": "Nous collectons les déchets. Laissez les sacs fermés à l’intérieur de l’entrée, sans bloquer le passage.",
    "head": [
      "Règles essentielles",
      "Accès et séjour",
      "Utilisation du logement",
      "Sécurité et confidentialité",
      "Trousse de secours et produits de première nécessité",
      "En cas de problème",
      "Départ",
      "Contacts et assistance"
    ],
    "aidLocation": "Dans le placard à l’entrée du logement, vous trouverez :",
    "aid": [
      "Trousse de premiers secours",
      "Pansements adhésifs",
      "Eau oxygénée (peroxyde d’hydrogène)",
      "Serviettes hygiéniques"
    ],
    "aidNote": "Utilisez ces produits de manière responsable en suivant les indications des emballages. Prévenez-nous si vous utilisez ou épuisez un produit afin que nous puissions le remplacer.",
    "aidEmergency": "Nous sommes à votre disposition. En cas d’urgence médicale, appelez le 112.",
    "times": [
      "Matin",
      "Après-midi",
      "Soir"
    ],
    "greenTitle": "Hospitalité responsable",
    "quickHelp": "Appelez-nous en cas de problème. En cas d’urgence ou de danger immédiat, appelez le 112.",
    "key": "Laissez les clés de l’entrée de l’immeuble sur la table du logement ou remettez-les à leur emplacement d’origine près de l’interphone.",
    "services": "Produits et services à disposition",
    "food": "Le café et l’eau sont offerts. Les autres produits alimentaires et de consommation courante mis à disposition peuvent être utilisés à condition de remplacer les quantités consommées par des produits équivalents. Par exemple, remplacez 1 kg de pâtes si vous en utilisez 1 kg. Cette règle ne concerne pas les produits offerts ni le matériel de premiers secours.",
    "extras": "La consigne de bagages est possible sur accord préalable. Pour les longs séjours, un ménage supplémentaire payant peut être convenu. Les livraisons de repas sont autorisées : récupérez-les personnellement, dans le respect de l’immeuble, sans laisser entrer de personnes non enregistrées dans le logement.",
    "evTitle": "Recharge des véhicules électriques",
    "ev": "Selon notre guide local, la borne Plenitude On The Road se trouve à environ 100 mètres, Strada Provinciale 52, 23A, Pegognaga. Vérifiez la disponibilité, les tarifs et la compatibilité auprès de l’opérateur.",
    "map": "Itinéraire",
    "detTitle": "Détecteur de fumée et de monoxyde de carbone",
    "det": "Le détecteur combiné de fumée et de monoxyde de carbone (CO) se trouve au début du couloir. Ne le touchez, couvrez ni désactivez. En cas d’alarme, sortez immédiatement avec tous les voyageurs par les escaliers et appelez le 112. Ne rentrez pas avant l’autorisation des secours. Prévenez OpenDoor une fois en sécurité.",
    "ext": "L’extincteur se trouve derrière la porte d’entrée du logement.",
    "address": "Adresse à communiquer aux secours"
  },
  "nl": {
    "title": "Huishandleiding",
    "intro": "Welkom bij OpenDoor. Zorg voor het appartement zoals voor uw eigen huis.",
    "quick": [
      "Roken, ook e-sigaretten en IQOS, uitsluitend op het balkon.",
      "Geen huisdieren, behoudens toepasselijke verplichtingen voor assistentiedieren.",
      "Alleen geregistreerde gasten; geen bezoekers, feesten of evenementen.",
      "Rusttijd: 22:00–08:00.",
      "Geen kaarsen, wierook of open vuur buiten normaal koken.",
      "Gebruik niet meerdere krachtige apparaten tegelijk; koppel slimme apparaten niet los en wijzig hun instellingen niet.",
      "Verplaats geen meubels of apparatuur. Houd toezicht op kinderen en meld schade of storingen direct."
    ],
    "checkout": "Uitchecken uiterlijk 10:00",
    "green": "Energie besparen en CO₂-uitstoot verminderen",
    "temp": "Referentietemperatuur in het hele appartement",
    "schedule": "Programma van de warmwaterboiler – het hele jaar",
    "water": "Geen warm water? Bel direct de host. Wij kunnen de boiler op afstand inschakelen, ook buiten de uren, en storingen controleren. Trek de stekker niet uit en wijzig geen instellingen.",
    "sections": [
      [
        "Toegang en verblijf",
        "Aankomsttijden worden rechtstreeks meegedeeld. Eerder aankomen en later vertrekken alleen na overleg. Deel de code niet; sluit en controleer de woning- en gebouwdeur. Fysieke sleutels zijn alleen voor de ingang van het gebouw. Bel direct bij verlies of toegangsproblemen; forceer geen sloten. Aantoonbare kosten veroorzaakt door gasten kunnen worden doorberekend. Respecteer bewoners en houd gemeenschappelijke ruimten schoon en vrij. De woningdeur kan van binnenuit worden geopend, ook zonder batterijen of stroom."
      ],
      [
        "Energie en comfort",
        "Verwarming en airconditioning worden in het hele appartement automatisch geregeld. Pas de temperatuur handmatig verstandig aan; houd deuren en ramen gesloten tijdens gebruik, bedek radiatoren niet en voorkom verspilling. Wijzig geen programma’s. Het elektrische vermogen is beperkt: gebruik föhn, waterkoker, koffiezetapparaat, warmtepomp en andere krachtige apparaten op verschillende momenten. De boiler kan automatisch inschakelen."
      ],
      [
        "Smart home en elektrische veiligheid",
        "Gebruik verlichting, schakelaars en apparaten normaal. Trek slimme stekkers, thermostaten, router, hubs en geïnstalleerde apparatuur niet los; verplaats, reset of herconfigureer ze niet en maak hun stopcontacten niet vrij. Bel bij storing en grijp niet zelf in. Schakel alleen om gevaar te voorkomen en als dat veilig kan de voeding uit via een normaal toegankelijk bedieningspunt. Raak natte, oververhitte of beschadigde apparaten niet aan."
      ],
      [
        "Keuken en badkamer",
        "Maak vaat en oppervlakken schoon, leg keukengerei terug, bescherm oppervlakken tegen hete pannen en houd toezicht tijdens het koken. Geen vet of etensresten in de afvoer. Alleen toiletpapier in het toilet; ander afval in de bakken. Handdoeken alleen voor persoonlijke hygiëne, niet voor make-up, schoenen of oppervlakken."
      ],
      [
        "Linnengoed, meubels en afval",
        "Schoon linnengoed en handdoeken bij aankomst; gratis wissel bij verblijf langer dan zeven dagen, in overleg. Leg spullen terug en verplaats geen meubels of apparatuur. Wij halen afval op: zet gesloten zakken binnen bij de ingang zonder doorgang te blokkeren, nooit in gemeenschappelijke ruimten."
      ],
      [
        "Balkon en roken",
        "Rook alleen op het balkon met gesloten deur en asbak. Gooi geen as, peuken of voorwerpen naar buiten. Zet drogende kleding en handdoeken stevig vast; leg niets op de reling. Gasten zijn binnen wettelijke grenzen verantwoordelijk voor schade door hun vallende spullen."
      ],
      [
        "VEILIGHEID VAN KINDEREN",
        "Het appartement ligt op de vijfde verdieping. Houd altijd toezicht op kinderen, vooral bij het balkon, ramen, elektrische apparaten en hete oppervlakken. Laat hen nooit alleen op het balkon en laat hen niet op relingen, meubels of vensterbanken klimmen."
      ],
      [
        "Privacy en identificatie",
        "OpenDoor informeert gasten over de videoapparaten buiten bij de ingang en op het balkon, bedoeld voor beveiliging en bescherming van het verblijf en bij de ingang voor toegangscontrole. Het balkonapparaat filmt het balkon en neemt geen geluid op. Bij aankomst controleert de host persoonlijk op afstand of iedere aanwezige gast overeenkomt met het identiteitsdocument, mede ter naleving van toepasselijke identificatieverplichtingen. Er vindt geen geautomatiseerde biometrische herkenning plaats. De verwerking van beelden en identificatiegegevens valt onder Verordening (EU) 2016/679 en het toepasselijke nationale recht, waaronder rechtmatigheid, transparantie, doelbinding, minimale gegevensverwerking en opslagbeperking. Neem voor de volledige informatie volgens artikel 13 AVG, inclusief de uitoefening van uw rechten, contact op met de host via opendoor46020@gmail.com. Deze samenvatting vervangt de volledige privacyverklaring niet."
      ],
      [
        "Veiligheidsapparaten en schade",
        "Raak sensoren, alarmen en veiligheidsapparaten niet aan; koppel ze niet los, bedek, verwijder of manipuleer ze niet. Bel bij storing; wij grijpen in. Meld schade en defecten direct en repareer niets zelf. Aantoonbare kosten voor door gasten veroorzaakte schade, bijzondere vlekbehandeling, vervanging, reparatie of rookgeurverwijdering kunnen volgens boekingsvoorwaarden en wetgeving worden doorberekend."
      ],
      [
        "Stroomuitval",
        "Schakel krachtige apparaten uit. Neem de trap naar de begane grond (0), dan nog een trap omlaag; onderaan staan de meters. Zoek OPENDOOR. Zet alleen bij normale overbelasting en als het veilig is de hendel terug. Bel ons als stroom niet terugkomt of opnieuw uitvalt. Raak andere meters of onderdelen niet aan; grijp niet in bij water, vonken of brandlucht."
      ],
      [
        "Waterlek, wifi of toegang",
        "Sluit bij een lek de hoofdafsluitkraan rechts naast het toilet in de badkamer indien veilig bereikbaar en bel direct. Gebruik geen elektrische apparaten nabij water. Controleer bij wifi het gastennetwerk zonder de router te resetten. Bel bij toegangsproblemen, forceer het slot niet."
      ],
      [
        "Alarmen en noodsituaties",
        "Verlaat bij brand, rook, vermoedelijke koolmonoxide of onmiddellijk gevaar het appartement veilig via de trap, niet de lift, en bel 112. Voor ieder verblijfsprobleem zijn wij altijd bereikbaar."
      ],
      [
        "Voor vertrek",
        "Leg spullen terug, laat vaat schoon, handdoeken in de badkamer en beddengoed op de bedden. Laat gesloten afvalzakken binnen bij de ingang. Zet licht, tv en airco uit zonder slimme apparaten los te koppelen of programma’s te wijzigen. Sluit ramen en balkondeur, controleer uw spullen, laat de gebouwsleutels op tafel of op hun oorspronkelijke plek bij de intercom achter en vergrendel de woningdeur met de code; controleer de vergrendeling. Gevonden spullen kunnen op verzoek op uw kosten worden verzonden."
      ]
    ],
    "privacy": "BINNEN DE WOONRUIMTEN ZIJN GEEN CAMERA’S GEÏNSTALLEERD.",
    "clean": "U hoeft het appartement niet schoon te maken. Laat het eenvoudigweg in een respectvolle staat achter.",
    "contact": "OpenDoor-hulp – wij zijn altijd bereikbaar",
    "primary": "Eerste contact",
    "secondary": "Tweede contact",
    "emergency": "Noodsituaties en onmiddellijk gevaar",
    "close": "Vergrendel de woningdeur met de code en controleer de vergrendeling.",
    "waste": "Wij halen het afval op. Laat gesloten zakken binnen bij de ingang zonder de doorgang te blokkeren.",
    "head": [
      "Belangrijkste huisregels",
      "Toegang en verblijf",
      "Gebruik van het appartement",
      "Veiligheid en privacy",
      "EHBO-set en noodbenodigdheden",
      "Hulp bij problemen",
      "Uitchecken",
      "Contact en hulp"
    ],
    "aidLocation": "In de kast bij de ingang van het appartement vindt u:",
    "aid": [
      "EHBO-set",
      "Pleisters",
      "Waterstofperoxide",
      "Maandverband"
    ],
    "aidNote": "Gebruik deze producten verantwoord en volg de aanwijzingen op de verpakking. Laat het ons weten als u een product gebruikt of opmaakt, zodat wij de voorraad kunnen aanvullen.",
    "aidEmergency": "Wij staan voor u klaar. Bel bij een medisch noodgeval 112.",
    "times": [
      "Ochtend",
      "Middag",
      "Avond"
    ],
    "greenTitle": "Verantwoorde gastvrijheid",
    "quickHelp": "Bel ons bij problemen. Bel bij een noodsituatie of onmiddellijk gevaar 112.",
    "key": "Laat de sleutels van de hoofdingang van het gebouw op de tafel in het appartement liggen of leg ze terug op hun oorspronkelijke plek bij de intercom.",
    "services": "Beschikbare producten en diensten",
    "food": "Koffie en water zijn gratis. Andere aangeboden voedingsmiddelen en gebruiksproducten mogen worden gebruikt als u de verbruikte hoeveelheid vervangt door gelijkwaardige producten. Vervang bijvoorbeeld 1 kg pasta als u 1 kg gebruikt. Dit geldt niet voor gratis welkomstproducten en EHBO-materiaal.",
    "extras": "Bagageopslag is mogelijk na voorafgaand overleg. Bij langere verblijven kunt u tegen betaling extra schoonmaak afspreken. Maaltijdbezorging is toegestaan; neem de bestelling persoonlijk aan met respect voor het gebouw en laat geen niet-geregistreerde personen in het appartement binnen.",
    "evTitle": "Elektrische voertuigen opladen",
    "ev": "Volgens onze lokale gids ligt het laadstation Plenitude On The Road op ongeveer 100 meter afstand, Strada Provinciale 52, 23A, Pegognaga. Controleer beschikbaarheid, tarieven en compatibiliteit bij de laadprovider.",
    "map": "Routebeschrijving",
    "detTitle": "Rook- en koolmonoxidemelder",
    "det": "De gecombineerde rook- en koolmonoxidemelder (CO) bevindt zich aan het begin van de gang. Raak hem niet aan, bedek hem niet en schakel hem niet uit. Ga bij alarm onmiddellijk met alle gasten via de trap naar buiten en bel 112. Ga pas terug naar binnen als de hulpdiensten bevestigen dat het veilig is. Informeer OpenDoor zodra u veilig bent.",
    "ext": "De brandblusser bevindt zich achter de voordeur van het appartement.",
    "address": "Adres voor de hulpdiensten"
  },
  "pl": {
    "title": "Poradnik gościa",
    "intro": "Witamy w OpenDoor. Prosimy dbać o apartament jak o własny dom.",
    "quick": [
      "Palenie, także e-papierosów i IQOS, tylko na balkonie.",
      "Zakaz wprowadzania zwierząt domowych z uwzględnieniem przepisów dotyczących zwierząt asystujących.",
      "Tylko zarejestrowani goście; bez odwiedzających, imprez i wydarzeń.",
      "Cisza nocna: 22:00–08:00.",
      "Zakaz świec, kadzideł i otwartego ognia poza normalnym gotowaniem.",
      "Nie używaj kilku urządzeń o dużej mocy jednocześnie; nie odłączaj ani nie zmieniaj konfiguracji urządzeń smart.",
      "Nie przestawiaj wyposażenia. Nadzoruj dzieci i natychmiast zgłaszaj usterki oraz szkody."
    ],
    "checkout": "Wymeldowanie do 10:00",
    "green": "Oszczędzanie energii i ograniczanie emisji CO₂",
    "temp": "Temperatura referencyjna w całym apartamencie",
    "schedule": "Harmonogram podgrzewacza wody – przez cały rok",
    "water": "Brak ciepłej wody? Natychmiast zadzwoń do gospodarza. Możemy zdalnie uruchomić podgrzewacz także poza harmonogramem i sprawdzić usterki. Nie odłączaj urządzenia ani nie zmieniaj ustawień.",
    "sections": [
      [
        "Dostęp i pobyt",
        "Godziny przyjazdu przekazujemy bezpośrednio. Wcześniejszy przyjazd i późniejszy wyjazd po uzgodnieniu. Nie udostępniaj kodu; zamykaj i sprawdzaj drzwi apartamentu i budynku. Fizyczne klucze służą tylko do wejścia do budynku. W razie zgubienia lub problemu z dostępem zadzwoń natychmiast; nie otwieraj zamków siłą. Udokumentowane koszty zawinione przez gości mogą zostać naliczone. Szanuj mieszkańców, utrzymuj czystość i drożność części wspólnych. Drzwi apartamentu można otworzyć od wewnątrz nawet bez baterii lub zasilania."
      ],
      [
        "Energia i komfort",
        "Ogrzewanie i klimatyzacja są sterowane automatycznie w całym apartamencie. Reguluj temperaturę ręcznie rozsądnie; podczas pracy zamykaj okna i drzwi, nie zasłaniaj grzejników i unikaj marnowania energii. Nie zmieniaj harmonogramów. Moc elektryczna jest ograniczona: używaj suszarki, czajnika, ekspresu, pompy ciepła i innych urządzeń o dużej mocy w różnych porach. Podgrzewacz może włączać się automatycznie."
      ],
      [
        "Smart home i bezpieczeństwo elektryczne",
        "Korzystaj normalnie z oświetlenia, włączników i urządzeń. Nie odłączaj, nie przestawiaj, nie resetuj ani nie zmieniaj konfiguracji inteligentnych gniazdek, termostatów, routera, central i urządzeń; nie zwalniaj zajętych przez nie gniazd. W razie usterki zadzwoń, nie interweniuj samodzielnie. Tylko gdy konieczne dla uniknięcia zagrożenia i bezpieczne, odłącz zasilanie za pomocą normalnie dostępnego elementu sterującego. Nie dotykaj mokrych, przegrzanych ani uszkodzonych urządzeń."
      ],
      [
        "Kuchnia i łazienka",
        "Umyj naczynia i powierzchnie, odłóż przybory, chroń blaty przed gorącymi garnkami i pilnuj gotowania. Nie wlewaj tłuszczu ani resztek do odpływów. Do WC tylko papier toaletowy; pozostałe odpady do koszy. Ręczniki wyłącznie do higieny osobistej, nie do makijażu, butów lub powierzchni."
      ],
      [
        "Pościel, wyposażenie i odpady",
        "Czysta pościel i ręczniki na przyjazd; bezpłatna wymiana przy pobytach powyżej siedmiu dni po uzgodnieniu. Odkładaj przedmioty i nie przestawiaj mebli ani sprzętu. Odpady odbieramy my: zostaw szczelnie zamknięte worki wewnątrz przy wejściu, bez blokowania przejścia, nigdy w częściach wspólnych."
      ],
      [
        "Balkon i palenie",
        "Pal wyłącznie na balkonie przy zamkniętych drzwiach, używając popielniczki. Nie wyrzucaj popiołu, niedopałków ani przedmiotów. Zabezpiecz suszone ubrania i ręczniki; nie kładź nic na balustradzie. Goście odpowiadają w granicach prawa za szkody spowodowane upadkiem ich rzeczy."
      ],
      [
        "BEZPIECZEŃSTWO DZIECI",
        "Apartament znajduje się na piątym piętrze. Zawsze nadzoruj dzieci, szczególnie przy balkonie, oknach, urządzeniach elektrycznych i gorących powierzchniach. Nie zostawiaj ich samych na balkonie i nie pozwalaj wspinać się na balustrady, meble lub parapety."
      ],
      [
        "Prywatność i identyfikacja",
        "OpenDoor informuje gości o urządzeniach wideo zainstalowanych na zewnątrz przy wejściu i na balkonie w celu ochrony i bezpieczeństwa obiektu, a przy wejściu również kontroli dostępu. Urządzenie na balkonie obejmuje balkon i nie rejestruje dźwięku. Przy zameldowaniu gospodarz osobiście zdalnie weryfikuje zgodność tożsamości każdego obecnego gościa z dokumentem tożsamości, również w celu realizacji obowiązków identyfikacyjnych. Nie stosuje się automatycznego rozpoznawania biometrycznego. Przetwarzanie obrazu i danych identyfikacyjnych podlega rozporządzeniu (UE) 2016/679 i właściwemu prawu krajowemu, w tym zasadom zgodności z prawem, przejrzystości, ograniczenia celu, minimalizacji danych i ograniczenia przechowywania. W celu uzyskania pełnych informacji wymaganych przez art. 13 RODO, w tym o wykonywaniu praw, skontaktuj się z gospodarzem: opendoor46020@gmail.com. Niniejsze podsumowanie nie zastępuje pełnej informacji o prywatności."
      ],
      [
        "Urządzenia bezpieczeństwa i szkody",
        "Nie dotykaj, nie odłączaj, nie zakrywaj, nie usuwaj ani nie manipuluj czujnikami, alarmami i urządzeniami bezpieczeństwa. Przy usterce zadzwoń; zajmiemy się tym. Natychmiast zgłaszaj szkody i usterki; nie naprawiaj samodzielnie. Udokumentowane koszty szkód zawinionych przez gości, specjalnego usuwania plam, wymiany, napraw i usuwania zapachu dymu mogą być naliczone zgodnie z warunkami rezerwacji i prawem."
      ],
      [
        "Brak prądu",
        "Wyłącz urządzenia o dużej mocy. Zejdź schodami na parter (0), następnie jeszcze jeden bieg schodów w dół; na końcu znajdują się liczniki. Znajdź OPENDOOR. Tylko przy zwykłym przeciążeniu i gdy jest to bezpieczne, przestaw dźwignię licznika. Jeżeli prąd nie wróci lub znowu zaniknie, zadzwoń. Nie dotykaj innych liczników ani elementów; nie interweniuj przy wodzie, iskrach lub zapachu spalenizny."
      ],
      [
        "Wyciek wody, Wi-Fi lub dostęp",
        "Przy wycieku zamknij główny zawór odcinający wodę po prawej stronie WC w łazience, jeśli dostęp jest bezpieczny, i natychmiast zadzwoń. Nie używaj urządzeń elektrycznych w pobliżu wody. Sprawdź sieć Wi-Fi dla gości bez resetowania routera. Przy problemach z dostępem zadzwoń, nie otwieraj zamka siłą."
      ],
      [
        "Alarmy i sytuacje awaryjne",
        "W razie pożaru, dymu, podejrzenia tlenku węgla lub bezpośredniego zagrożenia wyjdź bezpiecznie schodami, nie windą, i zadzwoń pod 112. W każdej sprawie dotyczącej pobytu jesteśmy zawsze dostępni."
      ],
      [
        "Przed wyjazdem",
        "Odłóż przedmioty, zostaw czyste naczynia, ręczniki w łazience i pościel na łóżkach. Zamknięte worki zostaw wewnątrz przy wejściu. Wyłącz światła, telewizor i klimatyzację bez odłączania urządzeń smart i zmiany programów. Zamknij okna i balkon, sprawdź rzeczy osobiste, zostaw klucze do budynku na stole lub w pierwotnym miejscu przy domofonie i zamknij drzwi apartamentu kodem; sprawdź blokadę. Znalezione rzeczy możemy wysłać na życzenie na Twój koszt."
      ]
    ],
    "privacy": "WEWNĄTRZ POMIESZCZEŃ MIESZKALNYCH NIE MA ZAINSTALOWANYCH KAMER.",
    "clean": "Nie trzeba sprzątać apartamentu. Prosimy jedynie pozostawić go w odpowiednim stanie.",
    "contact": "Pomoc OpenDoor – jesteśmy zawsze dostępni",
    "primary": "Kontakt główny",
    "secondary": "Kontakt dodatkowy",
    "emergency": "Sytuacje awaryjne i bezpośrednie zagrożenie",
    "close": "Zamknij drzwi apartamentu kodem i sprawdź blokadę.",
    "waste": "Odbieramy odpady. Zostaw zamknięte worki wewnątrz przy wejściu, nie blokując przejścia.",
    "head": [
      "Najważniejsze zasady",
      "Dostęp i pobyt",
      "Korzystanie z apartamentu",
      "Bezpieczeństwo i prywatność",
      "Apteczka i artykuły pierwszej potrzeby",
      "Pomoc w razie problemów",
      "Wymeldowanie",
      "Kontakt i pomoc"
    ],
    "aidLocation": "W szafce przy wejściu do apartamentu znajdziesz:",
    "aid": [
      "Apteczkę pierwszej pomocy",
      "Plastry opatrunkowe",
      "Wodę utlenioną (nadtlenek wodoru)",
      "Podpaski higieniczne"
    ],
    "aidNote": "Używaj tych produktów odpowiedzialnie i zgodnie z instrukcjami na opakowaniach. Daj nam znać, jeśli skorzystasz z produktu lub go zużyjesz, abyśmy mogli uzupełnić zapasy.",
    "aidEmergency": "Jesteśmy do dyspozycji. W nagłym przypadku medycznym zadzwoń pod 112.",
    "times": [
      "Rano",
      "Po południu",
      "Wieczorem"
    ],
    "greenTitle": "Odpowiedzialna gościnność",
    "quickHelp": "Zadzwoń do nas w razie problemu. W nagłym przypadku lub przy bezpośrednim zagrożeniu zadzwoń pod 112.",
    "key": "Zostaw klucze do głównego wejścia budynku na stole w apartamencie lub odłóż je na pierwotne miejsce przy domofonie.",
    "services": "Dostępne produkty i usługi",
    "food": "Kawa i woda są bezpłatne. Z pozostałych udostępnionych produktów spożywczych i codziennego użytku można korzystać pod warunkiem uzupełnienia zużytej ilości równoważnymi produktami. Na przykład zużycie 1 kg makaronu oznacza uzupełnienie 1 kg makaronu. Nie dotyczy to bezpłatnych produktów powitalnych ani artykułów pierwszej pomocy.",
    "extras": "Przechowanie bagażu jest możliwe po wcześniejszym uzgodnieniu. Przy dłuższych pobytach można uzgodnić dodatkowe płatne sprzątanie. Dostawy jedzenia są dozwolone; odbieraj je osobiście, szanując mieszkańców i nie wpuszczając niezarejestrowanych osób do apartamentu.",
    "evTitle": "Ładowanie pojazdów elektrycznych",
    "ev": "Według naszego lokalnego przewodnika stacja Plenitude On The Road znajduje się około 100 m od apartamentu, Strada Provinciale 52, 23A, Pegognaga. Sprawdź dostępność, ceny i kompatybilność u operatora.",
    "map": "Wskazówki dojazdu",
    "detTitle": "Czujnik dymu i tlenku węgla",
    "det": "Połączony czujnik dymu i tlenku węgla (CO) znajduje się na początku korytarza. Nie dotykaj go, nie zakrywaj ani nie wyłączaj. W razie alarmu natychmiast wyjdź na zewnątrz ze wszystkimi gośćmi po schodach i zadzwoń pod 112. Nie wracaj, dopóki służby nie potwierdzą bezpieczeństwa. Powiadom OpenDoor po znalezieniu się w bezpiecznym miejscu.",
    "ext": "Gaśnica znajduje się za drzwiami wejściowymi apartamentu.",
    "address": "Adres dla służb ratunkowych"
  },
  "ro": {
    "title": "Ghidul locuinței",
    "intro": "Bun venit la OpenDoor. Aveți grijă de apartament ca de propria locuință.",
    "quick": [
      "Fumatul, inclusiv țigările electronice și IQOS, doar pe balcon.",
      "Animalele de companie nu sunt admise, cu respectarea obligațiilor aplicabile animalelor de asistență.",
      "Doar oaspeții înregistrați; fără vizitatori, petreceri sau evenimente.",
      "Ore de liniște: 22:00–08:00.",
      "Fără lumânări, tămâie sau flăcări deschise în afara gătitului normal.",
      "Nu folosiți simultan mai multe aparate puternice; nu deconectați și nu reconfigurați dispozitivele inteligente.",
      "Nu mutați mobilierul sau echipamentele. Supravegheați copiii și anunțați imediat daunele sau defecțiunile."
    ],
    "checkout": "Check-out până la 10:00",
    "green": "Economisirea energiei și reducerea emisiilor de CO₂",
    "temp": "Temperatura de referință în întregul apartament",
    "schedule": "Programul boilerului de apă caldă – tot anul",
    "water": "Nu aveți apă caldă? Sunați imediat gazda. Putem porni boilerul de la distanță, chiar și în afara programului, și verifica defecțiunile. Nu îl deconectați și nu modificați setările.",
    "sections": [
      [
        "Acces și sejur",
        "Orele de sosire sunt comunicate direct. Sosirea devreme și plecarea târzie doar cu acord prealabil. Nu divulgați codul; închideți și verificați ușile apartamentului și clădirii. Cheile fizice sunt doar pentru intrarea în clădire. Dacă le pierdeți sau aveți probleme, sunați imediat; nu forțați încuietorile. Costurile documentate imputabile oaspeților pot fi facturate. Respectați locatarii și păstrați spațiile comune curate și libere. Ușa apartamentului se poate deschide din interior chiar și fără baterii sau alimentare electrică."
      ],
      [
        "Energie și confort",
        "Încălzirea și climatizarea sunt gestionate automat în întregul apartament. Reglați manual temperatura cu bun-simț; țineți ușile și ferestrele închise în timpul funcționării, nu acoperiți caloriferele și evitați risipa. Nu modificați programările. Puterea electrică este limitată: folosiți uscătorul de păr, fierbătorul, aparatul de cafea, pompa de căldură și alte aparate puternice în momente diferite. Boilerul poate porni automat."
      ],
      [
        "Casă inteligentă și siguranță electrică",
        "Folosiți normal luminile, întrerupătoarele și aparatele. Nu deconectați, mutați, resetați sau reconfigurați prizele inteligente, termostatele, routerul, centralele de control și dispozitivele instalate; nu eliberați prizele ocupate de acestea. La defecțiuni sunați-ne, nu interveniți singuri. Doar dacă este necesar pentru a evita un pericol și dacă se poate în siguranță, întrerupeți alimentarea folosind o comandă accesibilă în mod normal. Nu atingeți aparate ude, supraîncălzite sau deteriorate."
      ],
      [
        "Bucătărie și baie",
        "Curățați vasele și suprafețele, puneți ustensilele la loc, protejați suprafețele de vasele fierbinți și supravegheați gătitul. Nu aruncați grăsimi sau resturi în scurgeri. În WC doar hârtie igienică; alte deșeuri în coșuri. Prosoapele sunt pentru igiena personală, nu pentru machiaj, încălțăminte sau suprafețe."
      ],
      [
        "Lenjerie, mobilier și deșeuri",
        "Lenjerie și prosoape curate la sosire; schimb gratuit pentru sejururi de peste șapte zile, de comun acord. Puneți lucrurile la loc și nu mutați mobilierul sau echipamentele. Noi colectăm deșeurile: lăsați sacii bine închiși în interior, lângă intrare, fără a bloca trecerea, niciodată în spațiile comune."
      ],
      [
        "Balcon și fumat",
        "Fumați doar pe balcon, cu ușa închisă și folosind scrumiera. Nu aruncați cenușă, mucuri sau obiecte afară. Fixați bine hainele și prosoapele puse la uscat; nu așezați obiecte pe balustradă. Oaspeții răspund, în limitele legii, pentru daunele cauzate de căderea obiectelor proprii."
      ],
      [
        "SIGURANȚA COPIILOR",
        "Apartamentul se află la etajul cinci. Supravegheați mereu copiii, mai ales lângă balcon, ferestre, aparate electrice și suprafețe fierbinți. Nu îi lăsați singuri pe balcon și nu îi lăsați să se urce pe balustrade, mobilier sau pervazuri."
      ],
      [
        "Confidențialitate și identificare",
        "OpenDoor informează oaspeții că sunt instalate dispozitive video exterioare la intrare și pe balcon pentru securitatea și protejarea proprietății, iar la intrare și pentru verificarea accesului. Dispozitivul de pe balcon filmează balconul și nu înregistrează sunet. La sosire, gazda verifică personal de la distanță concordanța dintre fiecare oaspete prezent și documentul său de identitate, inclusiv pentru îndeplinirea obligațiilor legale de identificare aplicabile. Nu se efectuează recunoaștere biometrică automatizată. Prelucrarea imaginilor și datelor de identificare se supune Regulamentului (UE) 2016/679 și legislației naționale aplicabile, inclusiv principiilor legalității, transparenței, limitării scopului, reducerii la minimum a datelor și limitării stocării. Pentru informațiile complete prevăzute la art. 13 GDPR, inclusiv exercitarea drepturilor, contactați gazda la opendoor46020@gmail.com. Această informare sintetică nu înlocuiește informarea completă."
      ],
      [
        "Dispozitive de siguranță și daune",
        "Nu atingeți, deconectați, acoperiți, îndepărtați sau manipulați senzorii, alarmele și dispozitivele de siguranță. La defecțiuni sunați-ne; intervenim noi. Anunțați imediat daunele și defecțiunile; nu reparați singuri. Costurile documentate pentru daune imputabile oaspeților, tratarea specială a petelor, înlocuiri, reparații sau eliminarea mirosului de fum pot fi facturate conform condițiilor rezervării și legii."
      ],
      [
        "Întreruperea curentului",
        "Opriți aparatele puternice. Coborâți pe scări la parter (0), apoi încă un rând de scări; la capăt se află contoarele. Identificați contorul OPENDOOR. Doar în caz de suprasarcină normală și dacă este sigur, rearmați maneta. Dacă nu revine curentul sau se întrerupe din nou, sunați-ne. Nu atingeți alte contoare sau componente; nu interveniți în prezența apei, scânteilor sau mirosului de ars."
      ],
      [
        "Scurgere de apă, Wi-Fi sau acces",
        "La o scurgere, închideți robinetul principal de închidere a apei, situat în baie în dreapta WC-ului, dacă este accesibil în siguranță, și sunați imediat. Nu folosiți aparate electrice lângă apă. Verificați rețeaua Wi-Fi pentru oaspeți fără a reseta routerul. La probleme de acces sunați-ne, fără a forța încuietoarea."
      ],
      [
        "Alarme și urgențe",
        "În caz de incendiu, fum, suspiciune de monoxid de carbon sau pericol imediat, ieșiți în siguranță pe scări, nu cu liftul, și sunați la 112. Pentru orice problemă legată de sejur suntem mereu disponibili."
      ],
      [
        "Înainte de plecare",
        "Puneți obiectele la loc, lăsați vasele curate, prosoapele în baie și lenjeria pe paturi. Lăsați sacii închiși în interior lângă intrare. Opriți luminile, televizorul și climatizarea fără a deconecta dispozitivele inteligente sau a schimba programările. Închideți ferestrele și ușa balconului, verificați bunurile personale, lăsați cheile clădirii pe masă sau în locul inițial lângă interfon și încuiați ușa apartamentului cu codul; verificați blocarea. Obiectele găsite pot fi expediate la cerere, pe cheltuiala dumneavoastră."
      ]
    ],
    "privacy": "ÎN INTERIORUL SPAȚIILOR DE LOCUIT NU SUNT INSTALATE CAMERE VIDEO.",
    "clean": "Nu este necesar să faceți curățenie în apartament. Vă rugăm doar să îl lăsați într-o stare corespunzătoare.",
    "contact": "Asistență OpenDoor – suntem mereu disponibili",
    "primary": "Contact principal",
    "secondary": "Contact secundar",
    "emergency": "Urgențe și pericol imediat",
    "close": "Încuiați ușa apartamentului cu codul și verificați blocarea.",
    "waste": "Noi colectăm deșeurile. Lăsați sacii bine închiși în interior lângă intrare, fără a bloca trecerea.",
    "head": [
      "Reguli esențiale",
      "Acces și sejur",
      "Utilizarea apartamentului",
      "Siguranță și confidențialitate",
      "Trusă de prim ajutor și produse de urgență",
      "Ajutor în caz de probleme",
      "Check-out",
      "Contact și asistență"
    ],
    "aidLocation": "În dulapul de la intrarea în apartament găsiți:",
    "aid": [
      "Trusă de prim ajutor",
      "Plasturi",
      "Apă oxigenată (peroxid de hidrogen)",
      "Absorbante igienice"
    ],
    "aidNote": "Utilizați aceste produse responsabil și urmați indicațiile de pe ambalaje. Anunțați-ne dacă utilizați sau terminați un produs, pentru a putea reface stocul.",
    "aidEmergency": "Suntem la dispoziția dumneavoastră. În caz de urgență medicală, sunați la 112.",
    "times": [
      "Dimineața",
      "După-amiaza",
      "Seara"
    ],
    "greenTitle": "Ospitalitate responsabilă",
    "quickHelp": "Sunați-ne pentru orice problemă. În caz de urgență sau pericol imediat, sunați la 112.",
    "key": "Lăsați cheile intrării principale a clădirii pe masa din apartament sau puneți-le în locul inițial, lângă interfon.",
    "services": "Produse și servicii disponibile",
    "food": "Cafeaua și apa sunt oferite gratuit. Celelalte produse alimentare și de uz curent puse la dispoziție pot fi folosite cu condiția să înlocuiți cantitatea consumată cu produse echivalente. De exemplu, dacă folosiți 1 kg de paste, înlocuiți 1 kg de paste. Regula nu se aplică produselor de bun venit gratuite sau materialelor de prim ajutor.",
    "extras": "Depozitarea bagajelor este disponibilă cu acord prealabil. Pentru sejururi lungi puteți solicita curățenie suplimentară contra cost, de comun acord. Livrările de mâncare sunt permise; preluați-le personal, respectând locatarii și fără a permite accesul în apartament persoanelor neînregistrate.",
    "evTitle": "Încărcarea vehiculelor electrice",
    "ev": "Conform ghidului nostru local, stația Plenitude On The Road se află la aproximativ 100 m, Strada Provinciale 52, 23A, Pegognaga. Verificați disponibilitatea, tarifele și compatibilitatea la operator.",
    "map": "Indicații de orientare",
    "detTitle": "Detector de fum și monoxid de carbon",
    "det": "Detectorul combinat de fum și monoxid de carbon (CO) se află la începutul coridorului. Nu îl atingeți, acoperiți sau dezactivați. În caz de alarmă ieșiți imediat afară cu toți oaspeții pe scări și sunați la 112. Nu reveniți până când echipele de intervenție nu confirmă că este sigur. Anunțați OpenDoor după ce sunteți în siguranță.",
    "ext": "Stingătorul se află în spatele ușii de intrare a apartamentului.",
    "address": "Adresa de comunicat echipelor de intervenție"
  }
};
const times=['05:00–10:00','14:00–16:00','18:00–23:00'];
const schedule=times.join(' · ');
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function apply(config){
  for(const [code,d] of Object.entries(data)){
    if(!config.strings[code])continue;
    Object.assign(config.strings[code],{rules:d.title,rulesIntro:d.intro,hotWaterIntro:d.schedule,hotWaterAvailable:d.water,hotWaterHours:schedule,hotWaterEco:'',closeDoor:d.close,wasteText:d.waste,returnKeysText:d.key,coDetectorTitle:d.detTitle,coDetector:d.detTitle,coDetectorInfo:d.det,firstAidLocationText:d.aidLocation+' '+d.aid.join(', ')+'. '+d.aidNote+' '+d.aidEmergency});
  }
  config.property.wasteDropoffLocation=null;
  config.property.firstAidLocation='firstAidLocationText';
  const detector=config.houseManual?.find(x=>x.id==='coDetector');if(detector)detector.photo='assets/uploads/rilevatore-fumo-co-opendoor.webp';
  return config;
}
const hmIcons={"smoke":"<path d=\"M3 15h13v4H3zM19 15v4m-3-7c0-3-4-2-4-5m7 5c0-5-4-3-4-7M3 3l18 18\"/>","paw":"<ellipse cx=\"5\" cy=\"8\" rx=\"2\" ry=\"3\"/><ellipse cx=\"10\" cy=\"5\" rx=\"2\" ry=\"3\"/><ellipse cx=\"16\" cy=\"6\" rx=\"2\" ry=\"3\"/><ellipse cx=\"20\" cy=\"10\" rx=\"2\" ry=\"3\"/><path d=\"M6 17c0-3 4-6 6-6s6 3 6 6-3 4-6 2c-3 2-6 1-6-2Z\"/>","users":"<circle cx=\"9\" cy=\"7\" r=\"3\"/><path d=\"M3 21v-3a6 6 0 0 1 12 0v3m1-17a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3\"/>","moon":"<path d=\"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z\"/>","flame":"<path d=\"M12 3c2 5 7 6 7 12a7 7 0 0 1-14 0c0-3 2-6 4-8 0 3 2 4 3 4 1-3 1-5 0-8ZM12 14c-3 3-3 6 0 6s3-3 0-6ZM3 3l18 18\"/>","bolt":"<path d=\"m13 2-9 12h7l-1 8 10-12h-7z\"/>","shield":"<path d=\"m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z\"/><path d=\"m8 12 3 3 5-6\"/>","key":"<circle cx=\"7\" cy=\"12\" r=\"5\"/><path d=\"M12 12h10m-2 0v4m-4-4v3\"/>","home":"<path d=\"m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z\"/>","cross":"<path d=\"M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z\"/>","alert":"<path d=\"m12 3 10 18H2zM12 9v5m0 3h.01\"/>","logout":"<path d=\"M9 3H4v18h5m3-9h10m-4-4 4 4-4 4\"/>","phone":"<path d=\"M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2Z\"/>","list":"<path d=\"M9 5h12M9 12h12M9 19h12M3 5h.01M3 12h.01M3 19h.01\"/>","thermometer":"<path d=\"M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z\"/><path d=\"M12 7v10\"/><circle cx=\"12\" cy=\"18\" r=\"1\"/>","plug":"<path d=\"M9 3v5m6-5v5M6 8h12v3a6 6 0 0 1-6 6v4m0-4a6 6 0 0 1-6-6Z\"/>","utensils":"<path d=\"M5 3v7m4-7v7M3 3v5a4 4 0 0 0 8 0V3M7 12v9m11 0V3c-3 2-4 5-4 9h4\"/>","bed":"<path d=\"M3 5v16m18-10v10M3 16h18M3 9h16a2 2 0 0 1 2 2v5M7 9V6h5v3\"/>","balcony":"<path d=\"M3 21h18M5 21V4h14v17M3 12h18M8 12v9m4-9v9m4-9v9\"/>","child":"<circle cx=\"12\" cy=\"5\" r=\"3\"/><path d=\"m4 10 8 3 8-3m-8 3v4m0 0-5 5m5-5 5 5\"/>","camera":"<path d=\"M3 6h4l2-3h6l2 3h4v15H3Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>","droplet":"<path d=\"M12 2s-7 8-7 13a7 7 0 0 0 14 0c0-5-7-13-7-13Z\"/>","siren":"<path d=\"M5 21h14M6 21v-7a6 6 0 0 1 12 0v7M12 2v2M3 5l2 2m14 0 2-2M2 12h2m16 0h2M12 11v3\"/>","check":"<path d=\"m5 12 4 4L19 6\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5\"/>","sunset":"<path d=\"M3 18h18M3 22h18M7 15a5 5 0 0 1 10 0M12 2v5M4 8l2 2m12 0 2-2\"/>","bandage":"<rect x=\"3\" y=\"8\" width=\"18\" height=\"8\" rx=\"4\" transform=\"rotate(-45 12 12)\"/><path d=\"m9 9 6 6m-5-3h.01m4 0h.01\"/>","bag":"<path d=\"M4 8h16l-1 13H5Z M9 8V5a3 3 0 0 1 6 0v3\"/>"};
const hmIcon=name=>'<svg class="hm-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(hmIcons[name]||hmIcons.list)+'</svg>';
function render(lang){
  const d=data[lang]||data.it;
  const p=s=>'<p>'+esc(s)+'</p>';
  const emphasis=s=>'<p class="hm-emphasis">'+esc(s)+'</p>';
  const list=(items,cls='')=>'<ul class="'+cls+'">'+items.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
  const sentences=s=>s.split(/(?<=[.!?])\s+/).filter(Boolean);
  const paragraphs=s=>{const parts=sentences(s);let out=[];for(let i=0;i<parts.length;i+=2)out.push(p(parts.slice(i,i+2).join(' ')));return out.join('');};
  const subIcons=['key','thermometer','plug','utensils','bed','balcony','child','camera','shield','bolt','droplet','siren','logout'];
  const subsection=(i,body)=>'<div class="hm-subsection hm-sub-'+i+'"><h3><span class="hm-sub-icon">'+hmIcon(subIcons[i])+'</span>'+esc(d.sections[i][0])+'</h3>'+(body??paragraphs(d.sections[i][1]))+'</div>';
  const sectionIcons=['list','key','home','shield','cross','alert','logout','phone'];
  const sectionTones=['rules','info','info','warning','aid','warning','info','info'];
  const section=(i,body)=>'<section class="hm-section hm-tone-'+sectionTones[i]+'"><div class="hm-heading"><span class="hm-heading-icon">'+hmIcon(sectionIcons[i])+'</span><div><span class="hm-number">'+String(i+1).padStart(2,'0')+'</span><h2>'+esc(d.head[i])+'</h2></div></div>'+body+'</section>';
  const leaf='<svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M16 28V15M16 19C5 19 4 11 3 6c9-1 16 5 13 13ZM16 15C16 6 24 3 29 3c0 10-5 15-13 12Z"/></svg>';
  const call=(num,label,cls='')=>'<a class="button '+cls+'" href="tel:'+num.replace(/ /g,'')+'">'+hmIcon(num==='112'?'siren':'phone')+'<span>'+esc(label)+'</span><strong>'+esc(num)+'</strong></a>';
  const contacts=call('+39 342 699 2850',d.primary)+call('+39 340 738 1943',d.secondary,'secondary')+call('112',d.emergency,'danger');
  const green='<section class="hm-section hm-green"><div class="hm-green-brand"><img src="assets/images/logo-opendoor-black.png" alt="OPENDOOR" width="176" height="28">'+leaf+'<strong>GREEN STAY</strong></div><p class="hm-green-tagline">'+esc(d.green)+'</p><div class="hm-temperature"><strong>22 °C</strong><span>'+esc(d.temp)+'</span></div><h3>'+esc(d.schedule)+'</h3><div class="hm-times">'+times.map((time,i)=>'<div>'+hmIcon(['sun','sun','sunset'][i])+'<span>'+esc(d.times[i])+'</span><strong>'+esc(time)+'</strong></div>').join('')+'</div><p class="hm-water">'+esc(d.water)+'</p></section>';
  const quickIcons=['smoke','paw','users','moon','flame','bolt','shield'];
  const quickTones=['danger','danger','danger','warning','danger','green','warning'];
  const quick=section(0,'<ul class="hm-quick">'+d.quick.map((s,i)=>'<li class="hm-rule hm-rule-'+quickTones[i]+'"><span class="hm-rule-icon">'+hmIcon(quickIcons[i])+'</span><span>'+esc(s)+'</span></li>').join('')+'</ul><div class="hm-checkout">'+hmIcon('clock')+'<span>'+esc(d.checkout)+'</span></div>');
  const extraBlock=(title,body,symbol='info')=>'<div class="hm-subsection"><h3><span class="hm-sub-icon">'+hmIcon(symbol)+'</span>'+esc(title)+'</h3>'+body+'</div>';
  const access=section(1,paragraphs(d.sections[0][1])+extraBlock(d.services,p(d.extras),'bag')+extraBlock(d.evTitle,p(d.ev)+'<p class="hm-website"><a href="https://www.google.com/maps/dir/?api=1&destination=Strada%20Provinciale%2052%2C%2023A%2C%2046020%20Pegognaga%20(MN)%2C%20Italia" target="_blank" rel="noopener noreferrer">'+esc(d.map)+'</a></p>','bolt'));
  const living=section(2,[1,2,3,4,5].map(i=>subsection(i)).join('')+extraBlock(d.services,p(d.food),'utensils'));
  const safety=section(3,subsection(6,emphasis(d.sections[6][1]))+subsection(7,emphasis(d.privacy)+paragraphs(d.sections[7][1]))+subsection(8)+extraBlock(d.detTitle,p(d.det)+'<img class="hm-detector-photo" src="assets/uploads/rilevatore-fumo-co-opendoor.webp" alt="'+esc(d.detTitle)+'" width="340" height="340" loading="lazy">'+p(d.ext),'siren'));
  const aid=section(4,p(d.aidLocation)+'<ul class="hm-aid-items">'+d.aid.map((s,i)=>'<li>'+hmIcon(['cross','bandage','droplet','bag'][i])+'<span>'+esc(s)+'</span></li>').join('')+'</ul>'+p(d.aidNote)+emphasis(d.aidEmergency));
  const power='<ol class="hm-steps">'+sentences(d.sections[9][1]).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol>';
  const issues=section(5,subsection(9,power)+'<div class="hm-subsection hm-water">'+emphasis(d.water)+'</div>'+subsection(10)+subsection(11,emphasis(d.sections[11][1]))+extraBlock(d.address,p('OpenDoor Stay · Via Guglielmo Marconi, 12 · 46020 Pegognaga (MN), Italia · 5°'),'home')+p(d.quickHelp));
  const departure=section(6,'<div class="hm-checkout">'+hmIcon('clock')+'<span>'+esc(d.checkout)+'</span></div><ul class="hm-departure">'+sentences(d.sections[12][1]).map(s=>'<li>'+hmIcon('check')+'<span>'+esc(s)+'</span></li>').join('')+'</ul>'+emphasis(d.clean));
  return '<div class="hm-manual">'+quick+green+access+living+safety+aid+issues+departure+section(7,p(d.contact)+'<div class="hm-contacts">'+contacts+'</div><p class="hm-website"><a href="https://opendoorstay.it">www.opendoorstay.it</a></p>')+'</div>';
}
window.OpendoorHouseManual={apply,render};
})();
