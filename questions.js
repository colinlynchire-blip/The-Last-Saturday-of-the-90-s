const QUESTIONS = [
  {
    "round": "The Bedroom Wall",
    "type": "mc",
    "q": "Which player was nicknamed “The Divine Ponytail”?",
    "options": [
      "Gabriel Batistuta",
      "Roberto Baggio",
      "Gianfranco Zola",
      "Alessandro Del Piero"
    ],
    "answer": "Roberto Baggio"
  },
  {
    "round": "The Bedroom Wall",
    "type": "mc",
    "q": "Which club did Eric Cantona leave before joining Manchester United?",
    "options": [
      "Leeds United",
      "Marseille",
      "Monaco",
      "Sheffield Wednesday"
    ],
    "answer": "Leeds United"
  },
  {
    "round": "The Bedroom Wall",
    "type": "text",
    "q": "Which Arsenal striker was known for the celebration with two fingers pointed like guns?",
    "answer": "Ian Wright",
    "aliases": [
      "Wright"
    ]
  },
  {
    "round": "The Bedroom Wall",
    "type": "mc",
    "q": "Which England midfielder became a global icon after France 98?",
    "options": [
      "Paul Scholes",
      "David Beckham",
      "Rob Lee",
      "Darren Anderton"
    ],
    "answer": "David Beckham"
  },
  {
    "round": "Football Italia",
    "type": "mc",
    "q": "Which UK channel made Football Italia a Sunday afternoon classic?",
    "options": [
      "BBC Two",
      "ITV",
      "Channel 4",
      "Sky One"
    ],
    "answer": "Channel 4"
  },
  {
    "round": "Football Italia",
    "type": "mc",
    "q": "Gabriel Batistuta became a legend at which Serie A club?",
    "options": [
      "Parma",
      "Fiorentina",
      "Lazio",
      "Sampdoria"
    ],
    "answer": "Fiorentina"
  },
  {
    "round": "Football Italia",
    "type": "mc",
    "q": "Who was known as “Il Fenomeno”?",
    "options": [
      "Ronaldo",
      "Christian Vieri",
      "George Weah",
      "Roberto Mancini"
    ],
    "answer": "Ronaldo"
  },
  {
    "round": "Football Italia",
    "type": "text",
    "q": "Complete the name: Alessandro ______",
    "answer": "Del Piero",
    "aliases": [
      "del piero"
    ]
  },
  {
    "round": "Football Italia",
    "type": "mc",
    "q": "Which club won the 1995 UEFA Cup with a side packed full of 90s icons?",
    "options": [
      "Parma",
      "Roma",
      "Inter",
      "Napoli"
    ],
    "answer": "Parma"
  },
  {
    "round": "Football Italia",
    "type": "mc",
    "q": "Which Liberian striker starred for AC Milan and won the Ballon d'Or in the 90s?",
    "options": [
      "Samuel Kuffour",
      "George Weah",
      "Abedi Pele",
      "Tony Yeboah"
    ],
    "answer": "George Weah"
  },
  {
    "round": "Complete The Lineup",
    "type": "text",
    "q": "Manchester United 1999: Schmeichel; G Neville, Stam, Johnsen, Irwin; Beckham, Keane, Scholes, Giggs; Yorke and ______",
    "answer": "Andy Cole",
    "aliases": [
      "Cole"
    ]
  },
  {
    "round": "Complete The Lineup",
    "type": "text",
    "q": "Arsenal 1998: Seaman; Dixon, Adams, Keown, Winterburn; Parlour, Petit, Vieira, Overmars; Bergkamp and ______",
    "answer": "Ian Wright",
    "aliases": [
      "Wright"
    ]
  },
  {
    "round": "Complete The Lineup",
    "type": "text",
    "q": "Newcastle Entertainers: Ginola, Beardsley, Ferdinand and ______",
    "answer": "Faustino Asprilla",
    "aliases": [
      "Asprilla",
      "Tino Asprilla"
    ]
  },
  {
    "round": "Complete The Lineup",
    "type": "text",
    "q": "Liverpool Spice Boys era: McManaman, Fowler, Redknapp and ______",
    "answer": "Stan Collymore",
    "aliases": [
      "Collymore"
    ]
  },
  {
    "round": "Complete The Lineup",
    "type": "text",
    "q": "Blackburn 1995 strike partnership: Alan Shearer and ______",
    "answer": "Chris Sutton",
    "aliases": [
      "Sutton"
    ]
  },
  {
    "round": "Commentary Chaos",
    "type": "text",
    "q": "Complete the line: “Collymore closing in... Liverpool are ______!”",
    "answer": "ahead",
    "aliases": [
      "Liverpool are ahead",
      "are ahead"
    ]
  },
  {
    "round": "Commentary Chaos",
    "type": "text",
    "q": "Complete Kevin Keegan’s line: “I would love it if we ______ them.”",
    "answer": "beat",
    "aliases": [
      "beat them"
    ]
  },
  {
    "round": "Commentary Chaos",
    "type": "text",
    "q": "Complete the 1999 Champions League line: “And Solskjaer has won it for ______ United!”",
    "answer": "Manchester",
    "aliases": [
      "Manchester United",
      "Man United"
    ]
  },
  {
    "round": "Commentary Chaos",
    "type": "mc",
    "q": "Which match is most associated with “Collymore closing in”?",
    "options": [
      "Liverpool 4–3 Newcastle",
      "Arsenal 2–1 Sheffield Wednesday",
      "United 2–1 Bayern",
      "England 2–0 Scotland"
    ],
    "answer": "Liverpool 4–3 Newcastle"
  },
  {
    "round": "Cult Heroes",
    "type": "mc",
    "q": "Which Ghanaian striker scored thunderbolts for Leeds United?",
    "options": [
      "Tony Yeboah",
      "George Weah",
      "Nii Lamptey",
      "Abedi Pele"
    ],
    "answer": "Tony Yeboah"
  },
  {
    "round": "Cult Heroes",
    "type": "mc",
    "q": "Which Georgian magician became a Manchester City cult hero?",
    "options": [
      "Temuri Ketsbaia",
      "Georgi Kinkladze",
      "Kakha Kaladze",
      "Shota Arveladze"
    ],
    "answer": "Georgi Kinkladze"
  },
  {
    "round": "Cult Heroes",
    "type": "mc",
    "q": "Which Brazilian lit up Middlesbrough in the 90s?",
    "options": [
      "Juninho",
      "Rivaldo",
      "Leonardo",
      "Djalminha"
    ],
    "answer": "Juninho"
  },
  {
    "round": "Cult Heroes",
    "type": "text",
    "q": "Who was Southampton’s legendary free-kick and volley specialist?",
    "answer": "Matt Le Tissier",
    "aliases": [
      "Le Tissier",
      "Matthew Le Tissier"
    ]
  },
  {
    "round": "Cult Heroes",
    "type": "mc",
    "q": "Which goalkeeper was famous for wearing tracksuit bottoms?",
    "options": [
      "Neville Southall",
      "David Seaman",
      "Peter Schmeichel",
      "Tim Flowers"
    ],
    "answer": "Neville Southall"
  },
  {
    "round": "Cups & Finals",
    "type": "mc",
    "q": "Who scored the famous solo goal in the 1999 FA Cup semi-final replay?",
    "options": [
      "Ryan Giggs",
      "Paul Scholes",
      "Nicolas Anelka",
      "Marc Overmars"
    ],
    "answer": "Ryan Giggs"
  },
  {
    "round": "Cups & Finals",
    "type": "text",
    "q": "Which German side did Manchester United beat in the 1999 Champions League final?",
    "answer": "Bayern Munich",
    "aliases": [
      "Bayern"
    ]
  },
  {
    "round": "Cups & Finals",
    "type": "mc",
    "q": "Which club won the Premier League in 1994–95?",
    "options": [
      "Manchester United",
      "Blackburn Rovers",
      "Arsenal",
      "Newcastle United"
    ],
    "answer": "Blackburn Rovers"
  },
  {
    "round": "Cups & Finals",
    "type": "text",
    "q": "Who managed Blackburn Rovers to the Premier League title?",
    "answer": "Kenny Dalglish",
    "aliases": [
      "Dalglish"
    ]
  },
  {
    "round": "Guess The Player",
    "type": "text",
    "q": "Clues: 🇫🇷 Arsenal captain, World Cup winner, midfield general. Who is it?",
    "answer": "Patrick Vieira",
    "aliases": [
      "Vieira"
    ]
  },
  {
    "round": "Guess The Player",
    "type": "text",
    "q": "Clues: 🇳🇱 Ice-cold first touch, Arsenal genius, scored that Newcastle goal. Who is it?",
    "answer": "Dennis Bergkamp",
    "aliases": [
      "Bergkamp"
    ]
  },
  {
    "round": "Guess The Player",
    "type": "text",
    "q": "Clues: 🇧🇷 PSV, Barcelona, Inter, explosive striker. Who is it?",
    "answer": "Ronaldo",
    "aliases": [
      "R9",
      "Ronaldo Nazario"
    ]
  },
  {
    "round": "Guess The Player",
    "type": "text",
    "q": "Clues: 🇮🇹 Chelsea magician, tiny frame, giant talent. Who is it?",
    "answer": "Gianfranco Zola",
    "aliases": [
      "Zola"
    ]
  },
  {
    "round": "Guess The Player",
    "type": "text",
    "q": "Clues: 🇨🇴 Big hair, Newcastle, celebration flips. Who is it?",
    "answer": "Faustino Asprilla",
    "aliases": [
      "Asprilla",
      "Tino Asprilla"
    ]
  },
  {
    "round": "Premier League Time Machine",
    "type": "mc",
    "q": "Which club was NOT in the inaugural 1992–93 Premier League?",
    "options": [
      "Oldham Athletic",
      "Luton Town",
      "Coventry City",
      "Sheffield United"
    ],
    "answer": "Luton Town"
  },
  {
    "round": "Premier League Time Machine",
    "type": "mc",
    "q": "Who won the first Premier League title?",
    "options": [
      "Leeds United",
      "Manchester United",
      "Blackburn Rovers",
      "Arsenal"
    ],
    "answer": "Manchester United"
  },
  {
    "round": "Premier League Time Machine",
    "type": "text",
    "q": "Which club were known as the Crazy Gang?",
    "answer": "Wimbledon",
    "aliases": [
      "Wimbledon FC"
    ]
  },
  {
    "round": "Premier League Time Machine",
    "type": "mc",
    "q": "Which club had the nickname The Owls?",
    "options": [
      "Sheffield Wednesday",
      "Oldham Athletic",
      "QPR",
      "Ipswich Town"
    ],
    "answer": "Sheffield Wednesday"
  },
  {
    "round": "Irish & UK 90s Nostalgia",
    "type": "text",
    "q": "Which Irish captain famously played for Manchester United and later clashed with Mick McCarthy?",
    "answer": "Roy Keane",
    "aliases": [
      "Keane"
    ]
  },
  {
    "round": "Irish & UK 90s Nostalgia",
    "type": "mc",
    "q": "Which Irish striker played for Liverpool, Coventry and Inter Milan?",
    "options": [
      "Niall Quinn",
      "Robbie Keane",
      "Tony Cascarino",
      "David Connolly"
    ],
    "answer": "Robbie Keane"
  },
  {
    "round": "Irish & UK 90s Nostalgia",
    "type": "mc",
    "q": "Who scored for Ireland against Italy at USA 94?",
    "options": [
      "Ray Houghton",
      "John Aldridge",
      "Andy Townsend",
      "Roy Keane"
    ],
    "answer": "Ray Houghton"
  },
  {
    "round": "Irish & UK 90s Nostalgia",
    "type": "text",
    "q": "Which Irish goalkeeper was famous for wearing a cap and starring at USA 94?",
    "answer": "Packie Bonner",
    "aliases": [
      "Pat Bonner",
      "Bonner"
    ]
  },
  {
    "round": "Final Whistle",
    "type": "text",
    "q": "Name the Newcastle striker signed for a world-record fee in 1996.",
    "answer": "Alan Shearer",
    "aliases": [
      "Shearer"
    ]
  },
  {
    "round": "Final Whistle",
    "type": "text",
    "q": "Which striker was known as “God” by Liverpool fans?",
    "answer": "Robbie Fowler",
    "aliases": [
      "Fowler"
    ]
  },
  {
    "round": "Final Whistle",
    "type": "mc",
    "q": "Which club were nicknamed The Sky Blues?",
    "options": [
      "Coventry City",
      "QPR",
      "Derby County",
      "Bolton Wanderers"
    ],
    "answer": "Coventry City"
  }
];
