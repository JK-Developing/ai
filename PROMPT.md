# Prompt: tweetalige website over AI-gateways

Kopieer alles onder de streep naar een AI-codeassistent die in de repository `ai` kan werken. De site in deze repository is met deze opdracht gemaakt.

---

Maak in mijn GitHub-repository `ai` een website voor GitHub Pages die uitgebreid uitlegt wat een AI-gateway doet en hoe die aan een inference-platform gekoppeld is. Maak de site volledig in het Engels en in het Nederlands.

**Lezers.** IT-architecten, platformteams en ontwikkelaars die API's kennen, maar nog geen AI-gateway hebben gebruikt. Leg elk nieuw begrip uit bij het eerste gebruik.

## Inhoud

Behandel in beide talen dezelfde onderdelen, in deze volgorde:

1. **Wat een AI-gateway doet.** Open met een interactieve simulator: de lezer kiest een modelalias, zet platforms uit of het budget op, en ziet welke route het verzoek neemt en welke HTTP-status de app krijgt.
2. **Waarom je er een gebruikt.** Vergelijk losse koppelingen per app met één gateway. Beschrijf daarna stap voor stap wat er met één verzoek gebeurt: herkennen, limieten, promptcontrole, cache, modelkeuze, vertalen en aanroepen, antwoordcontrole, vastleggen.
3. **Gateway en inference-platform.** Leg uit dat de gateway beslist en het platform rekent. Vergelijk taken, schalen, verkeer verdelen, caching, meetwaarden en eigenaarschap in een tabel.
4. **De drie bestemmingen.** AWS Bedrock, Microsoft Foundry (voorheen Azure AI Foundry) en on-premise open-weight modellen via vLLM. Vergelijk kosten, authenticatie, sterke punten, aandachtspunten en waar data wordt verwerkt, met aandacht voor de EU.
5. **Routering.** Gebruik deze drie aliassen als doorlopend voorbeeld:
   - `general-chat`: Bedrock, dan Foundry, dan terugvallen op `open-chat`.
   - `open-chat`: hetzelfde open-weight model, eerst on-premise en dan in Foundry.
   - `confidential-chat`: alleen on-premise, bewust zonder fallback naar de cloud.

   Leg ook uit: prioriteit, gewogen verdeling, laagste responstijd, laagste kosten, tags, fallbacks, fallback op contextvenster en afkoelperiodes.
6. **LiteLLM als AI-gateway.** Behandel:
   - het verschil tussen de Python-SDK en de proxyserver;
   - toegang, kosten, betrouwbaarheid, guardrails, caching, observability en MCP;
   - open source tegenover Enterprise;
   - een complete `config.yaml` voor alle drie de bestemmingen, plus voorbeelden voor het maken van een sleutel, een aanroep vanuit Python en een guardrail;
   - een checklist voor productie;
   - recente beveiligingsincidenten en kwetsbaarheden, met datum en versienummers.
7. **AI-gateway en API-gateway.** Vergelijk ze in een tabel. Laat zien waar elk staat in de keten van gebruiker tot model. Leg uit wanneer je beide gebruikt en wanneer je bestaande API-gateway genoeg is.
8. **Beginnen.** Een stappenplan, wanneer je geen gateway nodig hebt, en wat een gateway niet oplost.
9. **Begrippen en bronnen.**

## Feiten

- Zoek actuele informatie op en gebruik officiële documentatie als eerste bron. Vertrouw niet op je geheugen voor productnamen, versies, modelnamen, configuratiesyntax en licenties.
- Vermeld de bronnen en de controledatum op de site. Zeg het erbij als je een bron niet zelf kon openen.
- Verzin geen cijfers, klantcases, benchmarks of citaten. Noem prijzen alleen met bron en datum.
- Start LiteLLM met de `config.yaml` tegen nagebootste backends. Test elke route, ook met uitgevallen platforms. De simulator moet dezelfde routes tonen als deze test.

## Taal

- Schrijf beide versies als volwaardige tekst, niet als letterlijke vertaling. De feiten, onderdelen en voorbeelden zijn gelijk.
- Schrijf kort en concreet, zonder verkooptaal. Spreek de Nederlandse lezer aan met "je".
- Laat gangbare vaktermen zoals token, fallback, guardrail en deployment in het Nederlands staan.

## Techniek

- Statische HTML, CSS en JavaScript, zonder framework of buildstap. GitHub Pages publiceert vanaf `main`, map `/ (root)`.
- Structuur: `/en/`, `/nl/`, gedeelde bestanden in `/assets/`, voorbeelden in `/examples/`, en een `.nojekyll`-bestand. De voorbeelden op de pagina's zijn gelijk aan de bestanden in `/examples/`.
- De startpagina kiest op basis van de browsertaal en onthoudt een eerdere keuze. Zonder JavaScript toont ze twee gewone links.
- De taalknop houdt de lezer bij hetzelfde onderdeel. Voeg `lang`, `hreflang` en een canonical-link toe.
- Gebruik relatieve links, want de site staat onder `/ai/`.
- Host lettertypen zelf en laad niets van externe servers. Gebruik geen cookies of tracking.
- De tekst is ook zonder JavaScript volledig leesbaar.

## Vormgeving

- Rustig en helder: ijsblauw en wit met donkere inkt, en één roze accent voor de actieve route.
- Licht en donker volgen de systeeminstelling.
- De site werkt vanaf 360 pixels breed zonder horizontaal scrollen van de pagina. Tabellen worden op een telefoon leesbare blokken.
- Alles is met het toetsenbord te bedienen, met zichtbare focus, voldoende contrast en respect voor "minder beweging".
- Codeblokken hebben een kopieerknop.

## Opleveren

- Controleer beide talen in een browser op desktop en telefoon, in licht en donker. Controleer dat er geen fouten in de console staan, dat interne links werken en dat beide talen dezelfde onderdelen hebben.
- Zet geen echte sleutels, interne adressen of persoonsgegevens in de repository.
- Voeg een korte README toe met uitleg over het aanzetten van GitHub Pages.
- Meld aan het eind wat je hebt getest en wat je niet kon controleren.
