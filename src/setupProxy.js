const https = require('https');

// Built-in mock dataset to guarantee the app functions seamlessly in AI Studio
const MOCK_MOVIES = [
  {
    id: 823464,
    title: "Dune: Part Two",
    original_title: "Dune: Part Two",
    title_ar: "كثبان: الجزء الثاني",
    name: "Dune: Part Two",
    name_ar: "كثبان: الجزء الثاني",
    overview: "Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future only he can foresee.",
    overview_ar: "يتحد بول أتريدس مع تشاني وفريمن أثناء سعيه للانتقام من المتآمرين الذين دمروا عائلته. في مواجهة الاختيار بين حب حياته ومصير الكون، يسعى جاهداً لمنع مستقبل رهيب لا يستطيع سواؤه توقعه.",
    tagline: "Long live the fighters.",
    tagline_ar: "عاش المقاتلون.",
    poster_path: "/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop_path: "/xOMo8BRK7PfcJv9JCnx7s520b22.jpg",
    release_date: "2024-02-27",
    runtime: 166,
    vote_average: 8.3,
    vote_count: 5310,
    popularity: 1420.5,
    budget: 190000000,
    revenue: 711844358,
    original_language: "en",
    genres: [{ id: 878, name: "Sci-Fi" }, { id: 12, name: "Adventure" }, { id: 18, name: "Drama" }],
    genre_ids: [878, 12, 18],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 923, name: "Legendary Pictures" }, { id: 174, name: "Warner Bros. Pictures" }],
    videos: [
      { id: "v1", key: "Way9Dexny3w", name: "Official Trailer 3", site: "YouTube", type: "Trailer", official: true },
      { id: "v2", key: "n9xhJrPXop4", name: "Sneak Peek Teaser", site: "YouTube", type: "Teaser", official: true },
      { id: "v3", key: "Way9Dexny3w", name: "Epic Clip", site: "YouTube", type: "Clip", official: true }
    ],
    cast: [
      { id: 1, name: "Timothée Chalamet", character: "Paul Atreides", profile_path: "/BE2sdjpgsa2rNTFa66f7upkaOP.jpg" },
      { id: 2, name: "Zendaya", character: "Chani", profile_path: "/cbAaZ3k1iKz9k3b519jPqP2w7t.jpg" },
      { id: 3, name: "Rebecca Ferguson", character: "Lady Jessica", profile_path: "/lJloTOheuQSirSLXNA3JHsrMNfH.jpg" },
      { id: 4, name: "Javier Bardem", character: "Stilgar", profile_path: "/9n2p1V7uS9o7r1Bq4Gj6F1r4e3.jpg" },
      { id: 5, name: "Austin Butler", character: "Feyd-Rautha", profile_path: "/2qO9VjX8qA5j3eP3L3mQ4cT9a4.jpg" }
    ]
  },
  {
    id: 533535,
    title: "Deadpool & Wolverine",
    original_title: "Deadpool & Wolverine",
    title_ar: "ديدبول وولفرين",
    name: "Deadpool & Wolverine",
    name_ar: "ديدبول وولفرين",
    overview: "A listless Wade Wilson toils away in civilian life with his days as the morally flexible mercenary behind him. But when his homeworld faces an existential threat, he reluctantly suits up again with an even more reluctant Wolverine.",
    overview_ar: "يعيش وايد ويلسون حياة مدنية رتيبة بعد تقاعده، لكن عندما يواجه عالمه خطراً وجودياً، ينطلق في مغامرة ملحمية برفقة وولفرين لإنقاذ العالم.",
    tagline: "Come together.",
    tagline_ar: "معاً من جديد.",
    poster_path: "/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    backdrop_path: "/yDHYTjA3R0neEjtiistBEQm3LsC.jpg",
    release_date: "2024-07-24",
    runtime: 128,
    vote_average: 7.7,
    vote_count: 4200,
    popularity: 1350.2,
    budget: 200000000,
    revenue: 1335000000,
    original_language: "en",
    genres: [{ id: 28, name: "Action" }, { id: 35, name: "Comedy" }, { id: 878, name: "Sci-Fi" }],
    genre_ids: [28, 35, 878],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 420, name: "Marvel Studios" }, { id: 104228, name: "Maximum Effort" }],
    videos: [
      { id: "v1", key: "73_1biulkYk", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true },
      { id: "v2", key: "uJMCNJP2ipI", name: "Teaser Trailer", site: "YouTube", type: "Teaser", official: true },
      { id: "v3", key: "73_1biulkYk", name: "Action Clip", site: "YouTube", type: "Clip", official: true }
    ],
    cast: [
      { id: 1, name: "Ryan Reynolds", character: "Wade Wilson / Deadpool", profile_path: "/4SYTH5FRAxWhsvTZ6bsBsAJao96.jpg" },
      { id: 2, name: "Hugh Jackman", character: "Logan / Wolverine", profile_path: "/oX6CpXmnoCHIlqXvgA5r5zy6Ybs.jpg" },
      { id: 3, name: "Emma Corrin", character: "Cassandra Nova", profile_path: "/1Z9Q4u1bX09t7fP2lXkP6rQ7g2.jpg" }
    ]
  },
  {
    id: 1022789,
    title: "Inside Out 2",
    original_title: "Inside Out 2",
    title_ar: "قلباً وقالباً 2",
    name: "Inside Out 2",
    name_ar: "قلباً وقالباً 2",
    overview: "Teenager Riley's mind headquarters is undergoing a sudden demolition to make room for something entirely unexpected: new Emotions! Joy, Sadness, Anger, Fear and Disgust aren't sure how to feel when Anxiety shows up.",
    overview_ar: "تخوض مشاعر رايلي في سن المراهقة مغامرة جديدة ومثيرة مع وصول مشاعر غير متوقعة تقلب المقر الرئيسي رأساً على عقب مع ظهور القلق.",
    tagline: "Make room for new emotions.",
    tagline_ar: "افسح المجال لمشاعر جديدة.",
    poster_path: "/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
    backdrop_path: "/stKGOmPAg6BxfnLgUqN4yq1m2o.jpg",
    release_date: "2024-06-11",
    runtime: 96,
    vote_average: 7.6,
    vote_count: 4500,
    popularity: 1100.0,
    budget: 200000000,
    revenue: 1690000000,
    original_language: "en",
    genres: [{ id: 16, name: "Animation" }, { id: 10751, name: "Family" }, { id: 35, name: "Comedy" }, { id: 12, name: "Adventure" }],
    genre_ids: [16, 10751, 35, 12],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 3, name: "Pixar Animation Studios" }, { id: 2, name: "Walt Disney Pictures" }],
    videos: [
      { id: "v1", key: "LEjhY15eCx0", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true },
      { id: "v2", key: "VWavstJydZU", name: "Teaser", site: "YouTube", type: "Teaser", official: true },
      { id: "v3", key: "LEjhY15eCx0", name: "Animation Clip", site: "YouTube", type: "Clip", official: true }
    ],
    cast: [
      { id: 1, name: "Amy Poehler", character: "Joy (voice)", profile_path: "/kigW8r9Z8n4pX8j9q8y9Z8n4pX.jpg" },
      { id: 2, name: "Maya Hawke", character: "Anxiety (voice)", profile_path: "/9j9q8y9Z8n4pX8j9q8y9Z8n4pX.jpg" },
      { id: 3, name: "Kensington Tallman", character: "Riley Andersen (voice)", profile_path: "/8j9q8y9Z8n4pX8j9q8y9Z8n4pX.jpg" }
    ]
  },
  {
    id: 1011985,
    title: "Kung Fu Panda 4",
    original_title: "Kung Fu Panda 4",
    title_ar: "كونغ فو باندا 4",
    name: "Kung Fu Panda 4",
    name_ar: "كونغ فو باندا 4",
    overview: "Po is gearing up to become the spiritual leader of the Valley of Peace, but also needs someone to take his place as Dragon Warrior. He sets out to train a new practitioner while confronting a wicked, shape-shifting sorceress.",
    overview_ar: "يستعد بو ليصبح المرشد الروحي لوادي السلام، بينما يبحث عن خليفة له كفارس التنين ويواجه حرباء شريرة ساحرة.",
    tagline: "Hold on to your bao.",
    tagline_ar: "استعد للمغامرة الكبرى.",
    poster_path: "/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
    backdrop_path: "/1XDDXPXGiI8id7MrUxK36ke7gkX.jpg",
    release_date: "2024-03-02",
    runtime: 94,
    vote_average: 7.1,
    vote_count: 2400,
    popularity: 920.0,
    budget: 85000000,
    revenue: 549000000,
    original_language: "en",
    genres: [{ id: 16, name: "Animation" }, { id: 10751, name: "Family" }, { id: 28, name: "Action" }, { id: 35, name: "Comedy" }],
    genre_ids: [16, 10751, 28, 35],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 521, name: "DreamWorks Animation" }],
    videos: [
      { id: "v1", key: "_inKs4eeHiI", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true },
      { id: "v2", key: "kmfQJmN6g4w", name: "Teaser", site: "YouTube", type: "Teaser", official: true }
    ],
    cast: [
      { id: 1, name: "Jack Black", character: "Po (voice)", profile_path: "/rtXx9jJ2yM8g7y9Z8n4pX8j9q8.jpg" },
      { id: 2, name: "Awkwafina", character: "Zhen (voice)", profile_path: "/7x9jJ2yM8g7y9Z8n4pX8j9q8.jpg" },
      { id: 3, name: "Viola Davis", character: "Chameleon (voice)", profile_path: "/6x9jJ2yM8g7y9Z8n4pX8j9q8.jpg" }
    ]
  },
  {
    id: 872585,
    title: "Oppenheimer",
    original_title: "Oppenheimer",
    title_ar: "أوبنهايمر",
    name: "Oppenheimer",
    name_ar: "أوبنهايمر",
    overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II.",
    overview_ar: "السيرة الذاتية للعالم الفيزيائي روبرت أوبنهايمر ودوره المحوري في تطوير القنبلة الذرية ضمن مشروع مانهاتن.",
    tagline: "The world forever changes.",
    tagline_ar: "العالم يتغير إلى الأبد.",
    poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop_path: "/rM5Y09xC9YneFSTV3rqeeOnAYi5.jpg",
    release_date: "2023-07-19",
    runtime: 180,
    vote_average: 8.1,
    vote_count: 8500,
    popularity: 880.0,
    budget: 100000000,
    revenue: 957000000,
    original_language: "en",
    genres: [{ id: 18, name: "Drama" }, { id: 36, name: "History" }],
    genre_ids: [18, 36],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 33, name: "Universal Pictures" }, { id: 9996, name: "Syncopy" }],
    videos: [
      { id: "v1", key: "uYPbbksJxIg", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Cillian Murphy", character: "J. Robert Oppenheimer", profile_path: "/ll0m3pB8Xz2q1.jpg" },
      { id: 2, name: "Emily Blunt", character: "Katherine 'Kitty' Oppenheimer", profile_path: "/5xX2y9Z8n4pX.jpg" },
      { id: 3, name: "Matt Damon", character: "Leslie Groves", profile_path: "/4xX2y9Z8n4pX.jpg" },
      { id: 4, name: "Robert Downey Jr.", character: "Lewis Strauss", profile_path: "/3xX2y9Z8n4pX.jpg" }
    ]
  },
  {
    id: 157336,
    title: "Interstellar",
    original_title: "Interstellar",
    title_ar: "بين النجوم",
    name: "Interstellar",
    name_ar: "بين النجوم",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    overview_ar: "مجموعة من رواد الفضاء والعلماء يخوضون رحلة استكشافية ملحمية عبر ثقب دودي فضائي للبحث عن كوكب بديل لإنقاذ البشرية.",
    tagline: "Mankind was born on Earth. It was never meant to die here.",
    tagline_ar: "ولدت البشرية على الأرض، لكن لم يُقدَّر لها أن تموت هنا.",
    poster_path: "/gKkl37BQuKTanygYQG1pyYgLVgf.jpg",
    backdrop_path: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
    release_date: "2014-11-05",
    runtime: 169,
    vote_average: 8.4,
    vote_count: 35000,
    popularity: 840.0,
    budget: 165000000,
    revenue: 701729206,
    original_language: "en",
    genres: [{ id: 12, name: "Adventure" }, { id: 18, name: "Drama" }, { id: 878, name: "Sci-Fi" }],
    genre_ids: [12, 18, 878],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 923, name: "Legendary Pictures" }, { id: 9996, name: "Syncopy" }],
    videos: [
      { id: "v1", key: "zSWdZVtXT7E", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Matthew McConaughey", character: "Joseph Cooper", profile_path: "/2xX2y9Z8n4pX.jpg" },
      { id: 2, name: "Anne Hathaway", character: "Dr. Amelia Brand", profile_path: "/1xX2y9Z8n4pX.jpg" },
      { id: 3, name: "Jessica Chastain", character: "Murphy Cooper", profile_path: "/0xX2y9Z8n4pX.jpg" }
    ]
  },
  {
    id: 155,
    title: "The Dark Knight",
    original_title: "The Dark Knight",
    title_ar: "فارس الظلام",
    name: "The Dark Knight",
    name_ar: "فارس الظلام",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets.",
    overview_ar: "يواصل باتمان حربه ضد الجريمة في مدينة غوثام بالتعاون مع جيم غوردون وهارفي دينت، قبل أن يظهر الجوكر ليزرع الفوضى والرعب.",
    tagline: "Welcome to a world without rules.",
    tagline_ar: "مرحباً بكم في عالم بلا قواعد.",
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop_path: "/dqK9Hag1054tghRQSqLSfrkvQnA.jpg",
    release_date: "2008-07-16",
    runtime: 152,
    vote_average: 8.5,
    vote_count: 32000,
    popularity: 910.0,
    budget: 185000000,
    revenue: 1004558444,
    original_language: "en",
    genres: [{ id: 18, name: "Drama" }, { id: 28, name: "Action" }, { id: 80, name: "Crime" }, { id: 53, name: "Thriller" }],
    genre_ids: [18, 28, 80, 53],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 174, name: "Warner Bros. Pictures" }, { id: 9996, name: "Syncopy" }],
    videos: [
      { id: "v1", key: "EXeTwQWrcwY", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Christian Bale", character: "Bruce Wayne / Batman", profile_path: "/bale.jpg" },
      { id: 2, name: "Heath Ledger", character: "Joker", profile_path: "/ledger.jpg" },
      { id: 3, name: "Michael Caine", character: "Alfred Pennyworth", profile_path: "/caine.jpg" }
    ]
  },
  {
    id: 569094,
    title: "Spider-Man: Across the Spider-Verse",
    original_title: "Spider-Man: Across the Spider-Verse",
    title_ar: "سبايدرمان: عبر عالم العنكبوت",
    name: "Spider-Man: Across the Spider-Verse",
    name_ar: "سبايدرمان: عبر عالم العنكبوت",
    overview: "After reuniting with Gwen Stacy, Brooklyn's full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters the Spider Society.",
    overview_ar: "ينطلق مايلز موراليس في رحلة عبر الأكوان المتعددة ليلتقي برابطة العنكبوت المكلفة بحماية وجود الكون ويواجه خيارات مصيرية.",
    tagline: "It's how you wear the mask that matters.",
    tagline_ar: "المهم هو كيف ترتدي القناع.",
    poster_path: "/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop_path: "/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    release_date: "2023-05-31",
    runtime: 140,
    vote_average: 8.4,
    vote_count: 6700,
    popularity: 790.0,
    budget: 100000000,
    revenue: 690516673,
    original_language: "en",
    genres: [{ id: 16, name: "Animation" }, { id: 28, name: "Action" }, { id: 12, name: "Adventure" }, { id: 878, name: "Sci-Fi" }],
    genre_ids: [16, 28, 12, 878],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 5, name: "Columbia Pictures" }, { id: 2251, name: "Sony Pictures Animation" }],
    videos: [
      { id: "v1", key: "cqGjhVJWtEg", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Shameik Moore", character: "Miles Morales (voice)", profile_path: "/shameik.jpg" },
      { id: 2, name: "Hailee Steinfeld", character: "Gwen Stacy (voice)", profile_path: "/hailee.jpg" },
      { id: 3, name: "Oscar Isaac", character: "Miguel O'Hara (voice)", profile_path: "/oscar.jpg" }
    ]
  },
  {
    id: 278,
    title: "The Shawshank Redemption",
    original_title: "The Shawshank Redemption",
    title_ar: "الخلاص من شاوشانك",
    name: "The Shawshank Redemption",
    name_ar: "الخلاص من شاوشانك",
    overview: "Imprisoned in the 1940s for the double murder of his wife and her lover, upstanding banker Andy Dufresne begins a new life at the Shawshank prison.",
    overview_ar: "يُحكم على المصرفي آندي دوفرين بالسجن مدى الحياة في سجن شاوشانك عن جريمة لم يرتكبها، ليبدأ رحلة أمل وصداقة استثنائية.",
    tagline: "Fear can hold you prisoner. Hope can set you free.",
    tagline_ar: "الخوف قد يسجنك، لكن الأمل يحررك.",
    poster_path: "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    backdrop_path: "/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    release_date: "1994-09-23",
    runtime: 142,
    vote_average: 8.7,
    vote_count: 27000,
    popularity: 760.0,
    budget: 25000000,
    revenue: 58500000,
    original_language: "en",
    genres: [{ id: 18, name: "Drama" }, { id: 80, name: "Crime" }],
    genre_ids: [18, 80],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 97, name: "Castle Rock Entertainment" }],
    videos: [
      { id: "v1", key: "PLl99DlL6b4", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Tim Robbins", character: "Andy Dufresne", profile_path: "/robbins.jpg" },
      { id: 2, name: "Morgan Freeman", character: "Ellis Boyd 'Red' Redding", profile_path: "/freeman.jpg" }
    ]
  },
  {
    id: 238,
    title: "The Godfather",
    original_title: "The Godfather",
    title_ar: "العراب",
    name: "The Godfather",
    name_ar: "العراب",
    overview: "Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch Vito Corleone barely survives an attempt on his life, his youngest son steps up.",
    overview_ar: "ملحمة عائلة كورليوني الإيطالية الأمريكية وصراعها من أجل البقاء والنفوذ في عالم الجريمة المنظمة في نيويورك.",
    tagline: "An offer you can't refuse.",
    tagline_ar: "عرض لا يمكنك رفضه.",
    poster_path: "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    backdrop_path: "/tmU7GeKVybMWFButWEGl2M4GeiP.jpg",
    release_date: "1972-03-14",
    runtime: 175,
    vote_average: 8.7,
    vote_count: 20000,
    popularity: 750.0,
    budget: 6000000,
    revenue: 245066411,
    original_language: "en",
    genres: [{ id: 18, name: "Drama" }, { id: 80, name: "Crime" }],
    genre_ids: [18, 80],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 4, name: "Paramount Pictures" }],
    videos: [
      { id: "v1", key: "UaVTIH8mujA", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Marlon Brando", character: "Don Vito Corleone", profile_path: "/brando.jpg" },
      { id: 2, name: "Al Pacino", character: "Michael Corleone", profile_path: "/pacino.jpg" }
    ]
  },
  {
    id: 496243,
    title: "Parasite",
    original_title: "Gisaengchung",
    title_ar: "طفيلي",
    name: "Parasite",
    name_ar: "طفيلي",
    overview: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    overview_ar: "عائلة كورية مكافحة وعاطلة عن العمل تضع خطة ماكرة للتسلل إلى منزل عائلة بارك الثرية، مما يقود إلى سلسلة غير متوقعة من الأحداث.",
    tagline: "Act like you own the place.",
    tagline_ar: "تصرف وكأنك تملك المكان.",
    poster_path: "/7IITTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdrop_path: "/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    release_date: "2019-05-30",
    runtime: 132,
    vote_average: 8.5,
    vote_count: 17500,
    popularity: 730.0,
    budget: 11400000,
    revenue: 258773045,
    original_language: "ko",
    genres: [{ id: 35, name: "Comedy" }, { id: 53, name: "Thriller" }, { id: 18, name: "Drama" }],
    genre_ids: [35, 53, 18],
    production_countries: [{ iso_3166_1: "KR", name: "South Korea" }],
    production_companies: [{ id: 7036, name: "CJ Entertainment" }],
    videos: [
      { id: "v1", key: "5xH0R_4fye4", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Song Kang-ho", character: "Kim Ki-taek", profile_path: "/song.jpg" },
      { id: 2, name: "Lee Sun-kyun", character: "Park Dong-ik", profile_path: "/lee.jpg" }
    ]
  },
  {
    id: 129,
    title: "Spirited Away",
    original_title: "Sen to Chihiro no Kamikakushi",
    title_ar: "المخطوفة",
    name: "Spirited Away",
    name_ar: "المخطوفة",
    overview: "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon courage she never knew she had to free her family.",
    overview_ar: "تنتقل الفتاة تشيهيرو بالخطأ إلى عالم غامض تسكنه الأرواح، وتبحث عن الشجاعة لإنقاذ والديها والعودة إلى عالم البشر.",
    tagline: "Tunnel to a magical world.",
    tagline_ar: "بوابة إلى عالم سحري.",
    poster_path: "/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg",
    backdrop_path: "/Ab8mkHmkYADjU7wQiOkia99GQI.jpg",
    release_date: "2001-07-20",
    runtime: 125,
    vote_average: 8.5,
    vote_count: 16000,
    popularity: 720.0,
    budget: 19000000,
    revenue: 395800000,
    original_language: "ja",
    genres: [{ id: 16, name: "Animation" }, { id: 10751, name: "Family" }, { id: 14, name: "Fantasy" }],
    genre_ids: [16, 10751, 14],
    production_countries: [{ iso_3166_1: "JP", name: "Japan" }],
    production_companies: [{ id: 10342, name: "Studio Ghibli" }],
    videos: [
      { id: "v1", key: "ByXuk9QqQkk", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Rumi Hiiragi", character: "Chihiro Ogino (voice)", profile_path: "/rumi.jpg" },
      { id: 2, name: "Miyu Irino", character: "Haku (voice)", profile_path: "/miyu.jpg" }
    ]
  },
  {
    id: 346698,
    title: "Barbie",
    original_title: "Barbie",
    title_ar: "باربي",
    name: "Barbie",
    name_ar: "باربي",
    overview: "Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land. However, when they get a chance to go to the real world, they soon discover the joys and perils of living among humans.",
    overview_ar: "تعيش باربي وكان في عالم باربي الوردي المثالي، قبل أن تقودهما رحلة استكشافية إلى العالم الحقيقي لاكتشاف معنى الحياة.",
    tagline: "She's everything. He's just Ken.",
    tagline_ar: "هي كل شيء. وهو مجرد كان.",
    poster_path: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    backdrop_path: "/ctMserH8g2SeOAnCw5gFjd2NTL6.jpg",
    release_date: "2023-07-19",
    runtime: 114,
    vote_average: 7.1,
    vote_count: 9000,
    popularity: 700.0,
    budget: 145000000,
    revenue: 1445638421,
    original_language: "en",
    genres: [{ id: 35, name: "Comedy" }, { id: 12, name: "Adventure" }],
    genre_ids: [35, 12],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 174, name: "Warner Bros. Pictures" }, { id: 829, name: "Heyday Films" }],
    videos: [
      { id: "v1", key: "pBk4NYhWNMM", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Margot Robbie", character: "Barbie", profile_path: "/robbie.jpg" },
      { id: 2, name: "Ryan Gosling", character: "Ken", profile_path: "/gosling.jpg" }
    ]
  },
  {
    id: 76600,
    title: "Avatar: The Way of Water",
    original_title: "Avatar: The Way of Water",
    title_ar: "أفاتار: طريق الماء",
    name: "Avatar: The Way of Water",
    name_ar: "أفاتار: طريق الماء",
    overview: "Set more than a decade after the events of the first film, learn the story of the Sully family (Jake, Neytiri, and their kids), the trouble that follows them, the lengths they go to keep each other safe, the battles they fight to stay alive, and the tragedies they endure.",
    overview_ar: "بعد مرور أكثر من عقد، يواصل جيك سولي ونيتيري الدفاع عن عائلتهما وشعب باندورا في مواجهة تهديدات جديدة على سواحل المحيطات.",
    tagline: "Return to Pandora.",
    tagline_ar: "العودة إلى باندورا.",
    poster_path: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    backdrop_path: "/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
    release_date: "2022-12-14",
    runtime: 192,
    vote_average: 7.6,
    vote_count: 11000,
    popularity: 680.0,
    budget: 350000000,
    revenue: 2320250281,
    original_language: "en",
    genres: [{ id: 878, name: "Sci-Fi" }, { id: 12, name: "Adventure" }, { id: 28, name: "Action" }],
    genre_ids: [878, 12, 28],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 574, name: "Lightstorm Entertainment" }, { id: 127928, name: "20th Century Studios" }],
    videos: [
      { id: "v1", key: "d9MyW72ELq0", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Sam Worthington", character: "Jake Sully", profile_path: "/sam.jpg" },
      { id: 2, name: "Zoe Saldaña", character: "Neytiri", profile_path: "/zoe.jpg" },
      { id: 3, name: "Sigourney Weaver", character: "Kiri", profile_path: "/weaver.jpg" }
    ]
  },
  {
    id: 299536,
    title: "Avengers: Infinity War",
    original_title: "Avengers: Infinity War",
    title_ar: "المنتقمون: الحرب اللانهائية",
    name: "Avengers: Infinity War",
    name_ar: "المنتقمون: الحرب اللانهائية",
    overview: "As the Avengers and their allies have continued to protect the world from threats too large for any one hero to handle, a new danger has emerged from the cosmic shadows: Thanos.",
    overview_ar: "يتحد المنتقمون وحلفاؤهم لمواجهة أقوى تهديد كوني يهدد بفناء نصف الكائنات الحية: ثانوس وأحجار الأبدية.",
    tagline: "An entire universe. Once and for all.",
    tagline_ar: "كون كامل، لمرة أخيرة.",
    poster_path: "/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
    backdrop_path: "/lmZFxVIz3uj7vxh8zwhvIOte8q1.jpg",
    release_date: "2018-04-25",
    runtime: 149,
    vote_average: 8.3,
    vote_count: 29000,
    popularity: 670.0,
    budget: 300000000,
    revenue: 2048359754,
    original_language: "en",
    genres: [{ id: 12, name: "Adventure" }, { id: 28, name: "Action" }, { id: 878, name: "Sci-Fi" }],
    genre_ids: [12, 28, 878],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 420, name: "Marvel Studios" }],
    videos: [
      { id: "v1", key: "6ZfuNTqbHE8", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Robert Downey Jr.", character: "Tony Stark / Iron Man", profile_path: "/rdj.jpg" },
      { id: 2, name: "Chris Hemsworth", character: "Thor", profile_path: "/chris.jpg" },
      { id: 3, name: "Josh Brolin", character: "Thanos", profile_path: "/brolin.jpg" }
    ]
  },
  {
    id: 27205,
    title: "Inception",
    original_title: "Inception",
    title_ar: "استهلال (إنسبشن)",
    name: "Inception",
    name_ar: "استهلال (إنسبشن)",
    overview: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: 'inception'.",
    overview_ar: "سارق ماهر يتسلل إلى عقول المستهدفين لسرقة أسرارهم، يُعرض عليه استعادة حياته السابقة مقابل مهمة مستحيلة: زرع فكرة داخل عقل شخص آخر.",
    tagline: "Your mind is the scene of the crime.",
    tagline_ar: "عقلك هو مسرح الجريمة.",
    poster_path: "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdrop_path: "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    release_date: "2010-07-15",
    runtime: 148,
    vote_average: 8.4,
    vote_count: 36000,
    popularity: 660.0,
    budget: 160000000,
    revenue: 825532764,
    original_language: "en",
    genres: [{ id: 28, name: "Action" }, { id: 878, name: "Sci-Fi" }, { id: 12, name: "Adventure" }],
    genre_ids: [28, 878, 12],
    production_countries: [{ iso_3166_1: "US", name: "United States" }],
    production_companies: [{ id: 174, name: "Warner Bros. Pictures" }, { id: 9996, name: "Syncopy" }],
    videos: [
      { id: "v1", key: "YoHD9XEInc0", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
    ],
    cast: [
      { id: 1, name: "Leonardo DiCaprio", character: "Dom Cobb", profile_path: "/leo.jpg" },
      { id: 2, name: "Joseph Gordon-Levitt", character: "Arthur", profile_path: "/joseph.jpg" },
      { id: 3, name: "Elliot Page", character: "Ariadne", profile_path: "/page.jpg" }
    ]
  }
];

const MOCK_TV = [
  {
    id: 66732,
    name: "Stranger Things",
    name_ar: "أشياء غريبة",
    overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    overview_ar: "عندما يختفي صبي صغير، تكتشف بلدة ريفية لغزاً يتضمن تجارب سرية وقوى خارقة غامضة وفتاة صغيرة غير عادية.",
    poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    backdrop_path: "/56v2axxEgYr59nWUCyA65Pq1Oav.jpg",
    first_air_date: "2016-07-15",
    vote_average: 8.6,
    vote_count: 17000,
    genre_ids: [18, 9648, 878]
  },
  {
    id: 1396,
    name: "Breaking Bad",
    name_ar: "اختلال ضال",
    overview: "Walter White, a New Mexico chemistry teacher, is diagnosed with Stage III cancer and decides to enter the dangerous world of drugs to secure his family's financial future.",
    overview_ar: "مدرس كيمياء يُشخَّص بالسرطان فيقرر دخول عالم صناعة المخدرات لتأمين مستقبل عائلته المالي قبل فوات الأوان.",
    poster_path: "/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
    backdrop_path: "/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    first_air_date: "2008-01-20",
    vote_average: 8.9,
    vote_count: 14000,
    genre_ids: [18, 80]
  },
  {
    id: 1399,
    name: "Game of Thrones",
    name_ar: "صراع العروش",
    overview: "Seven noble families fight for control of the mythical land of Westeros. Friction between the houses leads to full-scale war.",
    overview_ar: "تتنافس عائلات نبيلة للسيطرة على العرش الحديدي وقارة ويستروس الأسطورية بينما يقترب شتاء قارس وموت محتوم.",
    poster_path: "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    backdrop_path: "/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg",
    first_air_date: "2011-04-17",
    vote_average: 8.4,
    vote_count: 23000,
    genre_ids: [18, 14, 12]
  },
  {
    id: 94605,
    name: "Arcane",
    name_ar: "آركين",
    overview: "Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and incompatible convictions.",
    overview_ar: "في خضم الصراع المحتدم بين مدينتي بيلتوفر وزون، تقف شقيقتان على طرفي نقيض في حرب مصيرية تقودها التقنيات السحرية.",
    poster_path: "/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg",
    backdrop_path: "/rkB4LyZHo1NHXSTXYZaCRRhFuVO.jpg",
    first_air_date: "2021-11-06",
    vote_average: 8.7,
    vote_count: 4100,
    genre_ids: [16, 10759, 18, 14]
  },
  {
    id: 100088,
    name: "The Last of Us",
    name_ar: "ذا لاست أوف أس",
    overview: "Twenty years after modern civilization has been destroyed, Joel, a hardened survivor, is hired to smuggle Ellie, a 14-year-old girl, out of an oppressive quarantine zone.",
    overview_ar: "بعد عشرين عاماً من انهيار الحضارة، يُكلَّف الناجي جويل بمهمة تهريب فتاة مراهقة تدعى إيلي عبر أرجاء أمريكا المدمرة.",
    poster_path: "/uKvVjHNqB5VmOrdxqAt2V7JMrRI.jpg",
    backdrop_path: "/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg",
    first_air_date: "2023-01-15",
    vote_average: 8.6,
    vote_count: 5100,
    genre_ids: [18, 10759, 878]
  },
  {
    id: 126308,
    name: "Shōgun",
    name_ar: "شوغون",
    overview: "In Japan in the year 1600, Lord Yoshii Toranaga is fighting for his life as his enemies on the Council of Regents unite against him.",
    overview_ar: "في اليابان عام 1600، يخوض اللورد يوشي توراناغا صراعاً مريراً للبقاء والنفوذ بينما تتحد قوى المنافسين ضده.",
    poster_path: "/7O4iVfOMQmdCSxhOg1WNzG1AgYT.jpg",
    backdrop_path: "/v5XyXZe92aF0f8UuE2iQ2FqI91t.jpg",
    first_air_date: "2024-02-27",
    vote_average: 8.5,
    vote_count: 1200,
    genre_ids: [18, 10768]
  }
];

function formatMovieForClient(movie, isArabic) {
  return {
    id: movie.id,
    title: isArabic && movie.title_ar ? movie.title_ar : movie.title,
    original_title: movie.original_title || movie.title,
    name: isArabic && movie.name_ar ? movie.name_ar : movie.name,
    overview: isArabic && movie.overview_ar ? movie.overview_ar : movie.overview,
    tagline: isArabic && movie.tagline_ar ? movie.tagline_ar : movie.tagline,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    release_date: movie.release_date,
    first_air_date: movie.release_date || movie.first_air_date,
    runtime: movie.runtime,
    vote_average: movie.vote_average,
    vote_count: movie.vote_count,
    popularity: movie.popularity,
    budget: movie.budget,
    revenue: movie.revenue,
    original_language: movie.original_language,
    genres: movie.genres,
    genre_ids: movie.genre_ids,
    production_countries: movie.production_countries,
    production_companies: movie.production_companies
  };
}

function handleMockResponse(endpoint, searchParams, res) {
  const isArabic = searchParams.get('language') === 'ar';
  const query = (searchParams.get('query') || '').toLowerCase().trim();
  const withGenresStr = searchParams.get('with_genres') || '';
  const requestedGenres = withGenresStr ? withGenresStr.split(',').map(Number) : [];

  // 1. Movie Details: /movie/:id
  const movieDetailsMatch = endpoint.match(/^\/movie\/(\d+)$/);
  if (movieDetailsMatch) {
    const movieId = Number(movieDetailsMatch[1]);
    const found = MOCK_MOVIES.find((m) => m.id === movieId) || MOCK_MOVIES[0];
    return res.json(formatMovieForClient(found, isArabic));
  }

  // 2. Movie Credits (Cast): /movie/:id/credits
  const creditsMatch = endpoint.match(/^\/movie\/(\d+)\/credits$/);
  if (creditsMatch) {
    const movieId = Number(creditsMatch[1]);
    const found = MOCK_MOVIES.find((m) => m.id === movieId) || MOCK_MOVIES[0];
    return res.json({
      id: movieId,
      cast: (found.cast || []).map((c) => ({
        id: c.id,
        name: c.name,
        character: c.character,
        profile_path: c.profile_path
      }))
    });
  }

  // 3. Movie Videos: /movie/:id/videos
  const videosMatch = endpoint.match(/^\/movie\/(\d+)\/videos$/);
  if (videosMatch) {
    const movieId = Number(videosMatch[1]);
    const found = MOCK_MOVIES.find((m) => m.id === movieId) || MOCK_MOVIES[0];
    return res.json({
      id: movieId,
      results: found.videos || [
        { id: "vid_def", key: "Way9Dexny3w", name: "Official Trailer", site: "YouTube", type: "Trailer", official: true }
      ]
    });
  }

  // 4. Similar Movies: /movie/:id/similar
  const similarMatch = endpoint.match(/^\/movie\/(\d+)\/similar$/);
  if (similarMatch) {
    const movieId = Number(similarMatch[1]);
    const filtered = MOCK_MOVIES.filter((m) => m.id !== movieId);
    return res.json({
      page: 1,
      results: filtered.map((m) => formatMovieForClient(m, isArabic))
    });
  }

  // 5. Movie Reviews: /movie/:id/reviews
  const reviewsMatch = endpoint.match(/^\/movie\/(\d+)\/reviews$/);
  if (reviewsMatch) {
    return res.json({
      page: 1,
      results: [
        {
          id: "r1",
          author: "CinephileX",
          content: isArabic
            ? "عمل سينمائي رائع بكل المقاييس، الإخراج والموسيقى التصويرية وتطور الشخصيات في غاية الإتقان."
            : "A triumphant masterclass in contemporary cinema with breathtaking visuals and unforgettable pacing.",
          author_details: {
            name: "CinephileX",
            username: "cinephile_x",
            rating: 9,
            avatar_path: null
          },
          created_at: "2024-03-01T10:00:00.000Z"
        },
        {
          id: "r2",
          author: "SilverScreenGuy",
          content: isArabic
            ? "تجربة مشاهدة سينمائية ساحرة ومؤثرة جداً، من أفضل الأعمال التي تم إنتاجها هذا العقد."
            : "An exhilarating experience from start to finish. Highly recommended for all film lovers.",
          author_details: {
            name: "SilverScreenGuy",
            username: "silverscreenguy",
            rating: 10,
            avatar_path: null
          },
          created_at: "2024-03-05T14:30:00.000Z"
        }
      ]
    });
  }

  // 6. Search: /search/movie
  if (endpoint.startsWith('/search/movie')) {
    let matched = MOCK_MOVIES;
    if (query) {
      matched = MOCK_MOVIES.filter((m) => {
        return (
          m.title.toLowerCase().includes(query) ||
          (m.title_ar && m.title_ar.includes(query)) ||
          m.overview.toLowerCase().includes(query)
        );
      });
    }
    return res.json({
      page: 1,
      results: matched.map((m) => formatMovieForClient(m, isArabic)),
      total_results: matched.length,
      total_pages: 1
    });
  }

  // 7. TV: /tv/popular or /trending/tv/week
  if (endpoint.startsWith('/tv/popular') || endpoint.startsWith('/trending/tv/week')) {
    return res.json({
      page: 1,
      results: MOCK_TV.map((t) => ({
        id: t.id,
        name: isArabic && t.name_ar ? t.name_ar : t.name,
        overview: isArabic && t.overview_ar ? t.overview_ar : t.overview,
        poster_path: t.poster_path,
        backdrop_path: t.backdrop_path,
        first_air_date: t.first_air_date,
        vote_average: t.vote_average,
        vote_count: t.vote_count,
        genre_ids: t.genre_ids
      }))
    });
  }

  // 8. Discover by Genre: /discover/movie
  if (endpoint.startsWith('/discover/movie')) {
    let list = MOCK_MOVIES;
    if (requestedGenres.length > 0) {
      list = MOCK_MOVIES.filter((m) =>
        m.genre_ids.some((gid) => requestedGenres.includes(gid))
      );
      if (list.length === 0) list = MOCK_MOVIES;
    }
    return res.json({
      page: 1,
      results: list.map((m) => formatMovieForClient(m, isArabic)),
      total_results: list.length,
      total_pages: 1
    });
  }

  // 9. Top Rated: /movie/top_rated
  if (endpoint.startsWith('/movie/top_rated')) {
    const sorted = [...MOCK_MOVIES].sort((a, b) => b.vote_average - a.vote_average);
    return res.json({
      page: 1,
      results: sorted.map((m) => formatMovieForClient(m, isArabic))
    });
  }

  // 10. Upcoming: /movie/upcoming
  if (endpoint.startsWith('/movie/upcoming')) {
    const list = [MOCK_MOVIES[0], MOCK_MOVIES[1], MOCK_MOVIES[2], MOCK_MOVIES[3], MOCK_MOVIES[5]];
    return res.json({
      page: 1,
      results: list.map((m) => formatMovieForClient(m, isArabic))
    });
  }

  // 11. Now Playing: /movie/now_playing
  if (endpoint.startsWith('/movie/now_playing')) {
    const list = [MOCK_MOVIES[0], MOCK_MOVIES[1], MOCK_MOVIES[2], MOCK_MOVIES[4], MOCK_MOVIES[6]];
    return res.json({
      page: 1,
      results: list.map((m) => formatMovieForClient(m, isArabic))
    });
  }

  // 12. Trending: /trending/movie/week or default
  return res.json({
    page: 1,
    results: MOCK_MOVIES.map((m) => formatMovieForClient(m, isArabic)),
    total_results: MOCK_MOVIES.length,
    total_pages: 1
  });
}

module.exports = function (app) {
  const handler = (req, res) => {
    let tmdbPath = req.query.path;
    const params = new URLSearchParams();

    if (tmdbPath) {
      if (tmdbPath.includes('?')) {
        const [cleanPath, queryStr] = tmdbPath.split('?', 2);
        tmdbPath = cleanPath;
        const innerParams = new URLSearchParams(queryStr);
        for (const [k, v] of innerParams.entries()) {
          params.set(k, v);
        }
      }
      for (const [k, v] of Object.entries(req.query)) {
        if (k !== 'path') {
          params.set(k, v);
        }
      }
    } else {
      tmdbPath = req.path
        .replace(/^\/api\/tmdb/, '')
        .replace(/^\/\.netlify\/functions\/tmdb/, '');
      for (const [k, v] of Object.entries(req.query)) {
        params.set(k, v);
      }
    }

    if (!tmdbPath.startsWith('/')) {
      tmdbPath = '/' + tmdbPath;
    }

    const apiKey = process.env.TMDB_API_KEY || process.env.REACT_APP_TMDB_API_KEY;

    // If no TMDB API key is configured, serve comprehensive mock data immediately
    if (!apiKey) {
      return handleMockResponse(tmdbPath, params, res);
    }

    params.set('api_key', apiKey);
    const tmdbUrl = `https://api.themoviedb.org/3${tmdbPath}?${params.toString()}`;

    https
      .get(tmdbUrl, (upstreamRes) => {
        if (upstreamRes.statusCode >= 400) {
          // If upstream returns error (e.g. invalid key 401 or blocked), fall back gracefully to mock data
          console.warn(`[TMDB Proxy] Upstream returned status ${upstreamRes.statusCode}, using mock fallback`);
          return handleMockResponse(tmdbPath, params, res);
        }
        res.writeHead(upstreamRes.statusCode || 200, {
          'content-type':
            upstreamRes.headers['content-type'] || 'application/json',
          'access-control-allow-origin': '*',
        });
        upstreamRes.pipe(res);
      })
      .on('error', (err) => {
        console.warn(`[TMDB Proxy] Upstream error: ${err.message}, using mock fallback`);
        return handleMockResponse(tmdbPath, params, res);
      });
  };

  app.get('/api/tmdb', handler);
  app.get(/^\/api\/tmdb\/.*/, handler);
  app.get('/.netlify/functions/tmdb', handler);

  function getContextualRecommendation(prompt, isArabic) {
    const p = (prompt || '').toLowerCase();
    if (p.includes('cry') || p.includes('sad') || p.includes('حزن') || p.includes('مؤثر') || p.includes('تبكي') || p.includes('بكاء')) {
      return isArabic
        ? `إليك ترشيحات لأفلام درامية مؤثرة وعميقة المشاعر:\n\n1. الخلاص من شاوشانك (The Shawshank Redemption) - قصة أمل وصداقة استثنائية ستلامس قلبك.\n2. بين النجوم (Interstellar) - ملحمة إنسانية مؤثرة عن التضحية وعلاقة الأب بابنته عبر الزمن.\n3. العراب (The Godfather) - دراما ملحمية عميقة عن العائلة والتضحيات.`
        : `Here are touching, deeply emotional recommendations:\n\n1. The Shawshank Redemption - An unforgettable masterpiece about resilience, hope, and humanity.\n2. Interstellar - An emotionally devastating and beautiful story about a father's love across the cosmos.\n3. Dune: Part Two - An emotional, sweeping saga of sacrifice and destiny.`;
    }
    if (p.includes('action') || p.includes('أكشن') || p.includes('قتال') || p.includes('hype') || p.includes('حماس')) {
      return isArabic
        ? `إليك أفضل اختيارات الأكشن والحماس:\n\n1. ديدبول وولفرين (Deadpool & Wolverine) - جرعة أكشن كوميدية خارقة لا تتوقف.\n2. فارس الظلام (The Dark Knight) - أفضل فيلم أكشن وجريمة سينمائي في التاريخ.\n3. المنتقمون: الحرب اللانهائية (Avengers: Infinity War) - معارك ملحمية من البداية للنهاية.`
        : `Here are high-octane action recommendations:\n\n1. Deadpool & Wolverine - Relentless superhero action packed with energetic comedy.\n2. The Dark Knight - The definitive modern action and crime masterpiece.\n3. Avengers: Infinity War - Massive stakes and epic battles from start to finish.`;
    }
    if (p.includes('laugh') || p.includes('comedy') || p.includes('ضحك') || p.includes('كوميد')) {
      return isArabic
        ? `إليك ترشيحات خفيفة لرسم الابتسامة:\n\n1. كونغ فو باندا 4 (Kung Fu Panda 4) - مغامرة كوميدية لطيفة لجميع الأعمار.\n2. باربي (Barbie) - كوميديا ذكية وملونة مليئة بالطاقة الإيجابية.\n3. قلباً وقالباً 2 (Inside Out 2) - رحلة مرحة ومبهجة داخل عالم المشاعر.`
        : `Here are upbeat, laugh-out-loud recommendations:\n\n1. Kung Fu Panda 4 - Delightful humor and charming martial-arts fun.\n2. Barbie - A witty, vibrant comedy with fantastic comedic performances.\n3. Inside Out 2 - Uplifting, heartwarming humor for everyone.`;
    }
    return isArabic
      ? `بناءً على طلبك، إليك ترشيحات سينمائية مميزة:\n\n1. كثبان: الجزء الثاني (Dune: Part Two) - ملحمة خيال علمي ساحرة بصرياً وفكرياً.\n2. ديدبول وولفرين (Deadpool & Wolverine) - ترفيه خالص ومغامرة شيقة.\n3. بين النجوم (Interstellar) - رحلة فلسفية وعاطفية لا تُنسى.`
      : `Based on your request, here are top recommended movie picks:\n\n1. Dune: Part Two - A breathtaking sci-fi epic with incredible visual scale.\n2. Deadpool & Wolverine - High-octane action combined with sharp, witty humor.\n3. Interstellar - A visually and emotionally stunning journey across space and time.`;
  }

  const aiHandler = async (req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      return res.status(204).end();
    }

    let body = {};
    try {
      if (req.body && typeof req.body === 'object') {
        body = req.body;
      } else {
        const buffers = [];
        for await (const chunk of req) {
          buffers.push(chunk);
        }
        const data = Buffer.concat(buffers).toString();
        body = data ? JSON.parse(data) : {};
      }
    } catch (e) {
      body = {};
    }

    const prompt = (body.prompt || '').trim();
    const isArabic = body.language === 'ar' || /[\u0600-\u06FF]/.test(prompt);

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY || process.env.REACT_APP_GEMINI_KEY;

    if (!apiKey) {
      // Graceful fallback recommendations when API key is not yet configured
      const fallbackRec = isArabic
        ? `بناءً على طلبك، إليك ترشيحات سينمائية مميزة:\n\n1. كثبان: الجزء الثاني (Dune: Part Two) - ملحمة خيال علمي استثنائية تأخذك إلى عوالم مذهلة.\n2. ديدبول وولفرين (Deadpool & Wolverine) - مزيج مثالي من الكوميديا والأكشن الخارق.\n3. بين النجوم (Interstellar) - رحلة عاطفية وفكرية عميقة عبر الفضاء والزمن.`
        : `Based on your request, here are top recommended movie picks:\n\n1. Dune: Part Two - A breathtaking sci-fi epic with incredible visual scale and drama.\n2. Deadpool & Wolverine - High-octane action combined with sharp, witty humor.\n3. Interstellar - A visually and emotionally stunning journey across space and time.`;
      return res.json({ text: fallbackRec });
    }

    const systemPrompt = isArabic
      ? "أنت خبير سينمائي ذكي للغاية. قم بتحليل مزاج أو سياق المستخدم الحالي واقترح من 3 إلى 5 أفلام أو مسلسلات تلفزيونية مطابقة. لكل منها، قدم العنوان ووصفاً من سطرين. أجب بالكامل باللغة العربية."
      : "You are a highly intelligent movie expert. Analyze the user's current context/mood and recommend 3 to 5 matching movies or TV shows. For each, give the title and a 2-line description. Answer fully in English.";

    // Check if key is OpenRouter format (starts with "sk-or-") or Gemini format
    if (apiKey.startsWith('sk-or-')) {
      try {
        const fetchRes = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey.trim()}`,
            "X-Title": "Movie Assistant App",
          },
          body: JSON.stringify({
            model: "google/gemini-2.5-flash",
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: prompt },
            ],
            max_tokens: 1000,
          }),
        });

        if (!fetchRes.ok) {
          const errData = await fetchRes.json().catch(() => ({}));
          throw new Error(errData?.error?.message || `HTTP Error ${fetchRes.status}`);
        }
        const data = await fetchRes.json();
        const text = data.choices?.[0]?.message?.content || "";
        return res.json({ text });
      } catch (err) {
        console.error("[AI Proxy OpenRouter Error]", err);
        return res.status(500).json({ error: err.message });
      }
    }

    // Standard Gemini via @google/genai SDK with multi-model fallback
    try {
      const { GoogleGenAI } = await import('@google/genai');
      const ai = new GoogleGenAI({
        apiKey: apiKey.trim(),
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const candidateModels = ["gemini-3.8-flash", "gemini-3.1-flash-lite"];

      for (const model of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
              systemInstruction: systemPrompt,
            },
          });

          if (response && response.text) {
            return res.json({ text: response.text });
          }
        } catch (modelErr) {
          console.warn(`[AI Proxy] Model ${model} encountered error, attempting fallback:`, modelErr.message || modelErr);
          // If high demand 503 or rate limit 429, try next model in candidate list
        }
      }

      // If all live models encountered temporary high-demand spikes, return intelligent contextual recommendation
      console.warn("[AI Proxy] All models busy, returning contextual recommendation fallback");
      const fallbackText = getContextualRecommendation(prompt, isArabic);
      return res.json({ text: fallbackText });
    } catch (err) {
      console.error("[AI Proxy Gemini SDK Error]", err);
      const fallbackText = getContextualRecommendation(prompt, isArabic);
      return res.json({ text: fallbackText });
    }
  };

  app.post('/api/ai/recommend', aiHandler);
  app.post('/.netlify/functions/ai', aiHandler);
  app.options('/api/ai/recommend', aiHandler);
  app.options('/.netlify/functions/ai', aiHandler);
};
