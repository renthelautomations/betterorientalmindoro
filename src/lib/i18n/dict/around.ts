// "Around town" panel: figures read from PlaceCheck (placecheck.bettergov.ph). Counts and percentages stay outside the dictionary.
export const AROUND = {
  "around.h": ["Around town (from PlaceCheck)", "Sa paligid ng bayan (mula sa PlaceCheck)"],
  "around.p": [
    "Facilities and poverty estimates for the whole town, as published by PlaceCheck's open-data report. Mapped counts show what is on the map, not everything that exists.",
    "Mga pasilidad at tantiya ng kahirapan para sa buong bayan, ayon sa open-data na ulat ng PlaceCheck. Ang mga bilang ay ang nasa mapa, hindi lahat ng mayroon.",
  ],
  "around.schools": ["SCHOOLS (MAPPED)", "MGA PAARALAN (SA MAPA)"],
  "around.health": ["HEALTH FACILITIES", "MGA PASILIDAD PANGKALUSUGAN"],
  "around.hosp": ["HOSPITALS", "MGA OSPITAL"],
  "around.pov": ["POVERTY INCIDENCE", "INSIDENTE NG KAHIRAPAN"],
  "around.age": ["MEDIAN AGE (2020)", "EDAD NA GITNA (2020)"],
  "around.per10k": ["per 10,000 people", "bawat 10,000 katao"],
  "around.prov": ["province", "probinsya"],
  "around.pov.hint": ["PSA estimate with a margin of error, not an exact count:", "Tantiya ng PSA na may hanggang saklaw ng error, hindi eksaktong bilang:"],
  "around.pov.ci": ["90% range", "90% na saklaw"],
  "around.age.hint": ["Share of people aged 0 to 14 / 15 to 64 / 65 and over:", "Bahagi ng mga edad 0 hanggang 14 / 15 hanggang 64 / 65 pataas:"],
  "around.caveat": [
    "A low count can mean unmapped, not absent: OpenStreetMap is thorough in big cities and patchy elsewhere. Poverty figures are small-area estimates and can swing between survey years. None of this ranks towns or says how safe a place is.",
    "Ang mababang bilang ay maaaring hindi pa nakamapa, hindi wala: kumpleto ang OpenStreetMap sa malalaking lungsod at kulang sa iba. Ang kahirapan ay tantiya sa maliliit na lugar at maaaring magbago kada survey. Hindi nito ni-rarank ang mga bayan o sinasabi kung gaano ka-ligtas ang isang lugar.",
  ],
  "around.src": [
    "Source: PlaceCheck (placecheck.bettergov.ph, MIT), from OpenStreetMap, UP WebGIS and PSA data. PlaceCheck is an independent project, not a government site. Snapshot taken on",
    "Pinagmulan: PlaceCheck (placecheck.bettergov.ph, MIT), mula sa datos ng OpenStreetMap, UP WebGIS at PSA. Ang PlaceCheck ay malayang proyekto, hindi website ng gobyerno. Kinuha ang datos noong",
  ],
  "around.cta": ["Check an address in this town on PlaceCheck", "Suriin ang isang address sa bayang ito sa PlaceCheck"],
  "around.cta.p": ["Opens PlaceCheck's report for the town: nearby schools, transport, flood and landslide hazard, and more.", "Bubuksan ang ulat ng PlaceCheck para sa bayan: mga paaralan, sakayan, panganib sa baha at landslide, at iba pa."],
} as const;
