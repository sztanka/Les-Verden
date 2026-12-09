/* Innstillinger for nettstedet.
   Endre navnet her, så endres det overalt på siden. */
window.LV = window.LV || {};
window.LV.config = {
  navn: "Les verden",
  forkortelse: "LV",
  undertittel: "Samfunnsfag og engelsk for 8.–10. trinn",
  beskrivelse: "Les, forstå og diskuter. Fagtekster med oppgaver på tre nivåer – i samfunnsfag og engelsk.",

  /* Romkoder: reléserver (TURN) for elever på et annet nett enn læreren
     (f.eks. mobildata) eller på nett som stenger direkte forbindelser.
     Lag en gratis konto hos Metered (metered.ca), lag en «TURN credential»,
     og lim inn adressen med den nettlesertrygge API-nøkkelen her:
       rom: { turnApi: "https://APPNAVN.metered.live/api/v1/turn/credentials?apiKey=NØKKEL" }
     Uten reléserver virker romkodene bare når alle er på samme nett. */
  rom: { turnApi: "https://lesverden.metered.live/api/v1/turn/credentials?apiKey=4020beaf09a195434fbbeece6df1e51bb424" }
};
