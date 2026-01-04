// ORDMYSTERIET - Ordbank med kategorier och ledtrådar
const WORD_BANK = {
    djur: [
        {
            word: "ELEFANT",
            clues: [
                "Jag har ett utmärkt minne",
                "Min näsa är min stolthet",
                "Jag är det största landdjuret",
                "Jag lever i Afrika och Asien",
                "Jag har stora öron och betar"
            ]
        },
        {
            word: "PINGVIN",
            clues: [
                "Jag bär alltid smoking",
                "Jag kan inte flyga men älskar att simma",
                "Jag bor där det är kallt",
                "Jag vagglar när jag går",
                "Jag är en fågel som lever på Antarktis"
            ]
        },
        {
            word: "DELFIN",
            clues: [
                "Jag är känd för min intelligens",
                "Jag kommunicerar med klickljud",
                "Jag är ett däggdjur i havet",
                "Jag hoppar gärna över vågorna",
                "Jag har ett leende ansikte och lever i stim"
            ]
        },
        {
            word: "UGGLA",
            clues: [
                "Jag jagar på natten",
                "Mitt huvud kan vridas nästan helt runt",
                "Jag sägs vara vis",
                "Jag flyger tyst som en skugga",
                "Jag ropar 'hu-hu' i skogen"
            ]
        },
        {
            word: "BLÄCKFISK",
            clues: [
                "Jag har tre hjärtan",
                "Jag kan ändra färg på sekunden",
                "Jag sprutar bläck när jag är rädd",
                "Jag har åtta armar",
                "Jag lever i havet och är mycket intelligent"
            ]
        },
        {
            word: "FLAMINGO",
            clues: [
                "Min färg kommer från maten jag äter",
                "Jag står gärna på ett ben",
                "Jag är en tropisk fågel",
                "Jag är känd för min långa hals",
                "Jag är rosa och elegant"
            ]
        },
        {
            word: "IGELKOTT",
            clues: [
                "Jag rullar ihop mig vid fara",
                "Jag är täckt av taggar",
                "Jag äter insekter och sniglar",
                "Jag är nattaktiv",
                "Jag är ett litet däggdjur i trädgården"
            ]
        },
        {
            word: "KAMELEONT",
            clues: [
                "Jag är en mästare på kamouflage",
                "Mina ögon rör sig oberoende av varandra",
                "Jag fångar insekter med min tunga",
                "Jag byter färg efter humör",
                "Jag är en ödla som lever i träd"
            ]
        }
    ],
    mat: [
        {
            word: "KANELBULLE",
            clues: [
                "Jag firas den 4:e oktober",
                "Jag doftar av en krydda från Sri Lanka",
                "Jag är en svensk klassiker till fika",
                "Jag rullas ihop som en spiral",
                "Jag har pärlsocker på toppen"
            ]
        },
        {
            word: "PIZZA",
            clues: [
                "Jag kommer från Napoli",
                "Jag kan levereras hem till dig",
                "Min botten görs av deg",
                "Jag toppas med tomatsås och ost",
                "Jag skärs i triangulära bitar"
            ]
        },
        {
            word: "CHOKLAD",
            clues: [
                "Aztekerna kallade mig 'gudarnas dryck'",
                "Jag smälter i din mun",
                "Jag kommer från kakaobönor",
                "Jag finns i mörk, ljus och vit variant",
                "Jag är en populär godis som ofta ges i present"
            ]
        },
        {
            word: "SPAGHETTI",
            clues: [
                "Jag är lång och smal",
                "Jag kokas i saltat vatten",
                "Jag kommer från Italien",
                "Jag äts ofta med köttfärssås",
                "Jag är en pasta som man snurrar på gaffeln"
            ]
        },
        {
            word: "SMÖRGÅS",
            clues: [
                "Jag är en svensk uppfinning",
                "Jag har ett 'bord' uppkallat efter mig",
                "Min bas är oftast bröd",
                "Jag kan ha ost, skinka eller pålägg",
                "Jag äts till frukost eller lunch"
            ]
        },
        {
            word: "PANNKAKA",
            clues: [
                "Jag steks i en panna",
                "Jag äts traditionellt på torsdagar i Sverige",
                "Jag serveras med sylt och grädde",
                "Jag görs av mjöl, ägg och mjölk",
                "Jag är rund och platt"
            ]
        },
        {
            word: "KÖTTBULLAR",
            clues: [
                "Jag är Sveriges mest kända rätt",
                "Jag serveras med brunsås",
                "IKEA har gjort mig världsberömd",
                "Jag äts med lingonsylt",
                "Jag är runda bollar av malet kött"
            ]
        },
        {
            word: "SURSTRÖMMING",
            clues: [
                "Jag är förbjuden på flyget",
                "Jag öppnas helst utomhus",
                "Jag är en fermenterad delikatess",
                "Min doft är ökänd världen över",
                "Jag är jäst sill från Norrland"
            ]
        }
    ],
    platser: [
        {
            word: "STOCKHOLM",
            clues: [
                "Jag kallas Nordens Venedig",
                "Jag är byggd på 14 öar",
                "Gamla Stan ligger i mitt hjärta",
                "Kungliga slottet finns här",
                "Jag är Sveriges huvudstad"
            ]
        },
        {
            word: "PARIS",
            clues: [
                "Jag kallas kärlekens stad",
                "Ett järntorn är min symbol",
                "Louvren finns här",
                "Jag ligger vid floden Seine",
                "Jag är Frankrikes huvudstad"
            ]
        },
        {
            word: "EGYPTEN",
            clues: [
                "Faraonerna regerade här",
                "Nilen flyter genom mig",
                "Pyramiderna är min stolthet",
                "Sfinxen vaktar min sand",
                "Jag är ett land i Nordafrika"
            ]
        },
        {
            word: "ISLAND",
            clues: [
                "Jag har gejsrar och varma källor",
                "Min natur är dramatisk och vild",
                "Jag har vulkaner under glaciärer",
                "Norrsken dansar över mig",
                "Jag är en ö-nation i Nordatlanten"
            ]
        },
        {
            word: "JAPAN",
            clues: [
                "Jag kallas 'Soluppgångens land'",
                "Körsbärsblommor pryder mig på våren",
                "Sushi kommer härifrån",
                "Shinkansen rusar genom mig",
                "Jag är ett örike i Östasien"
            ]
        },
        {
            word: "VENEDIG",
            clues: [
                "Mina gator är av vatten",
                "Gondoler är min transport",
                "Jag sjunker långsamt",
                "Karnevalen är min fest",
                "Jag är en stad byggd på pålar i Italien"
            ]
        },
        {
            word: "AUSTRALIEN",
            clues: [
                "Jag är både land och kontinent",
                "Kängurur hoppar över mina slätter",
                "Sydney och Melbourne ligger här",
                "Korallrevet finns vid min kust",
                "Jag ligger på södra halvklotet"
            ]
        },
        {
            word: "KIRUNA",
            clues: [
                "Jag håller på att flytta",
                "Gruvan under mig är orsaken",
                "Jag ligger högt uppe i norr",
                "Ishotellet byggs nära mig",
                "Jag är Sveriges nordligaste stad"
            ]
        }
    ],
    yrken: [
        {
            word: "ASTRONAUT",
            clues: [
                "Jag jobbar i viktlöshet",
                "Min arbetsplats har fantastisk utsikt",
                "Jag bär en speciell dräkt",
                "Jag har tränat i många år",
                "Jag reser ut i rymden"
            ]
        },
        {
            word: "BAGARE",
            clues: [
                "Jag börjar jobba när andra sover",
                "Doften av mitt arbete väcker hunger",
                "Mjöl är mitt viktigaste material",
                "Jag knådar och formar",
                "Jag bakar bröd och bullar"
            ]
        },
        {
            word: "DETEKTIV",
            clues: [
                "Jag letar efter sanningen",
                "Ledtrådar är mitt bröd och smör",
                "Sherlock Holmes är min kollega",
                "Jag löser mysterier",
                "Jag utreder brott och hittar svar"
            ]
        },
        {
            word: "PILOT",
            clues: [
                "Min arbetsplats har moln utanför fönstret",
                "Jag ansvarar för hundratals liv",
                "Jag bär uniform med ränder",
                "Cockpit är mitt kontor",
                "Jag flyger flygplan"
            ]
        },
        {
            word: "VETERINÄR",
            clues: [
                "Mina patienter kan inte berätta var det gör ont",
                "Jag hjälper både stora och små",
                "Hundra och kattor träffar jag ofta",
                "Jag är en djurens bästa vän",
                "Jag är en läkare för djur"
            ]
        },
        {
            word: "BRANDMAN",
            clues: [
                "Jag springer mot faran",
                "Rött är min färg",
                "Vatten är mitt vapen",
                "Jag räddar liv och egendom",
                "Jag släcker bränder"
            ]
        },
        {
            word: "ARKEOLOG",
            clues: [
                "Jag gräver i det förflutna",
                "Min pensel är mitt verktyg",
                "Jag letar efter historiens hemligheter",
                "Indiana Jones är min filmhjälte",
                "Jag studerar gamla civilisationer"
            ]
        },
        {
            word: "KONDITOR",
            clues: [
                "Socker är min bästa vän",
                "Jag dekorerar med precision",
                "Mina skapelser äts på fester",
                "Tårtor är min specialitet",
                "Jag bakar och dekorerar sötsaker"
            ]
        }
    ],
    natur: [
        {
            word: "REGNBÅGE",
            clues: [
                "Jag visar mig efter regn",
                "Jag har sju färger",
                "Leprechauns gömmer guld vid min fot",
                "Solljus och vatten skapar mig",
                "Jag är en färgglad båge på himlen"
            ]
        },
        {
            word: "VULKAN",
            clues: [
                "Jag kan somna i tusentals år",
                "Lava kokar i mitt inre",
                "Pompeji minns mitt utbrott",
                "Jag är ett berg som kan explodera",
                "Jag sprutar glödande sten och aska"
            ]
        },
        {
            word: "GLACIER",
            clues: [
                "Jag rör mig långsamt men säkert",
                "Jag är gjord av urgammal is",
                "Jag smälter oroväckande fort",
                "Jag formar berg och dalar",
                "Jag är en isflod som täcker land"
            ]
        },
        {
            word: "TORNADO",
            clues: [
                "Jag snurrar som en galen dans",
                "Dorothy mötte mig i Kansas",
                "Jag kan lyfta hus i luften",
                "Jag föds ur åskmoln",
                "Jag är en virvlande vindtratt"
            ]
        },
        {
            word: "NORRSKEN",
            clues: [
                "Jag dansar över polarnatten",
                "Solvinden målar mig",
                "Grönt och lila är mina färger",
                "Du måste resa norrut för att se mig",
                "Jag är ett ljusfenomen på himlen"
            ]
        },
        {
            word: "VATTENFALL",
            clues: [
                "Jag faller fritt mot djupet",
                "Niagara är min berömda kusin",
                "Mitt brus hörs på långt håll",
                "Jag skapar dimma av droppar",
                "Jag är vatten som störtar nerför klippor"
            ]
        },
        {
            word: "KORALLREV",
            clues: [
                "Jag är en regnskog under ytan",
                "Tusentals arter bor hos mig",
                "Jag byggs av små djur",
                "Jag bleknar när haven värms",
                "Jag är ett undervattensekosystem av kalk"
            ]
        },
        {
            word: "MONSUN",
            clues: [
                "Jag kommer varje år på samma tid",
                "Bönderna väntar på mig",
                "Jag kan ge för mycket av det goda",
                "Asien känner mig väl",
                "Jag är en säsongsbunden regnperiod"
            ]
        }
    ],
    föremål: [
        {
            word: "KOMPASS",
            clues: [
                "Jag pekar alltid åt samma håll",
                "Sjömän har litat på mig i sekler",
                "Magnetism är min kraft",
                "Jag hjälper dig hitta vägen",
                "Min nål pekar mot norr"
            ]
        },
        {
            word: "KIKARE",
            clues: [
                "Jag gör fjärran ting nära",
                "Fågelskådare älskar mig",
                "Jag har två rör för ögonen",
                "Teatern och naturen är mina domäner",
                "Jag förstorar det du tittar på"
            ]
        },
        {
            word: "TIMGLAS",
            clues: [
                "Jag mäter tiden",
                "Sand rinner genom mig",
                "Du måste vända mig för att börja om",
                "Jag har två bulor",
                "Jag är en gammal klocka av glas"
            ]
        },
        {
            word: "PARAPLY",
            clues: [
                "Mary Poppins flyger med mig",
                "Jag skyddar dig från ovan",
                "Jag fälls ihop när solen skiner",
                "Jag öppnas som en blomma",
                "Jag håller regnet borta"
            ]
        },
        {
            word: "NYCKELHARP",
            clues: [
                "Jag är ett unikt svenskt instrument",
                "Mina strängar klingar vackert",
                "Jag har tangenter som en orgel",
                "Folkmusiken är mitt hem",
                "Jag spelas med en stråke"
            ]
        },
        {
            word: "KLOCKA",
            clues: [
                "Jag har visare som aldrig stannar",
                "Tick-tack är mitt språk",
                "Jag hänger ofta på väggen",
                "Jag visar timmar och minuter",
                "Jag berättar vad tiden är"
            ]
        },
        {
            word: "SPEGEL",
            clues: [
                "Jag visar sanningen",
                "Snövit är rädd för mig",
                "Jag kastar tillbaka ljuset",
                "Du ser dig själv i mig",
                "Jag är en reflekterande yta"
            ]
        },
        {
            word: "FICKLAMPA",
            clues: [
                "Jag lyser i mörkret",
                "Batterier ger mig kraft",
                "Jag ryms i fickan",
                "Camping och stromavbrott är min tid",
                "Jag är en bärbar ljuskälla"
            ]
        }
    ],
    sport: [
        {
            word: "CURLING",
            clues: [
                "Jag spelas på is",
                "Stenar glider mot målet",
                "Sopning är en viktig del",
                "Jag kallas schack på is",
                "Sverige är bra på mig"
            ]
        },
        {
            word: "FOTBOLL",
            clues: [
                "Världens mest populära sport",
                "Elva mot elva på plan",
                "Målet är att göra mål",
                "VM samlar miljarder tittare",
                "Man sparkar en boll"
            ]
        },
        {
            word: "ISHOCKEY",
            clues: [
                "Tre Kronor representerar Sverige",
                "Pucken flyger i hög fart",
                "Skridskor och klubbor behövs",
                "Man spelar på is",
                "Det är en kontaktsport med mål"
            ]
        },
        {
            word: "BOWLING",
            clues: [
                "Tio käglor står i formation",
                "En tung boll rullar nedför banan",
                "Strike är det bästa resultatet",
                "Speciella skor behövs",
                "Man försöker välta alla käglor"
            ]
        },
        {
            word: "TENNIS",
            clues: [
                "Björn Borg är en legend",
                "Wimbledon är den finaste tävlingen",
                "Man slår en boll över ett nät",
                "Love betyder noll poäng",
                "Man spelar med racket"
            ]
        },
        {
            word: "LANGRENN",
            clues: [
                "Vasaloppet är den stora tävlingen",
                "Man tar sig fram på snö",
                "Stavar hjälper dig framåt",
                "Det är uthållighet som krävs",
                "Man åker skidor i spår"
            ]
        },
        {
            word: "SIMNING",
            clues: [
                "Sarah Sjöström är världsstjärna",
                "Man tävlar i bassäng",
                "Fjärilssim är en teknik",
                "Vatten är din arena",
                "Man simmar så fort man kan"
            ]
        },
        {
            word: "GOLF",
            clues: [
                "Arton hål väntar",
                "En liten vit boll ska i hålet",
                "Klubbor finns i olika sorter",
                "Tiger Woods är en ikon",
                "Man slår bollen mot green"
            ]
        }
    ],
    kultur: [
        {
            word: "MIDSOMMAR",
            clues: [
                "Stången kläs med löv och blommor",
                "Små grodorna dansar runt",
                "Sill och potatis serveras",
                "Det firas vid sommarsolståndet",
                "En svensk högtid i juni"
            ]
        },
        {
            word: "LUCIA",
            clues: [
                "Ljusen bärs på huvudet",
                "Hon kommer den 13 december",
                "Vit klänning och rött band",
                "Lussekatter hör till",
                "Hon bringar ljus i mörkret"
            ]
        },
        {
            word: "NOBELPRIS",
            clues: [
                "Alfred skapade det med sitt testamente",
                "Det delas ut i Stockholm",
                "Dynamit finansierade det",
                "Vetenskapare och författare får det",
                "Världens mest prestigefyllda pris"
            ]
        },
        {
            word: "DALAHÄST",
            clues: [
                "Jag är orange och blå",
                "Jag kommer från Dalarna",
                "Jag är snidad i trä",
                "Turister tar hem mig som souvenir",
                "Jag är en svensk symbol"
            ]
        },
        {
            word: "ALLEMANSRÄTTEN",
            clues: [
                "Den ger dig frihet i naturen",
                "Inte störa, inte förstöra",
                "Du får plocka bär och svamp",
                "Sverige är känt för den",
                "Rätten att röra sig fritt i skog och mark"
            ]
        },
        {
            word: "KRÄFTSKIVA",
            clues: [
                "Månen på hatten lyser",
                "Snapsvisan sjungs",
                "Röda skaldjur pryder bordet",
                "Augusti är min månad",
                "Svenskt party med kräftor"
            ]
        },
        {
            word: "FIKA",
            clues: [
                "Svenskar gör det flera gånger om dagen",
                "Kaffe är en viktig del",
                "Det handlar om mer än drycken",
                "Bullar passar perfekt till",
                "En svensk kaffepaus med umgänge"
            ]
        },
        {
            word: "SEMESTER",
            clues: [
                "Svenskar har ovanligt mycket av det",
                "Sommaren är högsäsong",
                "Arbetet pausas",
                "Resor och vila hör till",
                "Lagstadgad ledighet från jobbet"
            ]
        }
    ]
};

// Hjälpfunktion för att hämta ett slumpmässigt ord
function getRandomWord(category = null) {
    let availableCategories = Object.keys(WORD_BANK);

    if (category && WORD_BANK[category]) {
        const words = WORD_BANK[category];
        return { ...words[Math.floor(Math.random() * words.length)], category };
    }

    const randomCategory = availableCategories[Math.floor(Math.random() * availableCategories.length)];
    const words = WORD_BANK[randomCategory];
    return { ...words[Math.floor(Math.random() * words.length)], category: randomCategory };
}

// Daglig utmaning - samma ord för alla baserat på datum
function getDailyWord() {
    const today = new Date();
    const dateString = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

    // Enkel hash för att få samma "slumpmässiga" ord varje dag
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
        hash = ((hash << 5) - hash) + dateString.charCodeAt(i);
        hash = hash & hash;
    }

    const allWords = [];
    for (const category of Object.keys(WORD_BANK)) {
        for (const wordObj of WORD_BANK[category]) {
            allWords.push({ ...wordObj, category });
        }
    }

    const index = Math.abs(hash) % allWords.length;
    return allWords[index];
}

// Exportera för användning
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WORD_BANK, getRandomWord, getDailyWord };
}
