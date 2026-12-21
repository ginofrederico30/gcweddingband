/* ============================================
   Good Company Wedding Band — Client Portal
   ============================================ */

/* ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_TTL, and DB are defined in firebase-db.js */


/* ---- SEED SONG LIST ---- */
/* genre values: "funk" | "throwback" | "hits" | "motown" | "rock"               */
/* Funk & Disco (26), 90s/00s/10s Throwbacks (27), Today's Hits (10),            */
/* Motown & Soul (13), Rock (9) — total 85                                        */
const SEED_SONGS = [
  { title: "1999",                                         artist: "Prince",                           lead: "Matt",      genre: "funk"      },
  { title: "Ain't It Fun",                                 artist: "Paramore",                         lead: "Savannah",  genre: "throwback" },
  { title: "Ain't No Mountain High Enough",                artist: "Marvin Gaye",                      lead: "Ian/Savannah", genre: "motown" },
  { title: "All Night Long",                               artist: "Lionel Richie",                    lead: "Ian",       genre: "motown"    },
  { title: "All the Small Things",                         artist: "blink-182",                        lead: "Matt",      genre: "throwback" },
  { title: "All Your'n",                                   artist: "Tyler Childers",                   lead: "Matt",      genre: "hits"      },
  { title: "Are You Gonna Be My Girl",                     artist: "Jet",                              lead: "Ian/Savannah", genre: "throwback" },
  { title: "Blame It on the Boogie",                       artist: "The Jacksons",                     lead: "Ian",       genre: "funk"      },
  { title: "Boogie Shoes",                                 artist: "KC & The Sunshine Band",           lead: "Matt",      genre: "funk"      },
  { title: "Brick House",                                  artist: "Commodores",                       lead: "Ian",       genre: "funk"      },
  { title: "Bust a Move",                                  artist: "Young MC",                         lead: "Ian",       genre: "funk"      },
  { title: "Cake By the Ocean",                            artist: "DNCE",                             lead: "Savannah",  genre: "throwback" },
  { title: "Can't Take My Eyes Off You",                   artist: "Frankie Valli",                    lead: "TBD",       genre: "motown"    },
  { title: "Canned Heat",                                  artist: "Jamiroquai",                       lead: "Ian",       genre: "funk"      },
  { title: "Celebration",                                  artist: "Kool & The Gang",                  lead: "Gino",      genre: "funk"      },
  { title: "Come and Get Your Love",                       artist: "Redbone",                          lead: "Ian",       genre: "rock"      },
  { title: "Come On Eileen",                               artist: "Dexys Midnight Runners",           lead: "Matt",      genre: "rock"      },
  { title: "Coming Home",                                  artist: "Leon Bridges",                     lead: "TBD",       genre: "throwback" },
  { title: "Crazy in Love",                                artist: "Beyoncé",                          lead: "Savannah",  genre: "throwback" },
  { title: "Dancing in the Moonlight",                     artist: "King Harvest",                     lead: "Ian",       genre: "rock"      },
  { title: "Dancing On My Own",                            artist: "Robyn",                            lead: "TBD",       genre: "throwback" },
  { title: "Dancing on the Ceiling",                       artist: "Lionel Richie",                    lead: "Ian",       genre: "motown"    },
  { title: "Dancing Queen",                                artist: "ABBA",                             lead: "Savannah",  genre: "funk"      },
  { title: "December 1963 (Oh, What a Night)",             artist: "Frankie Valli & The Four Seasons", lead: "Matt",      genre: "funk"      },
  { title: "Don't Start Now",                              artist: "Dua Lipa",                         lead: "Savannah",  genre: "hits"      },
  { title: "Dreams",                                       artist: "Fleetwood Mac",                    lead: "Lee",       genre: "rock"      },
  { title: "Fade Into You",                                artist: "Mazzy Star",                       lead: "TBD",       genre: "throwback" },
  { title: "Funkytown",                                    artist: "Lipps Inc.",                       lead: "Savannah",  genre: "funk"      },
  { title: "Get Down On It",                               artist: "Kool & The Gang",                  lead: "Gino",      genre: "funk"      },
  { title: "Gimme! Gimme! Gimme!",                         artist: "ABBA",                             lead: "Savannah",  genre: "funk"      },
  { title: "Give It To Me Baby",                           artist: "Rick James",                       lead: "Matt",      genre: "funk"      },
  { title: "Give It Up",                                   artist: "KC and the Sunshine Band",         lead: "TBD",       genre: "funk"      },
  { title: "HOT TO GO!",                                   artist: "Chappell Roan",                    lead: "Savannah",  genre: "hits"      },
  { title: "Heaven",                                       artist: "Los Lonely Boys",                  lead: "Lee",       genre: "throwback" },
  { title: "Hot Stuff",                                    artist: "Donna Summer",                     lead: "Savannah",  genre: "funk"      },
  { title: "How Bizarre",                                  artist: "OMC",                              lead: "Lee",       genre: "throwback" },
  { title: "I Got You (I Feel Good)",                      artist: "James Brown",                      lead: "TBD",       genre: "motown"    },
  { title: "I Wanna Be Your Lover",                        artist: "Prince",                           lead: "Matt",      genre: "funk"      },
  { title: "I Wanna Dance With Somebody",                  artist: "Whitney Houston",                  lead: "Savannah",  genre: "motown"    },
  { title: "I Wish",                                       artist: "Stevie Wonder",                    lead: "Ian",       genre: "motown"    },
  { title: "If I Ain't Got You",                           artist: "Alicia Keys",                      lead: "Savannah",  genre: "throwback" },
  { title: "Ironic",                                       artist: "Alanis Morissette",                lead: "TBD",       genre: "throwback" },
  { title: "Le Freak",                                     artist: "CHIC",                             lead: "Ian",       genre: "funk"      },
  { title: "Levitating",                                   artist: "Dua Lipa",                         lead: "Savannah",  genre: "hits"      },
  { title: "Lil Boo Thang",                                artist: "Paul Russell",                     lead: "Matt",      genre: "hits"      },
  { title: "Linger",                                       artist: "The Cranberries",                  lead: "TBD",       genre: "throwback" },
  { title: "Love Story",                                   artist: "Taylor Swift",                     lead: "Savannah",  genre: "throwback" },
  { title: "Man I Need",                                   artist: "Olivia Dean",                      lead: "Savannah",  genre: "hits"      },
  { title: "Man! I Feel Like a Woman",                     artist: "Shania Twain",                     lead: "Savannah",  genre: "throwback" },
  { title: "Mr. Brightside",                               artist: "The Killers",                      lead: "Nick",      genre: "throwback" },
  { title: "Murder On the Dancefloor",                     artist: "Sophie Ellis-Bextor",              lead: "Savannah",  genre: "throwback" },
  { title: "Music For a Sushi Restaurant",                 artist: "Harry Styles",                     lead: "Matt",      genre: "hits"      },
  { title: "My Girl",                                      artist: "The Temptations",                  lead: "Ian",       genre: "motown"    },
  { title: "Party in the U.S.A.",                          artist: "Miley Cyrus",                      lead: "Savannah",  genre: "throwback" },
  { title: "Pick Up the Pieces",                           artist: "Average White Band",               lead: "N/A",       genre: "funk"      },
  { title: "Pink Pony Club",                               artist: "Chappell Roan",                    lead: "Savannah",  genre: "hits"      },
  { title: "Play That Funky Music",                        artist: "Wild Cherry",                      lead: "Ian",       genre: "funk"      },
  { title: "Proud Mary",                                   artist: "Tina Turner",                      lead: "TBD",       genre: "motown"    },
  { title: "Red Wine Supernova",                           artist: "Chappell Roan",                    lead: "Savannah",  genre: "hits"      },
  { title: "Reelin' In The Years",                         artist: "Steely Dan",                       lead: "Savannah",  genre: "rock"      },
  { title: "Rich Girl",                                    artist: "Daryl Hall & John Oates",          lead: "Savannah",  genre: "rock"      },
  { title: "Semi-Charmed Life",                            artist: "Third Eye Blind",                  lead: "Matt",      genre: "throwback" },
  { title: "September",                                    artist: "Earth, Wind & Fire",               lead: "Matt",      genre: "funk"      },
  { title: "Sex On Fire",                                  artist: "Kings of Leon",                    lead: "TBD",       genre: "throwback" },
  { title: "Shake Your Body (Down to the Ground)",         artist: "The Jacksons",                     lead: "Matt",      genre: "funk"      },
  { title: "Shining Star",                                 artist: "Earth, Wind & Fire",               lead: "Ian",       genre: "funk"      },
  { title: "Signed, Sealed, Delivered (I'm Yours)",        artist: "Stevie Wonder",                    lead: "Ian",       genre: "motown"    },
  { title: "Sir Duke",                                     artist: "Stevie Wonder",                    lead: "Ian",       genre: "motown"    },
  { title: "Stayin' Alive",                                artist: "Bee Gees",                         lead: "Ian",       genre: "funk"      },
  { title: "Sunday Morning",                               artist: "Maroon 5",                         lead: "Ian",       genre: "throwback" },
  { title: "Superstition",                                 artist: "Stevie Wonder",                    lead: "Ian",       genre: "motown"    },
  { title: "Tennessee Whiskey",                            artist: "Chris Stapleton",                  lead: "Savannah",  genre: "throwback" },
  { title: "Tequila",                                      artist: "The Champs",                       lead: "N/A",       genre: "rock"      },
  { title: "The Impressions That I Get",                   artist: "The Mighty Mighty Bosstones",      lead: "TBD",       genre: "throwback" },
  { title: "The Real Slim Shady",                          artist: "Eminem",                           lead: "Matt",      genre: "throwback" },
  { title: "This Will Be (An Everlasting Love)",           artist: "Natalie Cole",                     lead: "Savannah",  genre: "motown"    },
  { title: "Treasure",                                     artist: "Bruno Mars",                       lead: "Matt",      genre: "throwback" },
  { title: "Unwritten",                                    artist: "Natasha Bedingfield",              lead: "Savannah",  genre: "throwback" },
  { title: "Uptown Funk",                                  artist: "Mark Ronson ft. Bruno Mars",       lead: "Ian",       genre: "throwback" },
  { title: "Valerie",                                      artist: "Mark Ronson ft. Amy Winehouse",    lead: "Savannah",  genre: "throwback" },
  { title: "We Are Family",                                artist: "Sister Sledge",                    lead: "Savannah",  genre: "funk"      },
  { title: "What a Wonderful World",                       artist: "Louis Armstrong",                  lead: "Savannah",  genre: "motown"    },
  { title: "WHERE IS MY HUSBAND!",                         artist: "RAYE",                             lead: "Savannah",  genre: "hits"      },
  { title: "You Are the Best Thing",                       artist: "Ray LaMontagne",                   lead: "Matt",      genre: "throwback" },
  { title: "You Can Call Me Al",                           artist: "Paul Simon",                       lead: "TBD",       genre: "rock"      },
  { title: "You Make Me Feel Like Dancing",                artist: "Leo Sayer",                        lead: "Ian",       genre: "funk"      },
  { title: "You Make My Dreams (Come True)",               artist: "Daryl Hall & John Oates",          lead: "Matt",      genre: "rock"      },
  { title: "You're the One That I Want",                   artist: "John Travolta & Olivia Newton-John", lead: "Ian/Savannah", genre: "funk"  },
  { title: "You Sexy Thing",                               artist: "Hot Chocolate",                    lead: "Ian",       genre: "funk"      },
];

/* ---- SPOTIFY 30-SECOND PREVIEW URLs ---- */
/* Extracted from the band's public playlist (4zLig4YfOnxEKUn2Vri0U0).          */
/* Keys are SEED_SONGS titles lowercased. 2 songs not in playlist have no entry. */
const SPOTIFY_PREVIEWS = {
  "1999":                                        "https://p.scdn.co/mp3-preview/07a94d38c55fc8ace1a3d1efc8f2f42202ada12e",
  "ain't it fun":                                "https://p.scdn.co/mp3-preview/75fcf967520ab9dfc043833e9b2a86c2882228be",
  "ain't no mountain high enough":               "https://p.scdn.co/mp3-preview/7301aee11d8646c25071e0825b0794aa609092db",
  "all night long":                              "https://p.scdn.co/mp3-preview/a1b7a67aa91cc95fc0c4e534bb10e1fbe528e7ee",
  "all the small things":                        "https://p.scdn.co/mp3-preview/b1447b8d76183737ea2ebd10f70da6292904f833",
  "all your'n":                                  "https://p.scdn.co/mp3-preview/a4b3324cedc9f7a1e23d3e992a251120e6a727ce",
  "are you gonna be my girl":                    "https://p.scdn.co/mp3-preview/f1fe6d0f585d5ea6ad5ad9fa1fdecf5e7d3d9f2c",
  "blame it on the boogie":                      "https://p.scdn.co/mp3-preview/f790f6441226f16e55a75064289e5eb7a573332d",
  "boogie shoes":                                "https://p.scdn.co/mp3-preview/9f097853f1dc200b807623d045eaa04da7ac3d7f",
  "brick house":                                 "https://p.scdn.co/mp3-preview/8e3acac4d6f2cda5ad2b8e62cf6ebc8001bcf6f4",
  "bust a move":                                 "https://p.scdn.co/mp3-preview/3703536d893b08110cae971a23ef1fbf7ae8d942",
  "cake by the ocean":                           "https://p.scdn.co/mp3-preview/f42a9a2157e1b4653ffe9c54c3bb9357c293ead6",
  "can't take my eyes off you":                  "https://p.scdn.co/mp3-preview/939506d451586f6be13d48a3f7cb980ac5f996be",
  "canned heat":                                 "https://p.scdn.co/mp3-preview/17bed183741cd92a306cc7b129514b972ba54c89",
  "celebration":                                 "https://p.scdn.co/mp3-preview/1ba26bd1583538201bbd9c8b9d822b2d340eb301",
  "come and get your love":                      "https://p.scdn.co/mp3-preview/beb70a209af1e258ff3af3a01c92cc6a7295c7bb",
  "come on eileen":                              "https://p.scdn.co/mp3-preview/33413b567fcf367cc538874b5e33fd077b0d4b07",
  "coming home":                                 "https://p.scdn.co/mp3-preview/3ee8253c3f5db313817cfb3da33bb628ceb2f6e0",
  "crazy in love":                               "https://p.scdn.co/mp3-preview/28d167ea8ccdb4740f163bf0cf44df80ad69f980",
  "dancing in the moonlight":                    "https://p.scdn.co/mp3-preview/7a9886f285cbed054d2209c1076094f573f97de2",
  "dancing on my own":                           "https://p.scdn.co/mp3-preview/7d025c444ac68bb2f20e48dd0259d68af79a5198",
  "dancing on the ceiling":                      "https://p.scdn.co/mp3-preview/c48366f931efb095562e7a23f267319f989c0bcd",
  "dancing queen":                               "https://p.scdn.co/mp3-preview/1116076e3d1538852d6605ada1fd7130c8fc75a5",
  "december 1963 (oh, what a night)":            "https://p.scdn.co/mp3-preview/51effd871c92f7eb6ff43e9d16028e554db1c12d",
  "don't start now":                             "https://p.scdn.co/mp3-preview/9e280fe5460e415f6da318071609e1823feba309",
  "dreams":                                      "https://p.scdn.co/mp3-preview/30d63954de3ee9c0bc3600a4560260cb252d4fbd",
  "fade into you":                               "https://p.scdn.co/mp3-preview/0dcffaf83437720696060e3a836b91eb9f47bba3",
  "funkytown":                                   "https://p.scdn.co/mp3-preview/3a15c77315dbea93c031b0ae8eaabcccee602d5c",
  "get down on it":                              "https://p.scdn.co/mp3-preview/0759da9804568d6c1028681a1b23ce779977454b",
  "gimme! gimme! gimme!":                        "https://p.scdn.co/mp3-preview/02603b1ac0f95d780cdda0f09ed9c19cdb53089f",
  "give it to me baby":                          "https://p.scdn.co/mp3-preview/7dbba52d35481410cb39c0422567f8f532f180e6",
  "give it up":                                  "https://p.scdn.co/mp3-preview/f892b08401b50a582fe8ccd81d9416297803294f",
  "hot to go!":                                  "https://p.scdn.co/mp3-preview/75ffd47fee75208bb0bd42858de25e23b0b13091",
  "heaven":                                      "https://p.scdn.co/mp3-preview/64e2e4f1fa5c45bcc52f8a9db8414e89d54bb63e",
  "hot stuff":                                   "https://p.scdn.co/mp3-preview/41b2a6c3665934c39d9ed36dd951180fed53740c",
  "how bizarre":                                 "https://p.scdn.co/mp3-preview/40c2fe9c2b6afcb51314ff06a7e0ffdb91f6d2bc",
  "i got you (i feel good)":                     "https://p.scdn.co/mp3-preview/8a9fac11f510a6d5d6cd6ff903f6e8cd0c43dd54",
  "i wanna be your lover":                       "https://p.scdn.co/mp3-preview/69de400e0693832707ef2d5fa0ef3260e3fe99b9",
  "i wanna dance with somebody":                 "https://p.scdn.co/mp3-preview/6d13b049b24af1bef77aa4d366c088c316ca1b65",
  "i wish":                                      "https://p.scdn.co/mp3-preview/4c07b0f47c516e5242f0233c76549fefcd753a38",
  "if i ain't got you":                          "https://p.scdn.co/mp3-preview/2d1fd54c4a4147b43e1eb79c00380e36818a2546",
  "ironic":                                      "https://p.scdn.co/mp3-preview/c99e623830575b8db26ce67e8312ad9bf6552355",
  "le freak":                                    "https://p.scdn.co/mp3-preview/241942ca79687b09271455f78e210fbc7d8de553",
  "levitating":                                  "https://p.scdn.co/mp3-preview/a0e86dd9b06f44569f6dc159a889579dc5b279ba",
  "lil boo thang":                               "https://p.scdn.co/mp3-preview/7aef1c351e8f59daf51276c842516e7267e6ca7d",
  "linger":                                      "https://p.scdn.co/mp3-preview/c2ade0c30699cf50fb83f3a6b1e743d4a52a44dc",
  "love story":                                  "https://p.scdn.co/mp3-preview/7bc39c6033766fc816be39a0a6af4c81d0faffe1",
  "man i need":                                  "https://p.scdn.co/mp3-preview/0a36635f94b4e44e6e4f5b7edb3f501d458812d9",
  "man! i feel like a woman":                    "https://p.scdn.co/mp3-preview/7741ab88338abbf62b0ab19f58230044fd52cda5",
  "mr. brightside":                              "https://p.scdn.co/mp3-preview/848b1bd5544e82f62f9cfcec65362d0f5369781f",
  "murder on the dancefloor":                    "https://p.scdn.co/mp3-preview/340bdf7b29f2725f0353cb77cc8f6996cdc9fbe8",
  "music for a sushi restaurant":                "https://p.scdn.co/mp3-preview/e3e77ccb5480c79cbca57f397442e9fb5995ad3c",
  "my girl":                                     "https://p.scdn.co/mp3-preview/a38a2f0fc30ffe90ecae49b9789517338c5ea193",
  "party in the u.s.a.":                         "https://p.scdn.co/mp3-preview/b2ba87ea556f5c9f44c947b176ccec21da3e612f",
  "pick up the pieces":                          "https://p.scdn.co/mp3-preview/bedf045bbaf123f3df052fdfef7d3fa9275cf586",
  "pink pony club":                              "https://p.scdn.co/mp3-preview/064dd33ec1b86bb205a7e6875a247d61da32e8e9",
  "play that funky music":                       "https://p.scdn.co/mp3-preview/4b3c574d2e102bf5140c29d2934f2f0d5dc7bfcf",
  "proud mary":                                  "https://p.scdn.co/mp3-preview/9794a7ef0fe44a1d86e179a8b8f5ec8678c14f98",
  "red wine supernova":                          "https://p.scdn.co/mp3-preview/e0017925ff70bc4a7d3f3eb64d757bc5d450db6c",
  "reelin' in the years":                        "https://p.scdn.co/mp3-preview/08fcfd47f12bef5b57ec18eb4a9e4b11481392c3",
  "rich girl":                                   "https://p.scdn.co/mp3-preview/246e1cdfbc760791fa34b2ac697259b6c3598009",
  "semi-charmed life":                           "https://p.scdn.co/mp3-preview/3c46a9f2954735cab673dd930ddc7d5e1a2fd1f5",
  "september":                                   "https://p.scdn.co/mp3-preview/5c241e847beb7556341f97d6bbea4ab9e41a99cc",
  "sex on fire":                                 "https://p.scdn.co/mp3-preview/6806855988e246016413cc8a34a2afe862f3988d",
  "shake your body (down to the ground)":        "https://p.scdn.co/mp3-preview/3dcda2124dfeb9ede30ada6f5296cde3b705e77f",
  "shining star":                                "https://p.scdn.co/mp3-preview/a4c23dbe7fd3df08c7cfa559a3600680b8b9c433",
  "signed, sealed, delivered (i'm yours)":       "https://p.scdn.co/mp3-preview/a5b72edb206044aa54a6fc19325903b8c3ea9c02",
  "sir duke":                                    "https://p.scdn.co/mp3-preview/5ae5258492617cf3d463b717e8a28fc59243f449",
  "stayin' alive":                               "https://p.scdn.co/mp3-preview/80f18af7b4bdd7bd2e95d55bb85dcec92dfdfff0",
  "sunday morning":                              "https://p.scdn.co/mp3-preview/41f14a5612da8fdf53a11d03fb2e705ef3ba2084",
  "superstition":                                "https://p.scdn.co/mp3-preview/b7b70cda4f3c1bff01624cca71f6defb8cebcc37",
  "tennessee whiskey":                           "https://p.scdn.co/mp3-preview/1bdfec5610e444c97a8a70893739b1ba2163b950",
  "tequila":                                     "https://p.scdn.co/mp3-preview/085342e6507ab9202f6b51385e89efd8361e29d3",
  "the impressions that i get":                  "https://p.scdn.co/mp3-preview/79ee09e0ad91c83e587833459508959532a074af",
  "the real slim shady":                         "https://p.scdn.co/mp3-preview/a3cb1372a99a0944063b535182eef6ad80d43087",
  "this will be (an everlasting love)":          "https://p.scdn.co/mp3-preview/ec7e346ae360a1056256fdb813e0961a6e9b5f46",
  "treasure":                                    "https://p.scdn.co/mp3-preview/2265c5b16b2e19f65da045df41cf2b4b8fd66ea3",
  "unwritten":                                   "https://p.scdn.co/mp3-preview/e32457b2d3dde164da91f38052f4f636ce4ddba3",
  "uptown funk":                                 "https://p.scdn.co/mp3-preview/67ea20051d23a47d74becbe982285c5320dbe577",
  "valerie":                                     "https://p.scdn.co/mp3-preview/7c1f773fee487c3fdc15fd8b0ee6a3a388b341d3",
  "we are family":                               "https://p.scdn.co/mp3-preview/c8e62c272be0fd81117f2059aaa6b5eaaa1e5b73",
  "what a wonderful world":                      "https://p.scdn.co/mp3-preview/09b846edd2af989c00a282fe8a6d3fa6cd479500",
  "where is my husband!":                        "https://p.scdn.co/mp3-preview/0194ff4186a1f53bff2cdf6d7660289ca8eb0e7e",
  "you are the best thing":                      "https://p.scdn.co/mp3-preview/4610a2b53f927185bc3a0d11369cc392c434b4f9",
  "you can call me al":                          "https://p.scdn.co/mp3-preview/d9144f35328ebf1e07dea90119171fcf468e9f45",
  "you make me feel like dancing":               "https://p.scdn.co/mp3-preview/8d6039ebe4c4c26eb72cc57b859a6ef3f72ad869",
  "you make my dreams (come true)":              "https://p.scdn.co/mp3-preview/5f096f9722067db33f1453ea8804725ca15ac5bf",
  "you're the one that i want":                  "https://p.scdn.co/mp3-preview/884b80e276aa1c46c5061b205acf1a85fe855e88",
  "you sexy thing":                              "https://p.scdn.co/mp3-preview/cf7d6e0e8f7cb98c438805bbb5631fbc45891e3f",
};

/* Global audio player — one preview at a time */
var _previewAudio = null;
var _previewBtn   = null;

/* Frozen set of song IDs that are "new" to a given client for this browser session.
   Keyed by clientId. Computed once when the selector is first opened, never updated
   mid-session so songs can't jump in/out while the client is clicking checkboxes. */
var _newSongIds = {};

function toggleSongPreview(btn) {
  var url = btn.dataset.previewUrl;
  if (_previewBtn === btn && _previewAudio && !_previewAudio.paused) {
    _previewAudio.pause();
    btn.innerHTML = '<i class="fas fa-play"></i>';
    return;
  }
  if (_previewAudio) {
    _previewAudio.pause();
    if (_previewBtn) { _previewBtn.innerHTML = '<i class="fas fa-play"></i>'; }
  }
  _previewBtn = btn;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
  _previewAudio = new Audio(url);
  _previewAudio.volume = 0.8;
  _previewAudio.play().then(function() {
    btn.innerHTML = '<i class="fas fa-pause"></i>';
  }).catch(function() {
    btn.innerHTML = '<i class="fas fa-play"></i>';
  });
  _previewAudio.addEventListener('ended', function() {
    if (_previewBtn === btn) { btn.innerHTML = '<i class="fas fa-play"></i>'; _previewBtn = null; }
  });
  _previewAudio.addEventListener('error', function() {
    if (_previewBtn === btn) { btn.innerHTML = '<i class="fas fa-play"></i>'; _previewBtn = null; }
  });
}

/* Lead lookup by title — used to migrate existing songs that lack the lead field */
const LEAD_BY_TITLE = {};
SEED_SONGS.forEach(s => { LEAD_BY_TITLE[s.title.toLowerCase()] = s.lead; });

/* Key lookup by title — used to seed key field onto existing songs */
const KEY_BY_TITLE = {
  "1999":"F","ain't it fun":"E","ain't no mountain high enough":"Bm -> Cm",
  "all night long":"Ab","all the small things":"C","all your'n":"B",
  "are you gonna be my girl":"A","blame it on the boogie":"Eb","boogie shoes":"B",
  "brick house":"Am","bust a move":"Em","cake by the ocean":"Em","canned heat":"Dm",
  "celebration":"Ab","come and get your love":"D","come on eileen":"F -> C -> D",
  "crazy in love":"Dm","dancing in the moonlight":"Eb","dancing on the ceiling":"C -> D",
  "dancing queen":"A","december 1963 (oh, what a night)":"C","don't start now":"Bm",
  "dreams":"F","funkytown":"C","get down on it":"Em","gimme! gimme! gimme!":"Dm",
  "give it to me baby":"C#m","give it up":"Eb","heaven":"F#","hot stuff":"Gm",
  "hot to go!":"F#","how bizarre":"C","i wanna be your lover":"Bb",
  "i wanna dance with somebody":"E -> F#","i wish":"Ebm","if i ain't got you":"G",
  "le freak":"Am","levitating":"Bm","lil boo thang":"C","love story":"D -> E",
  "man i need":"Db","man! i feel like a woman":"Bb","mr. brightside":"Db",
  "music for a sushi restaurant":"F#","my girl":"C -> D","pick up the pieces":"Fm",
  "pink pony club":"F#","play that funky music":"Em -> Gm -> Am",
  "reelin' in the years":"A","rich girl":"F","semi-charmed life":"G","september":"A",
  "shake your body (down to the ground)":"G","shining star":"E",
  "signed, sealed, delivered (i'm yours)":"F","sir duke":"B","stayin' alive":"Fm",
  "sunday morning":"C","superstition":"Ebm","tennessee whiskey":"A","tequila":"F",
  "the impressions that i get":"E","the real slim shady":"Cm",
  "this will be (an everlasting love)":"G -> Bb","treasure":"G","unwritten":"F",
  "uptown funk":"Dm","valerie":"Eb","we are family":"A","what a wonderful world":"D",
  "where is my husband!":"Bbm","you are the best thing":"Bb","you can call me al":"F",
  "you make me feel like dancing":"E -> F#","you make my dreams (come true)":"E",
  "you sexy thing":"F",
};

/* DB is defined in firebase-db.js (Firestore-backed cache layer) */

/* ============================================
   INIT — seed songs on first load
   ============================================ */
function initSeedData() {
  if (!DB.getMasterSongs().length) {
    const songs = SEED_SONGS.map((s, i) => ({
      id: 'seed_' + i,
      title: s.title,
      artist: s.artist,
      lead: s.lead || '',
      addedAt: 1
    }));
    DB.setMasterSongs(songs);
  } else {
    const songs = DB.getMasterSongs();
    let changed = false;

    // Migrate: fill in missing lead fields
    songs.filter(s => !s.lead && s.lead !== '').forEach(s => {
      const lead = LEAD_BY_TITLE[s.title.toLowerCase()];
      s.lead = (lead !== undefined) ? lead : '';
      changed = true;
    });

    // Migrate: fill in missing key fields
    songs.filter(s => s.key === undefined).forEach(s => {
      const key = KEY_BY_TITLE[s.title.toLowerCase()];
      if (key !== undefined) { s.key = key; changed = true; }
    });

    // Migrate: correct known title typos (safe — client selections use id, not title)
    const TITLE_FIXES = {
      'Man! I Feel Like a Woman!': 'Man! I Feel Like a Woman'
    };
    songs.forEach(s => {
      if (TITLE_FIXES[s.title]) { s.title = TITLE_FIXES[s.title]; changed = true; }
    });

    if (changed) DB.setMasterSongs(songs);
  }
}

/* ============================================
   AUTH — Firebase-backed
   ============================================ */
let _currentSession = null; // { role, email, clientId }
let _adminSession   = null; // saved admin session while impersonating a client
function getSession() { return _currentSession; }

function logout() {
  _currentSession = null;
  _adminSession   = null;
  _auth.signOut().then(() => { showView('view-login'); updateNav(null); });
}

function impersonateClient(clientId) {
  const client = DB.getClients().find(c => c.id === clientId);
  if (!client) return;
  _adminSession   = _currentSession;
  _currentSession = { role: 'client', email: client.email, clientId };
  const displayName = client.spouseName ? client.name + ' & ' + client.spouseName : client.name;
  document.getElementById('impersonate-banner-name').textContent = displayName;
  document.getElementById('impersonate-banner').classList.remove('hidden');
  document.body.classList.add('is-impersonating');
  updateNav(_currentSession);
  renderClientDash(clientId);
  showView('view-client-dash');
  setNavSection('Client Portal');
}

function exitImpersonation() {
  _currentSession = _adminSession;
  _adminSession   = null;
  document.getElementById('impersonate-banner').classList.add('hidden');
  document.body.classList.remove('is-impersonating');
  updateNav(_currentSession);
  renderAdminDash();
  showView('view-admin-dash');
  setNavSection('Admin Portal');
}

/* ============================================
   VIEW ROUTING
   ============================================ */
const VIEWS = [
  'view-login', 'view-admin-dash', 'view-admin-client',
  'view-admin-songs', 'view-master-contract', 'view-client-dash', 'view-contract',
  'view-songs', 'view-checklist', 'view-ceremony'
];

function showView(id) {
  VIEWS.forEach(v => {
    const el = document.getElementById(v);
    if (el) el.classList.toggle('hidden', v !== id);
  });
  window.scrollTo(0, 0);
}

function updateNav(session) {
  const section    = document.getElementById('pnav-section');
  const userEl     = document.getElementById('pnav-user');
  const logoutEl   = document.getElementById('pnav-logout');
  const artistLink = document.getElementById('pnav-artist-view');
  const myPortalLink = document.getElementById('pnav-my-portal');
  if (myPortalLink) myPortalLink.classList.toggle('hidden', !session || !!_adminSession || session.role !== 'admin');
  if (!session) {
    section.textContent = '';
    userEl.textContent  = '';
    logoutEl.classList.add('hidden');
    if (artistLink) artistLink.classList.add('hidden');
    return;
  }
  if (_adminSession) {
    // Impersonating a client — hide logout/artist link to prevent accidental signout
    section.textContent = 'Client Portal';
    userEl.textContent  = _adminSession.email;
    logoutEl.classList.add('hidden');
    if (artistLink) artistLink.classList.add('hidden');
  } else {
    section.textContent = session.role === 'admin' ? 'Admin Portal' : 'Client Portal';
    userEl.textContent  = session.email;
    logoutEl.classList.remove('hidden');
    if (artistLink) artistLink.classList.toggle('hidden', session.role !== 'admin');
  }
}

function setNavSection(text) {
  document.getElementById('pnav-section').textContent = text;
}

/* ============================================
   TOAST
   ============================================ */
let _toastTimer;
function showToast(msg, duration) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  t.classList.remove('hidden');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.classList.add('hidden'), 300);
  }, duration || 2800);
}

/* ============================================
   MODALS
   ============================================ */
function openModal(id)  { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

/* ============================================
   HELPERS
   ============================================ */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

function fmtDate(val) {
  if (!val) return '—';
  const [y, m, d] = val.split('-');
  if (!y || !m || !d) return val;
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return months[parseInt(m,10)-1] + ' ' + parseInt(d,10) + ', ' + y;
}

function fmtDateFromTimestamp(ts) {
  if (!ts) return '—';
  return new Date(ts).toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
}

function fmtMoney(val) {
  if (val === null || val === undefined || val === '') return '—';
  const n = parseFloat(val);
  if (isNaN(n)) return '—';
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function fmtTime12(val) {
  if (!val) return '—';
  const [hStr, mStr] = val.split(':');
  const h = parseInt(hStr, 10);
  const m = mStr || '00';
  const ampm = h >= 12 ? 'PM' : 'AM';
  return (h % 12 || 12) + ':' + m + ' ' + ampm;
}
function fmtTimeSafe(val) {
  if (!val) return '—';
  if (val === 'TBD') return 'TBD';
  return fmtTime12(val);
}

function subtractMinutes(t, mins) {
  if (!t) return null;
  const [h, m] = t.split(':').map(Number);
  if (isNaN(h)) return null;
  const total = h * 60 + m - mins;
  const rh = Math.floor(((total % 1440) + 1440) % 1440 / 60);
  const rm = ((total % 1440) + 1440) % 1440 % 60;
  return String(rh).padStart(2,'0') + ':' + String(rm).padStart(2,'0');
}

function addMinutes(t, mins) {
  return subtractMinutes(t, -mins);
}

function escHtml(str) {
  return String(str || '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function flashSaved(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2200);
}

/* ---- Phone auto-format ---- */
function formatPhone(val) {
  const digits = val.replace(/\D/g, '').slice(0, 10);
  if (digits.length < 4)  return digits;
  if (digits.length < 7)  return '(' + digits.slice(0,3) + ') ' + digits.slice(3);
  return '(' + digits.slice(0,3) + ') ' + digits.slice(3,6) + '-' + digits.slice(6);
}

/* ============================================
   CONTRACT STATUS HELPERS
   ============================================ */
function contractStatus(cid) {
  const c = DB.getContract(cid);
  if (c.preSignedOutsidePortal) return { label: 'On File', cls: 'status-signed' };
  if (c.signedAt && c.adminSignedAt) return { label: 'Fully Executed', cls: 'status-signed' };
  if (c.signedAt) return { label: 'Awaiting Counter-Sig', cls: 'status-alert' };
  const hasAdmin = c.admin && (c.admin.clientName || c.admin.performanceFee);
  if (hasAdmin) return { label: 'Ready to Sign', cls: 'status-ready' };
  return { label: 'Pending', cls: 'status-pending' };
}

function checklistProgress(cid) {
  const cl = DB.getGCP(cid).checklist || {};

  const contract = DB.getContract(cid);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];

  // Core fields always counted
  const core = [
    'cl-arrival-time','cl-guest-arrival','cl-loadinlocation','cl-parking',
    'cl-parking-payment','cl-dressing-room',
    'cl-cocktail-sep','cl-cocktail-outdoor','cl-cocktail-start','cl-cocktail-end',
    'cl-coordinator','cl-coordinator-phone','cl-wifi-name','cl-wifi-pass','cl-stage-size','cl-outdoor',
    'cl-power','cl-reception-start','cl-dinner-time','cl-dinner-style',
    'cl-table-announce','cl-meals','cl-band-eat',
    'cl-first-dance','cl-first-dance-song','cl-first-dance-artist','cl-first-dance-length',
    'cl-dance-floor','cl-reception-end',
    'cl-attendance','cl-loadout',
    'cl-announce-party','cl-grand-entrance',
    'cl-spotify-dinner','cl-spotify-break'
  ];

  // Conditional sub-fields only count when parent toggle is Yes
  const required = [...core];
  if (cl['cl-cocktail-sep'] === 'Yes') {
    required.push('cl-cocktail-sep-location');
  }
  if (scope.includes('Jazz Cocktail Band')) {
    required.push('cl-cocktail-location','cl-cocktail-electric');
  }
  if (cl['cl-announce-party'] === 'Yes') {
    required.push('cl-announce-party-how','cl-party-names','cl-spotify-party');
  }
  if (cl['cl-grand-entrance'] === 'Yes') {
    required.push('cl-couple-announce','cl-spotify-couple');
  }
  const filled = required.filter(id => cl[id] !== '' && cl[id] != null).length;
  return Math.min(100, Math.round((filled / required.length) * 100));
}

function ceremonyProgress(cid) {
  const cer = DB.getGCP(cid).ceremony || {};
  const contract = DB.getContract(cid);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];
  const logistics = ['cer-start','cer-end','cer-officiant-mic','cer-readers-mic','cer-sep-location','cer-distance','cer-outdoor','cer-power'];
  let musicFields = [];
  if (scope.includes('Live Ceremony Music')) {
    musicFields = ['cer-live-family-song','cer-live-bride-song','cer-live-exit-song'];
  } else if (scope.includes('Ceremony Duties')) {
    musicFields = ['cer-duties-seating-link','cer-duties-family-link','cer-duties-bride-link','cer-duties-exit-link'];
  } else if (scope.includes('Hybrid Ceremony')) {
    musicFields = ['cer-hybrid-family-song','cer-hybrid-bride-song','cer-hybrid-exit-song'];
  }
  const required = [...logistics, ...musicFields];
  if (!required.length) return 0;
  let filled = required.filter(id => cer[id] !== '' && cer[id] != null).length;
  if (scope.includes('Hybrid Ceremony')) {
    const modesFilled = CEREMONY_MOMENTS.filter(k => cer['cer-hybrid-' + k + '-mode']).length;
    return Math.min(100, Math.round(((filled + modesFilled) / (required.length + CEREMONY_MOMENTS.length)) * 100));
  }
  return Math.min(100, Math.round((filled / required.length) * 100));
}

function _clientHasRequested(clientId, catalogSong) {
  const requests = DB.getGCP(clientId).songRequests || [];
  const normalize = s => (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  const t = normalize(catalogSong.title);
  const a = normalize(catalogSong.artist);
  return requests.some(r => {
    if (normalize(r.title) !== t) return false;
    const ra = normalize(r.artist);
    return !ra || !a || ra === a;
  });
}

function _clientHasStartedSelections(clientId) {
  // Mirrors the admin "NONE" display: a client has started only when they have
  // at least one song marked Priority/Yes or at least one song request.
  return countSelectedSongs(clientId) > 0;
}

function countNewSongs(clientId) {
  if (!countSelectedSongs(clientId)) return 0; // only show to clients who've started selecting
  const gcp      = DB.getGCP(clientId);
  const baseline = gcp.songsFirstViewedAt;
  if (!baseline) return 0;
  const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
  const cutoff = Date.now() - THIRTY_DAYS;
  const songs = gcp.songs || {};
  return DB.getMasterSongs().filter(s =>
    s.addedAt > baseline &&
    s.addedAt > cutoff &&
    !songs[s.id] &&
    !_clientHasRequested(clientId, s)
  ).length;
}

function countSelectedSongs(clientId) {
  const gcp     = DB.getGCP(clientId);
  const songs   = gcp.songs || {};
  const catalog = Object.values(songs).filter(v => v === 'Priority' || v === 'Yes').length;
  const reqs    = (gcp.songRequests || []).length;
  return catalog + reqs;
}

/* ============================================
   CONTRACT AUTO-CALC (admin side)
   ============================================ */
function parseMoney(val) {
  return parseFloat(String(val).replace(/[$,\s]/g, '')) || 0;
}

function fmtMoneyInput(val) {
  const n = parseMoney(val);
  if (!n) return '';
  return '$' + n.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2});
}

function calcContractTotals() {
  const fee   = parseMoney(document.getElementById('ac-performance-fee').value);
  const trans = parseMoney(document.getElementById('ac-transportation').value);
  const lodge = parseMoney(document.getElementById('ac-lodging').value);
  const total   = fee + trans + lodge;
  const deposit = total * 0.25;
  const balance = total - deposit;

  document.getElementById('ac-total-cost-display').textContent    = '$' + total.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2});
  document.getElementById('ac-deposit-display').textContent       = '$' + deposit.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2});
  document.getElementById('ac-final-balance-display').textContent = '$' + balance.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2});
}

/* ============================================
   BAND PAYOUTS (admin only)
   One payouts/{memberId}/gigs/{clientId} doc per member, saved on its own —
   never part of the contract record, so executed contracts are untouched.
   ============================================ */
const PAYOUT_KEYS   = ['reception', 'mc', 'cocktail', 'ceremony', 'travel'];
const PAYOUT_LABELS = { reception: 'Reception', mc: 'MC', cocktail: 'Cocktail', ceremony: 'Ceremony', travel: 'Travel' };
let _payoutRows = [];   // [{ id, name, active, included, sub, vals: { reception: number|null, ... } }]
let _payoutGigId = null;
let _subNameSuggestions = [];   // names of subs used on any gig, for the name field's suggestions

/* Blank cell = not entered (null); a typed 0 is a real $0 */
function parsePayoutCell(v) {
  const t = String(v || '').replace(/[$,\s]/g, '');
  if (t === '') return null;
  const n = parseFloat(t);
  return isNaN(n) ? null : Math.round(n * 100) / 100;
}
function fmtPayoutCell(n) { return n === null || n === undefined ? '' : fmtMoney(n); }
function fmtUSD(n) { return (n < 0 ? '-$' : '$') + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

function subPayoutRow(s) {
  const vals = {};
  PAYOUT_KEYS.forEach(k => { vals[k] = s && typeof s[k] === 'number' ? s[k] : null; });
  return { id: null, name: (s && s.name) || '', active: true, included: true, sub: true, vals };
}

async function renderPayoutsCard(clientId) {
  _payoutGigId = clientId;
  _payoutRows  = [];
  const wrap = document.getElementById('payouts-table-wrap');
  const statusEl = document.getElementById('payouts-status');
  document.getElementById('payouts-saved').classList.add('hidden');
  wrap.innerHTML = '<p class="payouts-empty">Loading band members…</p>';
  document.getElementById('payouts-breakdown').innerHTML = '';
  statusEl.textContent = '';

  let members, docs, subs, allSubs;
  try {
    members = await MDB.listMembers();
    [docs, subs, allSubs] = await Promise.all([
      MDB.getGigPayouts(clientId, members.map(m => m.id)),
      MDB.getGigSubs(clientId),
      MDB.getAllSubs()
    ]);
  } catch (e) {
    console.error('Payouts load error:', e);
    if (_payoutGigId === clientId) wrap.innerHTML = '<p class="payouts-empty">Could not load band payouts.</p>';
    return;
  }
  if (_payoutGigId !== clientId) return;   // admin opened another client meanwhile

  // Active members, plus deactivated members who were on this gig, then this gig's subs
  _payoutRows = members.filter(m => m.active || docs[m.id]).map(m => {
    const d = docs[m.id] || {};
    const vals = {};
    PAYOUT_KEYS.forEach(k => { vals[k] = typeof d[k] === 'number' ? d[k] : null; });
    const evDate = (DB.getContract(clientId).admin || {}).eventDate || ((DB.getClients().find(c => c.id === clientId) || {}).eventDate);
    const included = docs[m.id] ? d.included !== false : memberOnGigByDefault(m, evDate);
    return { id: m.id, name: m.name, active: m.active, included, sub: false, vals };
  }).concat((subs || []).map(subPayoutRow));
  _subNameSuggestions = [...new Set(Object.values(allSubs).flat().map(x => (x.name || '').trim()).filter(Boolean))].sort();

  const saved = Object.keys(docs).length > 0 || subs !== null;
  statusEl.textContent = saved ? 'Saved' : 'Not set';
  statusEl.className   = 'status-badge ' + (saved ? 'status-signed' : 'status-none');
  drawPayoutTable();
}

function drawPayoutTable(focusSubIndex) {
  const wrap = document.getElementById('payouts-table-wrap');
  const addBtn = '<button type="button" class="btn-ghost po-add-sub" id="po-add-sub"><i class="fas fa-user-plus"></i> Add substitute</button>';
  const datalist = `<datalist id="po-sub-names">${_subNameSuggestions.map(n => `<option value="${escHtml(n)}">`).join('')}</datalist>`;

  if (!_payoutRows.length) {
    wrap.innerHTML = '<p class="payouts-empty">No band members yet. Add them from My Portal → Band Members.</p>' + addBtn;
  } else {
    const head = '<tr><th class="po-member-col">Member</th>' + PAYOUT_KEYS.map(k => `<th>${PAYOUT_LABELS[k]}</th>`).join('') + '<th>Total</th></tr>';
    const nameCell = (r, i) => r.sub
      ? `<td class="po-member-col">
          <div class="po-sub-name">
            <button type="button" class="po-sub-remove" data-po-remove="${i}" title="Remove substitute" aria-label="Remove substitute"><i class="fas fa-times"></i></button>
            <input type="text" class="po-cell po-name-cell" data-po-name="${i}" value="${escHtml(r.name)}" placeholder="Substitute name" list="po-sub-names" aria-label="Substitute name">
            <em class="po-inactive">sub</em>
          </div>
        </td>`
      : `<td class="po-member-col">
          <label class="po-include" title="Include on this gig">
            <input type="checkbox" data-po-include="${i}"${r.included ? ' checked' : ''}>
            <span>${escHtml(r.name)}${r.active ? '' : ' <em class="po-inactive">inactive</em>'}</span>
          </label>
        </td>`;
    const body = _payoutRows.map((r, i) => `
      <tr data-po-row="${i}" class="${r.included ? '' : 'po-excluded'}${r.sub ? ' po-sub-row' : ''}">
        ${nameCell(r, i)}
        ${PAYOUT_KEYS.map(k => `<td><input type="text" inputmode="decimal" class="po-cell" data-po-cell="${i}" data-po-key="${k}"
            value="${escHtml(fmtPayoutCell(r.vals[k]))}" placeholder="—" aria-label="${escHtml(r.name || 'Substitute')} ${PAYOUT_LABELS[k]}"${r.included ? '' : ' disabled'}></td>`).join('')}
        <td class="po-total" data-po-row-total="${i}"></td>
      </tr>`).join('');
    const foot = '<tr><th class="po-member-col">Total</th>' + PAYOUT_KEYS.map(k => `<td data-po-col-total="${k}"></td>`).join('') + '<td class="po-total" data-po-grand></td></tr>';
    wrap.innerHTML = `<table class="payouts-table"><thead>${head}</thead><tbody>${body}</tbody><tfoot>${foot}</tfoot></table>` + addBtn + datalist;
  }

  wrap.querySelectorAll('[data-po-cell]').forEach(inp => {
    const row = _payoutRows[+inp.dataset.poCell];
    const key = inp.dataset.poKey;
    inp.addEventListener('focus', function() {
      const n = row.vals[key];
      this.value = n === null ? '' : String(n);
      this.select();
    });
    inp.addEventListener('input', function() {
      row.vals[key] = parsePayoutCell(this.value);
      markPayoutsDirty();
      updatePayoutTotals();
    });
    inp.addEventListener('blur', function() { this.value = fmtPayoutCell(row.vals[key]); });
  });
  wrap.querySelectorAll('[data-po-include]').forEach(cb => {
    cb.addEventListener('change', function() {
      const i = +this.dataset.poInclude;
      _payoutRows[i].included = this.checked;
      const tr = wrap.querySelector(`[data-po-row="${i}"]`);
      tr.classList.toggle('po-excluded', !this.checked);
      tr.querySelectorAll('.po-cell').forEach(c => { c.disabled = !this.checked; });
      markPayoutsDirty();
      updatePayoutTotals();
    });
  });
  wrap.querySelectorAll('[data-po-name]').forEach(inp => {
    inp.addEventListener('input', function() {
      _payoutRows[+this.dataset.poName].name = this.value;
      markPayoutsDirty();
    });
  });
  wrap.querySelectorAll('[data-po-remove]').forEach(btn => {
    btn.addEventListener('click', function() {
      _payoutRows.splice(+this.dataset.poRemove, 1);
      markPayoutsDirty();
      drawPayoutTable();
    });
  });
  document.getElementById('po-add-sub').addEventListener('click', () => {
    _payoutRows.push(subPayoutRow(null));
    markPayoutsDirty();
    drawPayoutTable(_payoutRows.length - 1);
  });
  if (focusSubIndex !== undefined) {
    const nameInp = wrap.querySelector(`[data-po-name="${focusSubIndex}"]`);
    if (nameInp) nameInp.focus();
  }
  updatePayoutTotals();
}

function markPayoutsDirty() {
  document.getElementById('payouts-saved').classList.add('hidden');
  const statusEl = document.getElementById('payouts-status');
  statusEl.textContent = 'Unsaved changes';
  statusEl.className   = 'status-badge status-pending';
}

/* Row/column totals + the business breakdown. Display only — never saved. */
function updatePayoutTotals() {
  const wrap = document.getElementById('payouts-table-wrap');
  const colTotals = {};
  PAYOUT_KEYS.forEach(k => { colTotals[k] = 0; });
  _payoutRows.forEach((r, i) => {
    const rowTotal = PAYOUT_KEYS.reduce((sum, k) => sum + (r.vals[k] || 0), 0);
    const cell = wrap.querySelector(`[data-po-row-total="${i}"]`);
    if (cell) cell.textContent = r.included ? fmtUSD(rowTotal) : '—';
    if (r.included) PAYOUT_KEYS.forEach(k => { colTotals[k] += r.vals[k] || 0; });
  });
  PAYOUT_KEYS.forEach(k => {
    const c = wrap.querySelector(`[data-po-col-total="${k}"]`);
    if (c) c.textContent = fmtUSD(colTotals[k]);
  });
  const bandPerf   = colTotals.reception + colTotals.mc + colTotals.cocktail + colTotals.ceremony;
  const bandTravel = colTotals.travel;
  const bandTotal  = bandPerf + bandTravel;
  const g = wrap.querySelector('[data-po-grand]');
  if (g) g.textContent = fmtUSD(bandTotal);

  // Contract side comes from the fee fields on screen: the contract form, or the
  // On File form for contracts signed outside the portal (blank there = not on file)
  const contract  = _payoutGigId ? DB.getContract(_payoutGigId) : {};
  const pre       = !!contract.preSignedOutsidePortal;
  const p         = pre ? 'ps-' : 'ac-';
  const fee       = parseMoney(document.getElementById(p + 'performance-fee').value);
  const travel    = parseMoney(document.getElementById(p + 'transportation').value);
  const lodging   = parseMoney(document.getElementById(p + 'lodging').value);
  const total     = fee + travel + lodging;
  const onFile    = !pre || total > 0;

  const line = (label, c, band, cls) => {
    const keeps = c - (band === null ? 0 : band);
    const over  = onFile && band !== null && band > c;
    return `<tr class="${cls || ''}${over ? ' po-over' : ''}">
      <th>${label}</th>
      <td>${onFile ? fmtUSD(c) : '<span class="po-muted">Not on file</span>'}</td>
      <td>${band === null ? '<span class="po-muted">n/a</span>' : fmtUSD(band)}</td>
      <td>${onFile ? fmtUSD(keeps) : '—'}${over ? ' <i class="fas fa-exclamation-triangle" title="Band payouts exceed the contract fee"></i>' : ''}</td>
    </tr>`;
  };
  const keepsTotal = total - bandTotal;
  const pct = onFile && total > 0 ? (keepsTotal / total * 100) : null;
  document.getElementById('payouts-breakdown').innerHTML = `
    <h4 class="form-section-label">Business Breakdown</h4>
    <div class="payouts-table-wrap">
      <table class="breakdown-table">
        <thead><tr><th></th><th>Contract</th><th>Band payouts</th><th>Business keeps</th></tr></thead>
        <tbody>
          ${line('Performance', fee, bandPerf)}
          ${line('Travel', travel, bandTravel)}
          ${line('Lodging', lodging, null)}
          ${line('Total', total, bandTotal, 'bd-total')}
        </tbody>
      </table>
    </div>
    ${pct !== null ? `<p class="bd-pct${keepsTotal < 0 ? ' po-over' : ''}">Business keeps <strong>${pct.toFixed(1)}%</strong> of the contract total.</p>` : ''}
    ${onFile ? '' : '<p class="bd-pct po-muted">No fees entered yet. Add them under Compensation in the contract details above.</p>'}`;
}

async function savePayouts() {
  const gigId = _payoutGigId;
  if (!gigId) return;
  // A sub with amounts needs a name; a sub row left completely blank is dropped
  const subRows = _payoutRows.filter(r => r.sub && (r.name.trim() || PAYOUT_KEYS.some(k => r.vals[k] !== null)));
  if (subRows.some(r => !r.name.trim())) { showToast('Give each substitute a name before saving.'); return; }
  const btn = document.getElementById('btn-save-payouts');
  btn.disabled = true;
  const rows = {};
  _payoutRows.filter(r => !r.sub).forEach(r => {
    rows[r.id] = { included: r.included, memberName: r.name };
    PAYOUT_KEYS.forEach(k => { rows[r.id][k] = r.vals[k]; });
  });
  const subs = subRows.map(r => {
    const o = { name: r.name.trim() };
    PAYOUT_KEYS.forEach(k => { o[k] = r.vals[k]; });
    return o;
  });
  try {
    await MDB.saveGigPayouts(gigId, rows, subs);
    if (_payoutGigId !== gigId) return;
    const statusEl = document.getElementById('payouts-status');
    statusEl.textContent = 'Saved';
    statusEl.className   = 'status-badge status-signed';
    document.getElementById('payouts-saved').classList.remove('hidden');
    showToast('Band payouts saved.');
  } catch (e) {
    console.error('Payouts save error:', e);
    showToast('Could not save payouts. Please try again.');
  } finally {
    btn.disabled = false;
  }
}

/* ============================================
   GOOGLE MAPS AUTOCOMPLETE (if key is configured)
   ============================================ */
function attachPlacesAutocomplete(inputId, types) {
  function init() {
    if (!window.google || !window.google.maps || !window.google.maps.places) return;
    const input = document.getElementById(inputId);
    if (!input) return;
    const ac = new window.google.maps.places.Autocomplete(input, {
      types: types || ['address'],
      componentRestrictions: { country: 'us' }
    });
    ac.addListener('place_changed', function() {
      const place = ac.getPlace();
      if (types && types[0] === 'establishment') {
        const addr = place.formatted_address || '';
        const name = place.name || '';
        input.value = name + (addr ? ', ' + addr : '');
      }
      input.dispatchEvent(new Event('input'));
    });
    // Mark as GM-enhanced so Nominatim doesn't double-attach
    input._gmAttached = true;
  }
  if (window._gmReady) { init(); }
  else { window._gmQueue = window._gmQueue || []; window._gmQueue.push(init); }
}


/* ============================================
   ADMIN DASHBOARD
   ============================================ */
/* Cocktail hour and ceremony type, shown as stamps on the dashboard (same set as the artist portal) */
const DASH_SERVICE_STAMPS = [
  { service: 'Jazz Cocktail Band',  label: 'Jazz Cocktail',   icon: 'fa-glass-martini-alt', cls: 'stamp-cocktail' },
  { service: 'Live Ceremony Music', label: 'Live Ceremony',   icon: 'fa-guitar',            cls: 'stamp-ceremony' },
  { service: 'Ceremony Duties',     label: 'Ceremony Duties', icon: 'fa-headphones',        cls: 'stamp-ceremony' },
  { service: 'Hybrid Ceremony',     label: 'Hybrid Ceremony', icon: 'fa-music',             cls: 'stamp-ceremony' },
];

/* Venue from the contract */
function dashLocation(c) {
  return (((DB.getContract(c.id).client || {}).venue) || '').trim();
}

function renderAdminDash() {
  const clients = DB.getClients();
  const statsEl = document.getElementById('admin-stats');
  const signed  = clients.filter(c => DB.getContract(c.id).signedAt).length;

  const awaitingCounter = clients.filter(c => { const ct = DB.getContract(c.id); return ct.signedAt && !ct.adminSignedAt; }).length;
  const executed        = clients.filter(c => { const ct = DB.getContract(c.id); return ct.signedAt && ct.adminSignedAt; }).length;

  statsEl.innerHTML = `
    <div class="stat-card"><div class="stat-number">${clients.length}</div><div class="stat-label">Clients</div></div>
    <div class="stat-card"><div class="stat-number">${executed}</div><div class="stat-label">Executed Contracts</div></div>
    <div class="stat-card"><div class="stat-number">${awaitingCounter}</div><div class="stat-label">Awaiting Counter-Sig</div></div>
    <div class="stat-card"><div class="stat-number">${DB.getMasterSongs().length}</div><div class="stat-label">Songs in Catalog</div></div>
  `;

  const today    = new Date().toISOString().slice(0, 10);
  const query    = (document.getElementById('client-search').value || '').toLowerCase();
  const filtered = clients
    .filter(c => c.name.toLowerCase().includes(query) || c.email.toLowerCase().includes(query));

  const upcoming = filtered
    .filter(c => !c.eventDate || c.eventDate >= today)
    .sort((a, b) => (a.eventDate || '9999').localeCompare(b.eventDate || '9999'));
  const past = filtered
    .filter(c => c.eventDate && c.eventDate < today)
    .sort((a, b) => b.eventDate.localeCompare(a.eventDate));

  const tbody = document.getElementById('clients-tbody');
  const noMsg = document.getElementById('no-clients-msg');

  if (!filtered.length) {
    tbody.innerHTML = '';
    noMsg.classList.remove('hidden');
    return;
  }
  noMsg.classList.add('hidden');

  function clientRow(c, isPast) {
    const cs          = contractStatus(c.id);
    const clProg      = checklistProgress(c.id);
    const cScope      = (DB.getContract(c.id).admin && DB.getContract(c.id).admin.scopeOfServices) || [];
    const hasCeremony = cScope.includes('Live Ceremony Music') || cScope.includes('Ceremony Duties') || cScope.includes('Hybrid Ceremony');
    const cerProg     = hasCeremony ? ceremonyProgress(c.id) : null;
    const stamps      = DASH_SERVICE_STAMPS.filter(st => cScope.includes(st.service))
      .map(st => `<span class="dash-service-stamp ${st.cls}"><i class="fas ${st.icon}"></i>${st.label}</span>`).join('');
    const location    = dashLocation(c);
    const cerCell     = hasCeremony
      ? `<div style="display:flex;align-items:center;gap:8px">
           <div class="gcp-progress-bar" style="width:80px"><div class="gcp-progress-fill" style="width:${cerProg}%"></div></div>
           <span style="font-size:11px;color:#999;font-family:var(--font-sans)">${cerProg}%</span>
         </div>`
      : `<span style="font-size:11px;color:#bbb;font-family:var(--font-sans);font-style:italic">N/A</span>`;
    return `
      <tr class="client-row${isPast ? ' past-event-row' : ''}" onclick="openClientDetail('${c.id}')">
        <td>
          <div class="table-client-name">${escHtml(c.name)}</div>
          ${location ? `<div class="table-client-location"><i class="fas fa-map-marker-alt"></i>${escHtml(location)}</div>` : ''}
          <div class="table-client-email">${escHtml(c.email)}</div>
          <div class="table-client-date-mobile">${fmtDate(c.eventDate) || '—'}</div>
          ${stamps ? `<div class="dash-service-stamps table-client-stamps-mobile">${stamps}</div>` : ''}
        </td>
        <td class="nowrap-cell">${fmtDate(c.eventDate) || '—'}</td>
        <td class="nowrap-cell"><span class="status-badge ${cs.cls}">${cs.label}</span></td>
        <td>${stamps ? `<div class="dash-service-stamps">${stamps}</div>` : '<span style="font-size:11px;color:#bbb;font-family:var(--font-sans);font-style:italic">N/A</span>'}</td>
        <td>
          <div style="display:flex;align-items:center;gap:8px">
            <div class="gcp-progress-bar" style="width:80px"><div class="gcp-progress-fill" style="width:${clProg}%"></div></div>
            <span style="font-size:11px;color:#999;font-family:var(--font-sans)">${clProg}%</span>
          </div>
        </td>
        <td>${cerCell}</td>
      </tr>`;
  }

  // Group upcoming by year
  const byYear = {};
  upcoming.forEach(c => {
    const year = (c.eventDate || '').slice(0, 4) || 'TBD';
    if (!byYear[year]) byYear[year] = [];
    byYear[year].push(c);
  });

  let html = '';
  Object.keys(byYear).sort().forEach(year => {
    html += `<tr class="year-header-row"><td colspan="6">${year === 'TBD' ? 'Date TBD' : year}</td></tr>`;
    html += byYear[year].map(c => clientRow(c)).join('');
  });

  // Past events section (most recent first)
  if (past.length) {
    html += `<tr class="past-divider-row"><td colspan="6"><i class="fas fa-history"></i>&nbsp; Past Events</td></tr>`;
    html += past.map(c => clientRow(c, true)).join('');
  }

  tbody.innerHTML = html;
}

/* ============================================
   ADMIN CLIENT DETAIL
   ============================================ */
let currentAdminClientId = null;
let _checklistClientId = null;
let _editingDanceId    = null;
let _editingSpeechId   = null;
let _clAutosaveTimer   = null;
let _clSavedMsgTimer   = null;

function renderPresignedEditFields(clientId) {
  const contract = DB.getContract(clientId);
  const a  = contract.admin  || {};
  const cl = contract.client || {};
  const g  = id => document.getElementById(id);
  const client2 = DB.getClients().find(c => c.id === clientId) || {};
  if (g('ps-event-date'))   g('ps-event-date').value   = a.eventDate        || client2.eventDate   || '';
  if (g('ps-venue'))        g('ps-venue').value         = cl.venue           || '';
  if (g('ps-start-time'))   g('ps-start-time').value   = cl.startTime       || '';
  if (g('ps-end-time'))     g('ps-end-time').value     = cl.endTime         || '';
  if (g('ps-contact-name')) g('ps-contact-name').value = cl.contactName     || client2.name        || '';
  if (g('ps-spouse-name'))  g('ps-spouse-name').value  = client2.spouseName || '';
  if (g('ps-phone'))        g('ps-phone').value         = cl.phone           || client2.phone       || '';
  if (g('ps-dress-code'))   g('ps-dress-code').value   = (DB.getGCP(clientId).checklist || {})['cl-dress-code'] || cl.dressCode || '';
  const saved = a.scopeOfServices || [];
  document.querySelectorAll('input[name="ps-scope-service"]').forEach(cb => {
    cb.checked = saved.includes(cb.value);
  });
  syncBandSizeLabels('ps-scope-service', g('ps-event-date') && g('ps-event-date').value);
  if (g('ps-performance-fee')) g('ps-performance-fee').value = fmtMoneyInput(a.performanceFee || '');
  if (g('ps-transportation'))  g('ps-transportation').value  = fmtMoneyInput(a.transportation || '');
  if (g('ps-lodging'))         g('ps-lodging').value         = fmtMoneyInput(a.lodging || '');
  calcPresignedTotal();
}

function calcPresignedTotal() {
  const el = document.getElementById('ps-total-cost-display');
  if (!el) return;
  const total = ['ps-performance-fee','ps-transportation','ps-lodging']
    .reduce((sum, id) => sum + parseMoney(document.getElementById(id).value), 0);
  el.textContent = '$' + total.toLocaleString('en-US', {minimumFractionDigits:2,maximumFractionDigits:2});
}

function savePresignedFields(clientId) {
  const contract = DB.getContract(clientId);
  if (!contract.admin)  contract.admin  = {};
  if (!contract.client) contract.client = {};
  const g = id => document.getElementById(id);
  contract.admin.eventDate       = g('ps-event-date')   ? g('ps-event-date').value   : contract.admin.eventDate || '';
  contract.admin.scopeOfServices = Array.from(document.querySelectorAll('input[name="ps-scope-service"]:checked')).map(cb => cb.value);
  if (g('ps-performance-fee')) {
    contract.admin.performanceFee = parseMoney(g('ps-performance-fee').value);
    contract.admin.transportation = parseMoney(g('ps-transportation').value);
    contract.admin.lodging        = parseMoney(g('ps-lodging').value);
    contract.admin.totalCost      = contract.admin.performanceFee + contract.admin.transportation + contract.admin.lodging;
  }
  contract.client.venue        = g('ps-venue')        ? g('ps-venue').value.trim()        : contract.client.venue    || '';
  contract.client.startTime    = g('ps-start-time')   ? g('ps-start-time').value           : contract.client.startTime  || '';
  contract.client.endTime      = g('ps-end-time')     ? g('ps-end-time').value             : contract.client.endTime    || '';
  contract.client.contactName  = g('ps-contact-name') ? g('ps-contact-name').value.trim()  : contract.client.contactName || '';
  contract.client.phone        = g('ps-phone')        ? g('ps-phone').value.trim()          : contract.client.phone      || '';
  contract.client.dressCode    = g('ps-dress-code')   ? g('ps-dress-code').value            : contract.client.dressCode  || '';
  // Keep the checklist (what the artist portal reads) in step with the pre-signed form
  const chk = DB.getGCP(clientId).checklist || {};
  if (g('ps-dress-code') && (chk['cl-dress-code'] || '') !== contract.client.dressCode) {
    DB.setGCPField(clientId, 'checklist', { ...chk, 'cl-dress-code': contract.client.dressCode });
  }
  // Sync event date and spouse name to client record
  const clients = DB.getClients();
  const client  = clients.find(c => c.id === clientId);
  if (client) {
    if (contract.admin.eventDate) client.eventDate = contract.admin.eventDate;
    if (g('ps-spouse-name')) client.spouseName = g('ps-spouse-name').value.trim() || client.spouseName || '';
    DB.setClients(clients);
  }
  DB.setContract(clientId, contract);
  showToast('Contract details saved.');
  renderAdminDash();
  showView('view-admin-dash');
}

function openClientDetail(clientId) {
  currentAdminClientId = clientId;
  const client   = DB.getClients().find(c => c.id === clientId);
  const contract = DB.getContract(clientId);

  document.getElementById('admin-client-name').textContent     = client.name;
  document.getElementById('admin-client-eventdate').textContent = client.eventDate ? 'Wedding: ' + fmtDate(client.eventDate) : '';
  renderPayoutsCard(clientId);

  const cs = contractStatus(clientId);
  const badge = document.getElementById('admin-contract-badge');
  badge.className   = 'status-badge ' + cs.cls;
  badge.textContent = cs.label;

  // Date created (auto from client record)
  document.getElementById('ac-date-created-display').textContent = fmtDateFromTimestamp(client.createdAt);

  // Admin notes (admin-only)
  const adminNotesEl = document.getElementById('ac-admin-notes');
  if (adminNotesEl) adminNotesEl.value = (contract.admin || {}).adminNotes || '';

  // Admin fields
  const a = contract.admin || {};
  document.getElementById('ac-client-name').value     = a.clientName    || client.name;
  document.getElementById('ac-spouse-name').value     = client.spouseName || '';
  document.getElementById('ac-signer-name').value     = a.signerName    || '';
  document.getElementById('ac-event-date').value       = a.eventDate     || client.eventDate || '';
  document.getElementById('ac-performance-fee').value  = a.performanceFee ? fmtMoneyInput(a.performanceFee) : '';
  document.getElementById('ac-transportation').value   = a.transportation  ? fmtMoneyInput(a.transportation)  : '';
  document.getElementById('ac-lodging').value          = a.lodging         ? fmtMoneyInput(a.lodging)         : '';
  calcContractTotals();

  // Scope of services checkboxes — only check what was explicitly saved
  const savedServices = a.scopeOfServices || [];
  document.querySelectorAll('input[name="scope-service"]').forEach(cb => {
    cb.checked = savedServices.includes(cb.value);
  });
  syncBandSizeLabels('scope-service', document.getElementById('ac-event-date').value);

  // Client-filled fields (readonly)
  const cl = contract.client || {};
  document.getElementById('ac-start-time').value            = cl.startTime ? fmtTimeSafe(cl.startTime) : '';
  document.getElementById('ac-end-time').value              = cl.endTime   ? fmtTimeSafe(cl.endTime)   : '';
  document.getElementById('ac-location').value              = cl.venue     || '';
  document.getElementById('ac-client-address').value        = cl.address   || '';
  document.getElementById('ac-client-email-contract').value = cl.email     || '';
  document.getElementById('ac-client-phone').value          = cl.phone     || '';
  // Signed dress code is often "TBD"; the final choice lives in the checklist
  const chkDress = (DB.getGCP(clientId).checklist || {})['cl-dress-code'] || '';
  document.getElementById('ac-dress-code').value            = chkDress
    ? 'Signed: ' + (cl.dressCode || '—') + ' / Checklist: ' + chkDress
    : cl.dressCode || '';
  document.getElementById('ac-payment-method').value        = cl.paymentMethod || '';
  document.getElementById('ac-consent').value               = cl.consent   || '';
  document.getElementById('ac-signed-status').value         = contract.signedAt
    ? 'Signed — ' + new Date(contract.signedAt).toLocaleDateString() : 'Not signed';

  // Pre-signed contract: show notice card, hide the normal form
  const presignedCard  = document.getElementById('admin-presigned-card');
  const contractFormCard = document.getElementById('admin-contract-card');
  if (contract.preSignedOutsidePortal) {
    presignedCard.classList.remove('hidden');
    contractFormCard.classList.add('hidden');
    const dlLink = document.getElementById('admin-presigned-dl-link');
    const fnEl   = document.getElementById('admin-presigned-filename');
    if (dlLink && contract.preSignedPdfData) {
      dlLink.href     = contract.preSignedPdfData;
      dlLink.download = contract.preSignedPdfName || 'performance-agreement.pdf';
    }
    if (fnEl) fnEl.textContent = contract.preSignedPdfName || '';
    renderPresignedEditFields(clientId);
  } else {
    presignedCard.classList.add('hidden');
    contractFormCard.classList.remove('hidden');
  }

  // Counter-signature / executed cards
  const countersignCard = document.getElementById('admin-countersign-card');
  const executedCard    = document.getElementById('admin-executed-card');
  if (contract.preSignedOutsidePortal) {
    countersignCard.classList.add('hidden');
    executedCard.classList.add('hidden');
  } else if (contract.signedAt && contract.adminSignedAt) {
    countersignCard.classList.add('hidden');
    executedCard.classList.remove('hidden');
    const execClientSig  = document.getElementById('admin-executed-client-sig');
    const execArtistSig  = document.getElementById('admin-executed-artist-sig');
    const execClientDate = document.getElementById('admin-executed-client-date');
    const execArtistDate = document.getElementById('admin-executed-artist-date');
    if (execClientSig)  execClientSig.src  = contract.signatureData || '';
    if (execArtistSig)  execArtistSig.src  = contract.adminSignatureData || '';
    if (execClientDate) execClientDate.textContent = 'Signed: ' + new Date(contract.signedAt).toLocaleDateString();
    if (execArtistDate) execArtistDate.textContent = 'Signed: ' + new Date(contract.adminSignedAt).toLocaleDateString();
  } else if (contract.signedAt) {
    countersignCard.classList.remove('hidden');
    executedCard.classList.add('hidden');
    const viewClientSig  = document.getElementById('admin-view-client-sig');
    const viewClientDate = document.getElementById('admin-view-client-sig-date');
    if (viewClientSig)  viewClientSig.src  = contract.signatureData || '';
    if (viewClientDate) viewClientDate.textContent = 'Signed: ' + new Date(contract.signedAt).toLocaleDateString();
    // Pre-fill today's date in admin sig date field
    const adminSigDateEl = document.getElementById('admin-sig-date');
    if (adminSigDateEl && !adminSigDateEl.value) {
      const _t = new Date();
      adminSigDateEl.value = _t.getFullYear() + '-' + String(_t.getMonth()+1).padStart(2,'0') + '-' + String(_t.getDate()).padStart(2,'0');
    }
    initAdminSigCanvas();
  } else {
    countersignCard.classList.add('hidden');
    executedCard.classList.add('hidden');
  }

  // Language editor — not applicable for pre-signed contracts
  const langCard = document.getElementById('contract-lang-card');
  if (langCard) langCard.classList.toggle('hidden', !!contract.preSignedOutsidePortal);
  if (!contract.preSignedOutsidePortal) renderLangEditor(clientId);

  // GCP overview
  const gcp         = DB.getGCP(clientId);
  const reqCnt      = (gcp.songRequests || []).length;
  const selCnt      = countSelectedSongs(clientId);
  const clProg      = checklistProgress(clientId);
  const hasCeremony = savedServices.some(s => s.includes('Ceremony'));
  const cerProg     = hasCeremony ? ceremonyProgress(clientId) : null;

  document.getElementById('admin-gcp-overview').innerHTML = `
    <div class="gcp-overview-item">
      <h4>Song Selector</h4>
      <div>${selCnt} total (catalog marks + ${reqCnt} request${reqCnt !== 1 ? 's' : ''})</div>
      <div class="gcp-progress-bar" style="margin-top:8px"><div class="gcp-progress-fill" style="width:${Math.min(100,selCnt*2)}%"></div></div>
    </div>
    <div class="gcp-overview-item">
      <h4>Day-of Checklist</h4>
      <div>${clProg}% complete</div>
      <div class="gcp-progress-bar" style="margin-top:8px"><div class="gcp-progress-fill" style="width:${clProg}%"></div></div>
    </div>
    <div class="gcp-overview-item">
      <h4>Ceremony Planner</h4>
      ${hasCeremony
        ? `<div>${cerProg}% complete</div><div class="gcp-progress-bar" style="margin-top:8px"><div class="gcp-progress-fill" style="width:${cerProg}%"></div></div>`
        : `<div style="color:#aaa;font-style:italic;font-size:13px">Not included in scope</div>`}
    </div>
  `;

  renderAdminSchedule(clientId);
  renderAdminPlanningDetails(clientId);
  renderAdminSongSelections(clientId);
  showView('view-admin-client');
  setNavSection('Admin Portal');
}

function renderAdminSchedule(clientId) {
  const card = document.getElementById('admin-schedule-card');
  const container = document.getElementById('admin-schedule');
  if (!card || !container) return;

  const gcp = DB.getGCP(clientId);
  const cl  = gcp.checklist || {};
  const cer = gcp.ceremony  || {};
  const contract = DB.getContract(clientId);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];
  const hasCeremony = scope.includes('Live Ceremony Music') || scope.includes('Ceremony Duties') || scope.includes('Hybrid Ceremony');
  const hasCocktail = scope.includes('Jazz Cocktail Band');

  const rows = [];
  function addRow(icon, label, val, sortTime, notes) {
    if (val) rows.push({ icon, label, val, sortTime: sortTime || null, notes: notes || '' });
  }

  addRow('fa-truck-loading', 'Load-in',          cl['cl-arrival-time']   ? fmtTime12(cl['cl-arrival-time'])   : '', cl['cl-arrival-time']);
  addRow('fa-microphone',    'Soundcheck',        cl['cl-guest-arrival']  ? fmtTime12(subtractMinutes(cl['cl-guest-arrival'], 60)) : '', subtractMinutes(cl['cl-guest-arrival'], 60));
  addRow('fa-users',         'Guest Arrival',     cl['cl-guest-arrival']  ? fmtTime12(cl['cl-guest-arrival'])  : '', cl['cl-guest-arrival']);
  if (hasCeremony) {
    addRow('fa-ring',        'Ceremony Begins',   cer['cer-start'] ? fmtTime12(cer['cer-start']) : '', cer['cer-start']);
    addRow('fa-door-open',   'Ceremony Ends',     cer['cer-end']   ? fmtTime12(cer['cer-end'])   : '', cer['cer-end']);
  }
  if (hasCocktail) {
    const cocktailStart = cl['cl-cocktail-start'] ? fmtTime12(cl['cl-cocktail-start']) : '';
    if (cocktailStart) addRow('fa-cocktail', 'Cocktail Hour', cocktailStart, cl['cl-cocktail-start']);
  }
  addRow('fa-glass-cheers',   'Reception Starts',  cl['cl-reception-start'] ? fmtTime12(cl['cl-reception-start']) : '', cl['cl-reception-start']);
  if (cl['cl-announce-party'] === 'Yes') {
    const t = cl['cl-announce-party-time'] || (cl['cl-reception-start'] ? addMinutes(cl['cl-reception-start'], 5) : null);
    if (t) addRow('fa-users', 'Wedding Party Entrance', fmtTime12(t), t);
  }
  if (cl['cl-grand-entrance'] === 'Yes') {
    const t = cl['cl-grand-entrance-time'] || (cl['cl-reception-start'] ? addMinutes(cl['cl-reception-start'], 6) : null);
    if (t) addRow('fa-star', 'Grand Entrance', fmtTime12(t), t);
  }
  addRow('fa-utensils',       'Dinner',            cl['cl-dinner-time']     ? fmtTime12(cl['cl-dinner-time'])     : '', cl['cl-dinner-time']);
  addRow('fa-heart',          'First Dance',       cl['cl-first-dance']     ? fmtTime12(cl['cl-first-dance'])     : '', cl['cl-first-dance']);
  addRow('fa-music',          'Dance Floor Opens', cl['cl-dance-floor']     ? fmtTime12(cl['cl-dance-floor'])     : '', cl['cl-dance-floor']);
  addRow('fa-flag-checkered', 'Reception Ends',    cl['cl-reception-end']   ? fmtTime12(cl['cl-reception-end'])   : '', cl['cl-reception-end']);
  addRow('fa-box',            'Load-out',          cl['cl-loadout']         ? fmtTime12(cl['cl-loadout'])         : '', cl['cl-loadout']);

  const speeches = (gcp.speeches || []).filter(s => s.time);
  speeches.forEach(s => {
    const label = [s.speaker, s.relation].filter(Boolean).join(' — ');
    addRow('fa-microphone-alt', 'Speech: ' + label, fmtTime12(s.time), s.time, s.notes || '');
  });

  const specialDances = (gcp.specialDances || []).filter(d => d.time);
  specialDances.forEach(d => {
    const label = `${d.name}${d.withRelation ? ' (' + d.withRelation + ')' : ''}${d.withName ? ' & ' + d.withName + (d.title ? ' (' + d.title + ')' : '') : ''}`;
    addRow('fa-user-friends', 'Special Dance: ' + label, fmtTime12(d.time), d.time);
  });

  function toMin(t) {
    if (!t) return null;
    const [h, m] = t.split(':').map(Number);
    const mins = h * 60 + m;
    return mins < 480 ? mins + 1440 : mins;
  }
  rows.sort((a, b) => {
    const ma = toMin(a.sortTime), mb = toMin(b.sortTime);
    if (ma == null && mb == null) return 0;
    if (ma == null) return 1;
    if (mb == null) return -1;
    return ma - mb;
  });

  if (!rows.length) { card.classList.add('hidden'); return; }
  card.classList.remove('hidden');
  container.innerHTML = rows.map(r => `
    <div class="artist-timeline-row${r.notes ? ' has-note' : ''}">
      <div class="artist-timeline-icon"><i class="fas ${escHtml(r.icon)}"></i></div>
      <div class="artist-timeline-label-col">
        <div class="artist-timeline-label">${escHtml(r.label)}</div>
        ${r.notes ? `<div class="artist-timeline-note">${escHtml(r.notes)}</div>` : ''}
      </div>
      <div class="artist-timeline-val">${escHtml(r.val)}</div>
    </div>`).join('');
}

function renderAdminPlanningDetails(clientId) {
  const card      = document.getElementById('admin-planning-card');
  const container = document.getElementById('admin-planning-details');
  if (!card || !container) return;

  const gcp      = DB.getGCP(clientId);
  const cl       = gcp.checklist    || {};
  const cer      = gcp.ceremony     || {};
  const speeches = gcp.speeches     || [];
  const dances   = gcp.specialDances || [];
  const contract = DB.getContract(clientId);
  const scope    = (contract.admin && contract.admin.scopeOfServices) || [];
  const hasCeremony = scope.some(s => s.includes('Ceremony') || s.includes('ceremony'));
  const hasCocktail = scope.includes('Jazz Cocktail Band');

  // Helper: one label-value row (skip if val empty)
  const row = (label, val) => val
    ? `<div class="admin-detail-row"><span class="admin-detail-label">${escHtml(label)}</span><span class="admin-detail-val">${escHtml(val)}</span></div>`
    : '';
  const rowLink = (label, url, displayName) => {
    if (!url && !displayName) return '';
    const isUrl = url && /^https?:\/\//.test(url.trim());
    if (isUrl) {
      const text = displayName || 'Open in Spotify';
      return `<div class="admin-detail-row"><span class="admin-detail-label">${escHtml(label)}</span><span class="admin-detail-val"><a href="${escHtml(url)}" target="_blank" rel="noopener" class="admin-detail-link"><i class="fab fa-spotify"></i> ${escHtml(text)}</a></span></div>`;
    }
    // Legacy: value was plain text (name typed directly in the link field)
    const text = displayName || url;
    return `<div class="admin-detail-row"><span class="admin-detail-label">${escHtml(label)}</span><span class="admin-detail-val">${escHtml(text)}</span></div>`;
  };

  // Helper: section header
  const section = title => `<div class="admin-detail-section">${escHtml(title)}</div>`;

  let html = '<div class="admin-detail-grid">';

  // LOGISTICS
  html += section('Logistics & Venue');
  html += row('Load-in Location',         cl['cl-loadinlocation']);
  html += row('Parking',                  cl['cl-parking']);
  html += row('Parking Payment',          cl['cl-parking-payment']);
  html += row('Dressing Room / Green Room', cl['cl-dressing-room']);
  html += row('Outdoor Reception',        cl['cl-outdoor']);
  html += row('Power Circuits Available', cl['cl-power']);
  html += row('Stage / Performance Area', cl['cl-stage-size']);
  html += row('Venue WiFi Network',       cl['cl-wifi-name']);
  html += row('Venue WiFi Password',      cl['cl-wifi-pass']);
  html += row('Day-of Coordinator',       cl['cl-coordinator']);
  html += row('Coordinator Phone',        cl['cl-coordinator-phone']);
  html += row('Dress Code',               cl['cl-dress-code']);
  html += row('Estimated Attendance',     cl['cl-attendance']);

  // COCKTAIL HOUR
  if (hasCocktail || cl['cl-cocktail-sep']) {
    html += section('Cocktail Hour');
    html += row('Separate from Reception', cl['cl-cocktail-sep']);
    html += row('Location',               cl['cl-cocktail-sep-location'] || cl['cl-cocktail-location']);
    html += row('Outdoor',                cl['cl-cocktail-outdoor']);
    html += row('Power / Electricity',    cl['cl-cocktail-electric']);
    html += row('Start Time',             cl['cl-cocktail-start'] ? fmtTime12(cl['cl-cocktail-start']) : '');
    html += row('End Time',               cl['cl-cocktail-end']   ? fmtTime12(cl['cl-cocktail-end'])   : '');
    html += rowLink('Spotify Playlist',    cl['cl-cocktail-spotify'], cl['cl-cocktail-spotify-title']);
  }

  // RECEPTION DETAILS
  html += section('Reception Details');
  html += row('Dinner Service Style',          cl['cl-dinner-style']);
  html += row('Table Announcements by Band',   cl['cl-table-announce']);
  html += row('Meals Confirmed for Band',      cl['cl-meals']);
  html += row('Band Eats Where',               cl['cl-band-eat']);

  // ENTRANCES & ANNOUNCEMENTS
  html += section('Entrances & Announcements');
  html += row('Announce Wedding Party',        cl['cl-announce-party']);
  html += row('How Announced',                 cl['cl-announce-party-how']);
  html += row('Wedding Party Names',           cl['cl-party-names']);
  html += row('Wedding Party Song',            cl['cl-spotify-party-song']);
  html += row('Wedding Party Song Artist',     cl['cl-spotify-party-artist']);
  html += rowLink('Spotify — Wedding Party',   cl['cl-spotify-party'],  [cl['cl-spotify-party-song'], cl['cl-spotify-party-artist']].filter(Boolean).join(' — '));
  html += row('Grand Entrance',                cl['cl-grand-entrance']);
  html += row('Announcement Script',           cl['cl-couple-announce']);
  html += row('Couple Entrance Song',          cl['cl-spotify-couple-song']);
  html += row('Couple Entrance Artist',        cl['cl-spotify-couple-artist']);
  html += rowLink('Spotify — Grand Entrance',  cl['cl-spotify-couple'], [cl['cl-spotify-couple-song'], cl['cl-spotify-couple-artist']].filter(Boolean).join(' — '));

  // FIRST DANCE
  if (cl['cl-first-dance'] || cl['cl-first-dance-song']) {
    html += section('First Dance');
    html += row('Time',                          cl['cl-first-dance']        ? fmtTime12(cl['cl-first-dance']) : '');
    html += row('Song',                          cl['cl-first-dance-song']);
    html += row('Artist',                        cl['cl-first-dance-artist']);
    html += row('Length',                        cl['cl-first-dance-length']);
    html += rowLink('Spotify',                   cl['cl-first-dance-spotify'], [cl['cl-first-dance-song'], cl['cl-first-dance-artist']].filter(Boolean).join(' — '));
  }

  // SPECIAL & PARENT DANCES
  if (dances.length) {
    html += section('Special & Parent Dances');
    dances.forEach(d => {
      const who  = [d.name, d.withRelation ? '(' + d.withRelation + ')' : ''].filter(Boolean).join(' ');
      const with_ = [d.withName, d.title ? '(' + d.title + ')' : ''].filter(Boolean).join(' ');
      const label = [who, with_ ? '& ' + with_ : ''].filter(Boolean).join(' ');
      const song  = [d.song, d.artist].filter(Boolean).join(' — ');
      html += row(label || 'Dance', [d.time ? fmtTime12(d.time) : '', song, d.length || ''].filter(Boolean).join(' · '));
      if (d.spotify) html += rowLink('Spotify', d.spotify, [d.song, d.artist].filter(Boolean).join(' — '));
    });
  }

  // SPEECHES
  if (speeches.length) {
    html += section('Speeches');
    speeches.forEach(s => {
      const label = [s.speaker, s.relation].filter(Boolean).join(', ');
      const val   = [s.time ? fmtTime12(s.time) : '', s.notes].filter(Boolean).join(' — ');
      html += row(label || 'Speaker', val || '');
    });
  }

  // BACKGROUND MUSIC
  const dinnerPlaylist = cl['cl-spotify-dinner'];
  const breakPlaylist  = cl['cl-spotify-break'];
  if (dinnerPlaylist || breakPlaylist) {
    html += section('Background Music');
    if (dinnerPlaylist) html += rowLink('Dinner Music',     dinnerPlaylist, cl['cl-spotify-dinner-title']);
    if (breakPlaylist)  html += rowLink('Band Break Music', breakPlaylist,  cl['cl-spotify-break-title']);
  }

  // CEREMONY PLANNER
  if (hasCeremony && Object.keys(cer).some(k => cer[k])) {
    html += section('Ceremony Planner');
    html += row('Ceremony Start',          cer['cer-start'] ? fmtTime12(cer['cer-start']) : '');
    html += row('Ceremony End',            cer['cer-end']   ? fmtTime12(cer['cer-end'])   : '');
    html += row('Officiant Mic Needed',    cer['cer-officiant-mic']);
    html += row('Readers Mic Needed',      cer['cer-readers-mic']);
    html += row('Outdoor Ceremony',        cer['cer-outdoor']);
    html += row('Power Available',         cer['cer-power']);
    html += row('Ceremony Location',       cer['cer-sep-location']);
    html += row('Distance to Venue',       cer['cer-distance']);
    html += row('Seating Music',           cer['cer-duties-seating-link']);
    const hybridTag = k => cer['cer-hybrid-' + k + '-mode'] ? ' [' + cer['cer-hybrid-' + k + '-mode'] + ']' : '';
    html += row('Family Processional',  [cer['cer-live-family-song'] || cer['cer-duties-family-link'] || cer['cer-hybrid-family-song'], cer['cer-live-family-artist'] || cer['cer-duties-family-artist'] || cer['cer-hybrid-family-artist']].filter(Boolean).join(' — ') + hybridTag('family'));
    html += row('Bride Processional',   [cer['cer-live-bride-song'] || cer['cer-duties-bride-link'] || cer['cer-hybrid-bride-song'], cer['cer-live-bride-artist'] || cer['cer-duties-bride-artist'] || cer['cer-hybrid-bride-artist']].filter(Boolean).join(' — ') + hybridTag('bride'));
    html += row('Recessional',          [cer['cer-live-exit-song'] || cer['cer-duties-exit-link'] || cer['cer-hybrid-exit-song'], cer['cer-live-exit-artist'] || cer['cer-duties-exit-artist'] || cer['cer-hybrid-exit-artist']].filter(Boolean).join(' — ') + hybridTag('exit'));
    html += row('Notes', cer['cer-notes']);
  }

  html += '</div>';
  container.innerHTML = html;
  card.classList.remove('hidden');
}

function renderAdminSongSelections(clientId) {
  const gcp      = DB.getGCP(clientId);
  const songs    = gcp.songs || {};
  const requests = gcp.songRequests || [];
  const allSongs = DB.getMasterSongs().sort((a, b) => a.title.localeCompare(b.title));
  const container = document.getElementById('admin-song-selections');

  // Normalize catalog prefs
  const normSongs = {};
  Object.keys(songs).forEach(k => { normSongs[k] = _normalizePref(songs[k]); });

  const selected = allSongs.filter(s => normSongs[s.id] && normSongs[s.id] !== '');
  const hasAnything = selected.length || requests.length;

  if (!hasAnything) {
    container.innerHTML = '<p style="padding:16px 24px;color:#aaa;font-family:var(--font-sans);font-size:13px">No songs selected yet.</p>';
    return;
  }

  const priority = selected.filter(s => normSongs[s.id] === 'Priority');
  const yes      = selected.filter(s => normSongs[s.id] === 'Yes');
  const dnp      = selected.filter(s => normSongs[s.id] === 'Do Not Play');

  function catalogGroup(label, list, cls) {
    if (!list.length) return '';
    return `<div style="padding:12px 24px 4px">
      <div style="font-family:var(--font-sans);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#999;margin-bottom:8px">${label}</div>
      ${list.map(s => `
        <div style="padding:8px 0;display:flex;align-items:center;gap:14px;border-bottom:1px solid #f4f3f0">
          <div class="song-info">
            <div class="song-title">${escHtml(s.title)}</div>
            <div class="song-artist">${escHtml(s.artist)}</div>
          </div>
          <span class="status-badge ${cls}" style="flex-shrink:0">${normSongs[s.id]}</span>
        </div>
      `).join('')}
    </div>`;
  }

  let html = catalogGroup('Catalog — Priority', priority, 'status-alert') +
             catalogGroup('Catalog — Yes', yes, 'status-signed') +
             catalogGroup('Catalog — Do Not Play', dnp, 'status-none');

  if (requests.length) {
    const prioReqs  = requests.filter(r => r.type === 'Priority');
    const otherReqs = requests.filter(r => r.type === 'Other');

    function reqGroup(label, list, cls) {
      if (!list.length) return '';
      return `<div style="padding:12px 24px 4px">
        <div style="font-family:var(--font-sans);font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#999;margin-bottom:8px">${label}</div>
        ${list.map(r => `
          <div style="padding:8px 0;display:flex;align-items:center;gap:14px;border-bottom:1px solid #f4f3f0">
            <div class="song-info">
              <div class="song-title">${escHtml(r.title)}</div>
              <div class="song-artist">${escHtml(r.artist)}</div>
            </div>
            <span class="status-badge ${cls}" style="flex-shrink:0">${r.type}</span>
          </div>
        `).join('')}
      </div>`;
    }

    html += reqGroup('Song Requests — Priority', prioReqs, 'status-alert') +
            reqGroup('Song Requests — Other', otherReqs, 'status-signed');
  }

  container.innerHTML = html;
}

/* ============================================
   ADMIN MASTER SONG LIST
   ============================================ */
function renderMasterSongList() {
  const query = (document.getElementById('song-search').value || '').toLowerCase();
  const songs = DB.getMasterSongs()
    .filter(s => !query || s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query))
    .sort((a, b) => a.title.localeCompare(b.title));
  document.getElementById('song-count-label').textContent = DB.getMasterSongs().length + ' songs';
  const container = document.getElementById('master-song-list');
  if (!songs.length) { container.innerHTML = '<p class="empty-state">No songs found.</p>'; return; }
  container.innerHTML = songs.map(s => `
    <div class="song-item">
      <div class="song-info">
        <div class="song-title">${escHtml(s.title)}${s.key ? ' <span class="song-key-tag">(' + escHtml(s.key) + ')</span>' : ''}</div>
        <div class="song-artist">${escHtml(s.artist)}${s.lead ? ' <span class="song-lead-tag">' + escHtml(s.lead) + '</span>' : ''}</div>
      </div>
      ${s.addedAt > 1 ? '<span class="song-new-badge">New</span>' : ''}
      <span style="font-size:11px;color:#ccc;font-family:var(--font-sans);margin-left:auto;padding-right:8px">
        ${s.addedAt > 1 ? 'Added ' + new Date(s.addedAt).toLocaleDateString() : 'Original catalog'}
      </span>
      <button class="song-edit-btn" onclick="openEditSong('${s.id}')" title="Edit song">
        <i class="fas fa-pencil-alt"></i>
      </button>
      <button class="song-delete-btn" onclick="confirmDeleteSong('${s.id}')" title="Remove song">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');
}

function addSong(title, artist, lead, key) {
  const songs = DB.getMasterSongs();
  const dup = songs.find(s => s.title.toLowerCase() === title.toLowerCase() && s.artist.toLowerCase() === artist.toLowerCase());
  if (dup) return false;
  songs.push({ id: uid(), title: title.trim(), artist: artist.trim(), lead: (lead || '').trim(), key: (key || '').trim(), addedAt: Date.now() });
  DB.setMasterSongs(songs);
  return true;
}

let _deleteSongId = null;
function confirmDeleteSong(songId) {
  _deleteSongId = songId;
  const song = DB.getMasterSongs().find(s => s.id === songId);
  document.getElementById('confirm-title').textContent = 'Remove Song';
  document.getElementById('confirm-body').textContent  = `Remove "${song ? song.title : 'this song'}" from the master list?`;
  openModal('modal-confirm');
}

function deleteSong(songId) {
  DB.setMasterSongs(DB.getMasterSongs().filter(s => s.id !== songId));
  renderMasterSongList();
  showToast('Song removed.');
}

function openEditSong(songId) {
  const song = DB.getMasterSongs().find(s => s.id === songId);
  if (!song) return;
  document.getElementById('edit-song-id').value    = songId;
  document.getElementById('edit-song-title').value  = song.title;
  document.getElementById('edit-song-artist').value = song.artist;
  document.getElementById('edit-song-lead').value   = song.lead  || '';
  document.getElementById('edit-song-key').value    = song.key   || '';
  document.getElementById('edit-song-error').classList.add('hidden');
  openModal('modal-edit-song');
}

/* ============================================
   CLIENT DASHBOARD
   ============================================ */
function renderClientDash(clientId) {
  const client = DB.getClients().find(c => c.id === clientId);
  if (!client) return logout();

  const displayName = client.spouseName
    ? client.name + ' & ' + client.spouseName
    : client.name;
  document.getElementById('client-welcome-name').textContent = displayName + "'s Portal";
  document.getElementById('client-welcome-date').textContent = client.eventDate
    ? 'Wedding Date: ' + fmtDate(client.eventDate) : '';

  // New songs banner
  const newCount = countNewSongs(clientId);
  const banner   = document.getElementById('new-songs-banner');
  if (newCount > 0) {
    document.getElementById('new-songs-banner-text').textContent = newCount === 1
      ? '1 new song was added to the catalog — check it out!'
      : newCount + ' new songs were added to the catalog — check them out!';
    banner.classList.remove('hidden');
  } else {
    banner.classList.add('hidden');
  }

  // Contract status
  const cs = contractStatus(clientId);
  const cb = document.getElementById('status-contract');
  cb.className   = 'module-status status-badge ' + cs.cls;
  cb.textContent = cs.label;

  // Dim the contract card and update its description when not yet ready
  const contractCard = document.getElementById('module-contract');
  const contractDesc = contractCard ? contractCard.querySelector('.module-info p') : null;
  const isPending = cs.label === 'Pending';
  const isPreSigned = cs.label === 'On File';
  if (contractCard) contractCard.classList.toggle('module-card-pending', isPending);
  if (contractDesc) {
    if (isPending)       contractDesc.textContent = 'Your contract is being prepared — check back soon';
    else if (isPreSigned) contractDesc.textContent = 'Download your signed agreement';
    else                 contractDesc.textContent = 'Review and sign your contract';
  }

  // Songs status
  const selCnt = countSelectedSongs(clientId);
  const newSongCnt = countNewSongs(clientId);
  const sb = document.getElementById('status-songs');
  if (newSongCnt > 0) {
    sb.className   = 'module-status status-badge status-new';
    sb.textContent = newSongCnt + ' NEW';
  } else {
    sb.className   = 'module-status status-badge ' + (selCnt > 0 ? 'status-signed' : 'status-none');
    sb.textContent = selCnt > 0 ? selCnt + ' marked' : 'Not started';
  }

  // Checklist
  const clProg = checklistProgress(clientId);
  const clb = document.getElementById('status-checklist');
  clb.className   = 'module-status status-badge ' + (clProg === 100 ? 'status-signed' : clProg > 0 ? 'status-ready' : 'status-none');
  clb.textContent = clProg === 100 ? 'Complete' : clProg > 0 ? clProg + '% done' : 'Not started';

  // Ceremony
  const contract = DB.getContract(clientId);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];
  const hasCeremony = scope.includes('Live Ceremony Music') || scope.includes('Ceremony Duties') || scope.includes('Hybrid Ceremony');
  const cerCard = document.getElementById('module-ceremony');
  if (cerCard) cerCard.classList.toggle('hidden', !hasCeremony);

  const cerProg = ceremonyProgress(clientId);
  const cerb = document.getElementById('status-ceremony');
  if (cerb) {
    cerb.className   = 'module-status status-badge ' + (cerProg === 100 ? 'status-signed' : cerProg > 0 ? 'status-ready' : 'status-none');
    cerb.textContent = cerProg === 100 ? 'Complete' : cerProg > 0 ? cerProg + '% done' : 'Not started';
  }

  renderClientBandSchedule(clientId);
}

/* ============================================
   CLIENT BAND SCHEDULE
   ============================================ */
function renderClientBandSchedule(clientId) {
  const card = document.getElementById('client-band-schedule-card');
  const container = document.getElementById('client-band-schedule');
  if (!card || !container) return;

  const cl = DB.getGCP(clientId).checklist || {};
  const contract = DB.getContract(clientId);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];
  const hasCeremony = scope.includes('Live Ceremony Music') || scope.includes('Ceremony Duties') || scope.includes('Hybrid Ceremony');
  const hasCocktailBand = scope.includes('Jazz Cocktail Band');

  const rows = [];

  // sortTime stores raw "HH:MM" for chronological ordering
  function addRow(icon, label, val, sortTime, notes) {
    if (val) rows.push({ icon, label, val, sortTime: sortTime || null, notes: notes || '' });
  }

  addRow('fa-truck',        'Band Arrival / Load-in', cl['cl-arrival-time']    ? fmtTime12(cl['cl-arrival-time'])    : '', cl['cl-arrival-time']);
  addRow('fa-users',        'Guest Arrival',           cl['cl-guest-arrival']   ? fmtTime12(cl['cl-guest-arrival'])   : '', cl['cl-guest-arrival']);

  if (hasCeremony) {
    const cer = DB.getGCP(clientId).ceremony || {};
    addRow('fa-ring',      'Ceremony Begins', cer['cer-start'] ? fmtTime12(cer['cer-start']) : '', cer['cer-start']);
    addRow('fa-door-open', 'Ceremony Ends',   cer['cer-end']   ? fmtTime12(cer['cer-end'])   : '', cer['cer-end']);
  }

  if (hasCocktailBand) {
    const loc = cl['cl-cocktail-sep-location'] || '';
    const cocktailLabel = 'Cocktail Hour' + (loc ? ' — ' + loc : '');
    const cocktailStart = cl['cl-cocktail-start'] ? fmtTime12(cl['cl-cocktail-start']) : '';
    const cocktailEnd   = cl['cl-cocktail-end']   ? fmtTime12(cl['cl-cocktail-end'])   : '';
    if (cocktailStart) {
      addRow('fa-glass-cheers', cocktailLabel, cocktailStart, cl['cl-cocktail-start']);
    }
  }

  addRow('fa-door-open',    'Reception Begins',  cl['cl-reception-start'] ? fmtTime12(cl['cl-reception-start']) : '', cl['cl-reception-start']);
  if (cl['cl-announce-party'] === 'Yes') {
    const t = cl['cl-announce-party-time'] || (cl['cl-reception-start'] ? addMinutes(cl['cl-reception-start'], 5) : null);
    if (t) addRow('fa-users', 'Wedding Party Entrance', fmtTime12(t), t);
  }
  if (cl['cl-grand-entrance'] === 'Yes') {
    const t = cl['cl-grand-entrance-time'] || (cl['cl-reception-start'] ? addMinutes(cl['cl-reception-start'], 6) : null);
    if (t) addRow('fa-star', 'Grand Entrance', fmtTime12(t), t);
  }
  if (cl['cl-first-dance']) {
    const fdSong = cl['cl-first-dance-song'] ? ' — ' + cl['cl-first-dance-song'] : '';
    addRow('fa-heart', 'First Dance' + fdSong, fmtTime12(cl['cl-first-dance']), cl['cl-first-dance']);
  }
  addRow('fa-utensils',     'Dinner',            cl['cl-dinner-time']     ? fmtTime12(cl['cl-dinner-time'])     : '', cl['cl-dinner-time']);
  addRow('fa-music',        'Dance Floor Opens', cl['cl-dance-floor']     ? fmtTime12(cl['cl-dance-floor'])     : '', cl['cl-dance-floor']);
  addRow('fa-flag-checkered','Reception Ends',   cl['cl-reception-end']   ? fmtTime12(cl['cl-reception-end'])   : '', cl['cl-reception-end']);
  addRow('fa-box',          'Load-out',          cl['cl-loadout']         ? fmtTime12(cl['cl-loadout'])         : '', cl['cl-loadout']);

  // Speeches with a time set
  const schedSpeeches = (DB.getGCP(clientId).speeches || []).filter(s => s.time);
  schedSpeeches.forEach(s => {
    const label = [s.speaker, s.relation].filter(Boolean).join(' — ');
    addRow('fa-microphone-alt', 'Speech: ' + label, fmtTime12(s.time), s.time, s.notes || '');
  });

  // Special / parent dances with a time set
  const schedDances = (DB.getGCP(clientId).specialDances || []).filter(d => d.time);
  schedDances.forEach(d => {
    const label = `${d.name}${d.withRelation ? ' (' + d.withRelation + ')' : ''}${d.withName ? ' & ' + d.withName + (d.title ? ' (' + d.title + ')' : '') : ''}`;
    addRow('fa-user-friends', 'Special Dance: ' + label, fmtTime12(d.time), d.time);
  });

  // Sort chronologically; treat 00:00–07:59 as next-day to keep midnight load-out at end
  function schedToMin(t) {
    if (!t) return null;
    const [h, m] = t.split(':').map(Number);
    const mins = h * 60 + m;
    return mins < 480 ? mins + 1440 : mins;
  }
  rows.sort((a, b) => {
    const ma = schedToMin(a.sortTime), mb = schedToMin(b.sortTime);
    if (ma == null && mb == null) return 0;
    if (ma == null) return 1;
    if (mb == null) return -1;
    return ma - mb;
  });

  if (!rows.length) {
    card.classList.add('hidden');
    return;
  }

  card.classList.remove('hidden');
  container.innerHTML = rows.map(r => `
    <div class="artist-timeline-row${r.notes ? ' has-note' : ''}">
      <div class="artist-timeline-icon"><i class="fas ${escHtml(r.icon)}"></i></div>
      <div class="artist-timeline-label-col">
        <div class="artist-timeline-label">${escHtml(r.label)}</div>
        ${r.notes ? `<div class="artist-timeline-note">${escHtml(r.notes)}</div>` : ''}
      </div>
      <div class="artist-timeline-val">${escHtml(r.val)}</div>
    </div>`).join('');
}

/* ============================================
   CLIENT CONTRACT
   ============================================ */
/* ---- Band size by event date ----
   Events on or after Jan 1, 2028 get the 9-piece band (trombone added). Nothing saved changes:
   contracts keep the service value "8-Piece Reception Band" and their wording; only what is
   shown is switched, so 2027 and earlier contracts read exactly as before. */
const NINE_PIECE_FROM = '2028-01-01';
const RECEPTION_BAND_SERVICE = '8-Piece Reception Band';
function isNinePiece(eventDate) { return !!eventDate && String(eventDate) >= NINE_PIECE_FROM; }
function bandSizeText(text, eventDate) {
  if (!isNinePiece(eventDate)) return text;
  return text
    .replace(/10 individuals \(8 band members/g, '11 individuals (9 band members')
    .replace(/\b8-(piece|Piece|PIECE)\b/g, '9-$1');
}
function applyBandSizeText(root, eventDate) {
  if (!root || !isNinePiece(eventDate)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const t = bandSizeText(n.nodeValue, eventDate);
    if (t !== n.nodeValue) n.nodeValue = t;
  }
}
function syncBandSizeLabels(inputName, eventDate) {
  document.querySelectorAll(`input[name="${inputName}"][value="${RECEPTION_BAND_SERVICE}"]`).forEach(cb => {
    const span = cb.parentElement && cb.parentElement.querySelector('.band-size-label');
    if (span) span.textContent = bandSizeText(RECEPTION_BAND_SERVICE, eventDate);
  });
}

function renderClientContract(clientId) {
  const client   = DB.getClients().find(c => c.id === clientId);
  if (!client) return;
  const contract = DB.getContract(clientId);
  const a  = contract.admin  || {};
  const cl = contract.client || {};

  // Apply any admin language overrides, then hide/renumber sections for this client
  applyLangOverrides(contract);
  applySectionVisibility(contract);

  // Date created from when admin created the client account
  const dateCreatedText = fmtDateFromTimestamp(client.createdAt);
  document.getElementById('cc-date-created').textContent     = dateCreatedText;
  // A signer other than the couple (e.g. a parent) becomes the contracting party
  const coupleName = [a.clientName || client.name, client.spouseName].filter(Boolean).join(' & ');
  const signerName = (a.signerName || '').trim();
  document.getElementById('cc-client-name-text').textContent = signerName || a.clientName || client.name;
  document.getElementById('cc-on-behalf-text').textContent   = coupleName;
  document.getElementById('cc-on-behalf-row').classList.toggle('hidden', !signerName);

  // Admin-populated fields (read-only in client view)
  document.getElementById('cc-event-date').textContent        = fmtDate(a.eventDate || client.eventDate);
  // Section 4 amounts. Runs after applyLangOverrides, so a custom Section 4 is filled too;
  // a field the admin removed from the wording is simply skipped.
  const payVals = _paymentFieldValues(a, client);
  document.querySelectorAll('#contract-print-area [data-pay-field]').forEach(el => {
    if (el.dataset.payField in payVals) el.textContent = payVals[el.dataset.payField];
  });

  // Populate the services list from admin's checkbox selections. Runs after applyLangOverrides,
  // so a custom Section 2 still gets the list (overrides always store it empty).
  const servicesList = document.querySelector('#contract-print-area ' + SCOPE_LIST_SEL);
  if (servicesList) {
    if (a.scopeOfServices && a.scopeOfServices.length) {
      const scopeOverrides = contract.scopeLabelOverrides || {};
      servicesList.innerHTML = a.scopeOfServices
        .map(s => `<li>${escHtml(scopeOverrides[s] || s)}</li>`)
        .join('');
    } else {
      servicesList.innerHTML = '<li style="color:#aaa;font-style:italic">Scope of services to be confirmed by Good Company.</li>';
    }
  }
  // 2028+ events: 9-piece wording (services list, performance block, meals count)
  applyBandSizeText(document.getElementById('contract-print-area'), a.eventDate || client.eventDate);

  const unsignedSection     = document.getElementById('contract-unsigned-section');
  const clientSignedSection = document.getElementById('contract-client-signed-section');
  const executedSection     = document.getElementById('contract-executed-section');
  const presignedSection    = document.getElementById('contract-presigned-section');
  const printArea           = document.getElementById('contract-print-area');

  // Pre-signed: show download notice, hide the full contract document
  if (contract.preSignedOutsidePortal) {
    if (presignedSection) presignedSection.classList.remove('hidden');
    if (printArea) printArea.classList.add('hidden');
    const dlLink = document.getElementById('client-presigned-dl-link');
    if (dlLink && contract.preSignedPdfData) {
      dlLink.href     = contract.preSignedPdfData;
      dlLink.download = contract.preSignedPdfName || 'performance-agreement.pdf';
    }
    // Also update the page-header download button
    const printBtn = document.getElementById('btn-print-contract');
    if (printBtn && contract.preSignedPdfData) {
      printBtn.onclick = function(e) {
        e.preventDefault();
        const a = document.createElement('a');
        a.href = contract.preSignedPdfData;
        a.download = contract.preSignedPdfName || 'performance-agreement.pdf';
        a.click();
      };
    }
    return;
  }
  if (presignedSection) presignedSection.classList.add('hidden');
  if (printArea) printArea.classList.remove('hidden');

  // Strip highlights once fully executed
  if (printArea) {
    printArea.classList.toggle('contract-executed', !!(contract.signedAt && contract.adminSignedAt));
  }

  if (contract.signedAt && contract.adminSignedAt) {
    // FULLY EXECUTED
    unsignedSection.classList.add('hidden');
    clientSignedSection.classList.add('hidden');
    executedSection.classList.remove('hidden');

    const execDate = document.getElementById('contract-executed-date');
    if (execDate) execDate.textContent = ' — ' + new Date(contract.adminSignedAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});

    toggleContractFieldsReadonly(true, cl);

    const execSigBlock = document.getElementById('executed-sig-block');
    if (execSigBlock) execSigBlock.innerHTML = _sigBlockHTML(contract, true);

  } else if (contract.signedAt) {
    // CLIENT SIGNED — AWAITING COUNTER-SIG
    unsignedSection.classList.add('hidden');
    clientSignedSection.classList.remove('hidden');
    executedSection.classList.add('hidden');

    toggleContractFieldsReadonly(true, cl);

    const signedSigBlock = document.getElementById('signed-sig-display-block');
    if (signedSigBlock) signedSigBlock.innerHTML = _sigBlockHTML(contract, false);

  } else {
    // UNSIGNED — client can fill in fields
    unsignedSection.classList.remove('hidden');
    clientSignedSection.classList.add('hidden');
    executedSection.classList.add('hidden');

    toggleContractFieldsReadonly(false, cl);

    // Pre-fill Event Details inputs
    const _setTimeTbd = (inputId, cbId, val) => {
      const inp = document.getElementById(inputId);
      const cb  = document.getElementById(cbId);
      if (val === 'TBD') { cb.checked = true; inp.value = ''; inp.disabled = true; }
      else { cb.checked = false; inp.value = val || ''; inp.disabled = false; }
    };
    _setTimeTbd('cc-start-time', 'cc-start-time-tbd', cl.startTime);
    _setTimeTbd('cc-end-time',   'cc-end-time-tbd',   cl.endTime);
    // Show TBD notice if either stored value is TBD
    const _notice = document.getElementById('tbd-time-notice');
    if (_notice) _notice.classList.toggle('hidden', cl.startTime !== 'TBD' && cl.endTime !== 'TBD');
    document.getElementById('cc-venue').value      = cl.venue     || '';

    // Pre-fill Section 22 contact inputs
    document.getElementById('cc-contact-name').value = cl.contactName || signerName || client.name || '';
    document.getElementById('cc-address').value      = cl.address   || '';
    document.getElementById('cc-email').value        = cl.email     || '';
    document.getElementById('cc-phone').value        = cl.phone     || '';

    document.getElementById('cc-sig-client-name').textContent = signerName || a.clientName || client.name;
    document.getElementById('cc-sig-date').value = cl.sigDate || new Date().toISOString().slice(0,10);

    if (cl.dressCode) {
      document.querySelectorAll('input[name="dress-code"]').forEach(r => { r.checked = r.value === cl.dressCode; });
    }
    if (cl.paymentMethod) {
      document.querySelectorAll('input[name="payment-method"]').forEach(r => { r.checked = r.value === cl.paymentMethod; });
    }
    if (cl.consent) {
      document.querySelectorAll('input[name="consent"]').forEach(r => { r.checked = r.value === cl.consent; });
    }

    initSignatureCanvas();

  }
}

function _signedFieldsSummaryHTML(cl) {
  const row = (label, val) => `<div style="display:flex;gap:16px;padding:8px 0;border-bottom:1px solid #f0efec;font-family:var(--font-sans);font-size:13px">
    <span style="width:160px;color:#888;flex-shrink:0">${label}</span>
    <span style="color:var(--navy);font-weight:600">${escHtml(val||'—')}</span>
  </div>`;
  return `<div style="margin:20px 0;border:1px solid #e8e6e0;border-radius:8px;padding:12px 20px 4px;background:#fafaf8">
    ${row('Start Time', fmtTimeSafe(cl.startTime))}
    ${row('End Time',   fmtTimeSafe(cl.endTime))}
    ${row('Venue',      cl.venue)}
    ${row('Name',       cl.contactName)}
    ${row('Address',    cl.address)}
    ${row('Email',      cl.email)}
    ${row('Phone',      cl.phone)}
    ${row('Dress Code', cl.dressCode)}
    ${row('Payment Method', cl.paymentMethod)}
    ${row('Photo/Video Consent', cl.consent)}
  </div>`;
}

function _sigBlockHTML(contract, showAdmin) {
  const cl        = contract.client || {};
  const clientSig = contract.signatureData ? `<img src="${contract.signatureData}" class="signature-img" alt="Client signature">` : '<div style="height:80px;border:1px dashed #ccc;border-radius:6px"></div>';
  const clientDate = contract.signedAt ? 'Signed: ' + new Date(contract.signedAt).toLocaleDateString() : '';
  let adminCol = '';
  if (showAdmin) {
    const artistSig  = contract.adminSignatureData ? `<img src="${contract.adminSignatureData}" class="signature-img" alt="Artist signature">` : '';
    const artistDate = contract.adminSignedAt ? 'Signed: ' + new Date(contract.adminSignedAt).toLocaleDateString() : '';
    adminCol = `<div class="sig-col">
      <div class="sig-col-label">Good Company (Artist)</div>
      ${artistSig}
      <div style="font-family:var(--font-sans);font-size:11px;color:#888;margin-top:6px">${artistDate}</div>
    </div>`;
  }
  return `<div class="sig-col">
    <div class="sig-col-label">Client Signature</div>
    ${clientSig}
    <div style="font-family:var(--font-sans);font-size:11px;color:#888;margin-top:6px">${clientDate}</div>
  </div>${adminCol}`;
}

function toggleContractFieldsReadonly(signed, cl) {
  // Hide time hints and TBD checkboxes when signed
  ['cc-start-time-hint', 'cc-end-time-hint', 'cc-start-time-tbd', 'cc-end-time-tbd'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const target = (el.type === 'checkbox') ? el.closest('label') : el;
      if (target) target.classList.toggle('hidden', signed);
    }
  });

  // Show TBD notice when signed and either time is TBD
  const notice = document.getElementById('tbd-time-notice');
  if (notice) notice.classList.toggle('hidden', !signed || (cl.startTime !== 'TBD' && cl.endTime !== 'TBD'));

  const pairs = [
    { input: 'cc-start-time',    display: 'cc-start-time-display',    val: fmtTimeSafe(cl.startTime) },
    { input: 'cc-end-time',      display: 'cc-end-time-display',      val: fmtTimeSafe(cl.endTime)   },
    { input: 'cc-venue',         display: 'cc-venue-display',         val: cl.venue       || '—' },
    { input: 'cc-contact-name',  display: 'cc-contact-name-display',  val: cl.contactName || '—' },
    { input: 'cc-address',       display: 'cc-address-display',       val: cl.address     || '—' },
    { input: 'cc-email',         display: 'cc-email-display',         val: cl.email       || '—' },
    { input: 'cc-phone',         display: 'cc-phone-display',         val: cl.phone       || '—' }
  ];
  pairs.forEach(p => {
    const inp = document.getElementById(p.input);
    const dis = document.getElementById(p.display);
    if (inp) inp.classList.toggle('hidden', signed);
    if (dis) { dis.classList.toggle('hidden', !signed); dis.textContent = p.val; }
  });

  // Payment method radio group
  const pmOptions = document.getElementById('payment-method-options');
  const pmSigned  = document.getElementById('payment-method-signed-display');
  const pmLabelU  = document.getElementById('payment-method-label-unsigned');
  const pmLabelS  = document.getElementById('payment-method-label-signed');
  const PAYMENT_INSTRUCTIONS = {
    'Check':  'Check made payable to <strong>Work-Men Music, LLC</strong> and mailed to 176 N 20th St, Columbus, OH 43203.',
    'Venmo':  'Venmo payment made to <strong>@ginofred</strong> (last 4 digits of phone number is 2128 for verification).',
    'Zelle':  'Zelle payment made to <strong>gino@gcweddingband.com</strong>.'
  };
  if (pmOptions) pmOptions.classList.toggle('hidden', signed);
  if (pmSigned) {
    pmSigned.classList.toggle('hidden', !signed);
    pmSigned.innerHTML = PAYMENT_INSTRUCTIONS[cl.paymentMethod]
      || (cl.paymentMethod ? escHtml(cl.paymentMethod) : '—');
  }
  if (pmLabelU)  pmLabelU.classList.toggle('hidden', signed);
  if (pmLabelS)  pmLabelS.classList.toggle('hidden', !signed);

  // Attire radio group
  const atOptions = document.getElementById('attire-options');
  const atSigned  = document.getElementById('attire-signed-display');
  const atLabelU  = document.getElementById('attire-label-unsigned');
  const atLabelS  = document.getElementById('attire-label-signed');
  if (atOptions) atOptions.classList.toggle('hidden', signed);
  if (atSigned)  { atSigned.classList.toggle('hidden', !signed); atSigned.textContent = cl.dressCode || '—'; }
  if (atLabelU)  atLabelU.classList.toggle('hidden', signed);
  if (atLabelS)  atLabelS.classList.toggle('hidden', !signed);

  // Consent radio group
  const cnOptions = document.getElementById('consent-options');
  const cnSigned  = document.getElementById('consent-signed-display');
  const cnLabelU  = document.getElementById('consent-label-unsigned');
  const cnLabelS  = document.getElementById('consent-label-signed');
  if (cnOptions) cnOptions.classList.toggle('hidden', signed);
  if (cnSigned)  { cnSigned.classList.toggle('hidden', !signed); cnSigned.textContent = cl.consent || '—'; }
  if (cnLabelU)  cnLabelU.classList.toggle('hidden', signed);
  if (cnLabelS)  cnLabelS.classList.toggle('hidden', !signed);
}

/* ---- Signature Canvas ---- */
let _sigCanvas, _sigCtx, _sigDrawing = false;

function initSignatureCanvas() {
  _sigCanvas  = document.getElementById('signature-canvas');
  if (!_sigCanvas) return;
  _sigCtx     = _sigCanvas.getContext('2d');
  _sigDrawing = false;

  const dpr  = window.devicePixelRatio || 1;
  const rect = _sigCanvas.getBoundingClientRect();
  if (rect.width > 0) {
    _sigCanvas.width  = rect.width  * dpr;
    _sigCanvas.height = rect.height * dpr;
    _sigCtx.scale(dpr, dpr);
  }
  _sigCtx.strokeStyle = '#153147';
  _sigCtx.lineWidth   = 2;
  _sigCtx.lineCap     = 'round';
  _sigCtx.lineJoin    = 'round';

  function pos(e) {
    const r = _sigCanvas.getBoundingClientRect();
    const s = e.touches ? e.touches[0] : e;
    return { x: s.clientX - r.left, y: s.clientY - r.top };
  }
  const start = e => { e.preventDefault(); _sigDrawing=true; const p=pos(e); _sigCtx.beginPath(); _sigCtx.moveTo(p.x,p.y); };
  const draw  = e => { if(!_sigDrawing)return; e.preventDefault(); const p=pos(e); _sigCtx.lineTo(p.x,p.y); _sigCtx.stroke(); };
  const stop  = ()  => { _sigDrawing=false; };

  const clone = _sigCanvas.cloneNode(true);
  _sigCanvas.parentNode.replaceChild(clone, _sigCanvas);
  _sigCanvas = clone;
  _sigCtx    = _sigCanvas.getContext('2d');
  if (rect.width > 0) { _sigCanvas.width=rect.width*dpr; _sigCanvas.height=rect.height*dpr; _sigCtx.scale(dpr,dpr); }
  _sigCtx.strokeStyle='#153147'; _sigCtx.lineWidth=2; _sigCtx.lineCap='round'; _sigCtx.lineJoin='round';

  _sigCanvas.addEventListener('mousedown',  start, {passive:false});
  _sigCanvas.addEventListener('mousemove',  draw,  {passive:false});
  _sigCanvas.addEventListener('mouseup',    stop);
  _sigCanvas.addEventListener('mouseleave', stop);
  _sigCanvas.addEventListener('touchstart', start, {passive:false});
  _sigCanvas.addEventListener('touchmove',  draw,  {passive:false});
  _sigCanvas.addEventListener('touchend',   stop);

  // Re-wire clear button after canvas swap
  const clearBtn = document.getElementById('sig-clear');
  if (clearBtn) {
    clearBtn.onclick = () => _sigCtx.clearRect(0, 0, _sigCanvas.width, _sigCanvas.height);
  }
}

function isSignatureEmpty() {
  if (!_sigCanvas || !_sigCtx) return true;
  const d = _sigCtx.getImageData(0, 0, _sigCanvas.width, _sigCanvas.height).data;
  return !Array.from(d).some((v, i) => i % 4 === 3 && v > 0);
}

/* ---- Admin counter-signature canvas ---- */
let _adminSigCanvas, _adminSigCtx, _adminSigDrawing = false;

function initAdminSigCanvas() {
  _adminSigCanvas = document.getElementById('admin-sig-canvas');
  if (!_adminSigCanvas) return;

  const dpr  = window.devicePixelRatio || 1;
  const rect = _adminSigCanvas.getBoundingClientRect();

  const clone = _adminSigCanvas.cloneNode(true);
  _adminSigCanvas.parentNode.replaceChild(clone, _adminSigCanvas);
  _adminSigCanvas = clone;
  _adminSigCtx    = _adminSigCanvas.getContext('2d');
  _adminSigDrawing = false;

  if (rect.width > 0) {
    _adminSigCanvas.width  = rect.width  * dpr;
    _adminSigCanvas.height = rect.height * dpr;
    _adminSigCtx.scale(dpr, dpr);
  }
  _adminSigCtx.strokeStyle = '#153147';
  _adminSigCtx.lineWidth   = 2;
  _adminSigCtx.lineCap     = 'round';
  _adminSigCtx.lineJoin    = 'round';

  function pos(e) {
    const r = _adminSigCanvas.getBoundingClientRect();
    const s = e.touches ? e.touches[0] : e;
    return { x: s.clientX - r.left, y: s.clientY - r.top };
  }
  const start = e => { e.preventDefault(); _adminSigDrawing=true; const p=pos(e); _adminSigCtx.beginPath(); _adminSigCtx.moveTo(p.x,p.y); };
  const draw  = e => { if(!_adminSigDrawing)return; e.preventDefault(); const p=pos(e); _adminSigCtx.lineTo(p.x,p.y); _adminSigCtx.stroke(); };
  const stop  = ()  => { _adminSigDrawing=false; };

  _adminSigCanvas.addEventListener('mousedown',  start, {passive:false});
  _adminSigCanvas.addEventListener('mousemove',  draw,  {passive:false});
  _adminSigCanvas.addEventListener('mouseup',    stop);
  _adminSigCanvas.addEventListener('mouseleave', stop);
  _adminSigCanvas.addEventListener('touchstart', start, {passive:false});
  _adminSigCanvas.addEventListener('touchmove',  draw,  {passive:false});
  _adminSigCanvas.addEventListener('touchend',   stop);

  const clearBtn = document.getElementById('admin-sig-clear');
  if (clearBtn) clearBtn.onclick = () => _adminSigCtx.clearRect(0, 0, _adminSigCanvas.width, _adminSigCanvas.height);
}

function isAdminSigEmpty() {
  if (!_adminSigCanvas || !_adminSigCtx) return true;
  const d = _adminSigCtx.getImageData(0, 0, _adminSigCanvas.width, _adminSigCanvas.height).data;
  return !Array.from(d).some((v, i) => i % 4 === 3 && v > 0);
}

async function adminCounterSign(clientId) {
  if (isAdminSigEmpty()) { showToast('Please provide your signature.'); return; }
  const sigDate = document.getElementById('admin-sig-date').value;
  if (!sigDate) { showToast('Please enter the date.'); return; }

  const blob = await new Promise(res => _adminSigCanvas.toBlob(res, 'image/png'));
  let sigUrl = _adminSigCanvas.toDataURL('image/png'); // fallback
  try { sigUrl = await uploadSignature(clientId, 'admin', blob); } catch(e) { console.error('Sig upload failed:', e); }

  const contract              = DB.getContract(clientId);
  contract.adminSignatureData = sigUrl;
  // Parse date-only string as local midnight, not UTC midnight (avoids off-by-one in US timezones)
  contract.adminSignedAt      = sigDate ? new Date(sigDate + 'T00:00:00').getTime() : Date.now();
  DB.setContract(clientId, contract);

  showToast('Agreement fully executed!');
  openClientDetail(clientId);
}

/* ============================================
   CONTRACT LANGUAGE EDITOR
   ============================================ */

// Snapshot of original section HTML captured at DOMContentLoaded, before any render
// modifies the live DOM. _sectionBaseHTML uses this so the comparison baseline never drifts.
const _CONTRACT_HTML_DEFAULTS = {};

const CONTRACT_SECTIONS = [
  { key: 'scope',           label: '2. Scope of Services' },
  { key: 'paymentTerms',    label: '4. Payment Terms' },
  { key: 'clientReqs',      label: '3. Client Requirements' },
  { key: 'gcp',             label: '6. Good Company Planner' },
  { key: 'songRequests',    label: '7. Song Requests' },
  { key: 'serviceGuarantee',label: '9. Personal Service Guarantee' },
  { key: 'accessSetup',     label: '10. Access and Setup' },
  { key: 'attendance',      label: '11. Attendance' },
  { key: 'legal',           label: '13. Legal and Liability' },
  { key: 'actsOfGod',       label: '14. Acts of God' },
  { key: 'indemnification', label: '15. Client Indemnification' },
  { key: 'assignability',   label: '16. Assignability' },
  { key: 'contractor',      label: '17. Independent Contractor' },
  { key: 'entireAgreement', label: '18. Entire Agreement' },
  { key: 'modification',    label: '19. Modification' },
  { key: 'waiver',          label: '20. Waiver' },
  { key: 'governingLaw',    label: '21. Governing Law' }
];

// Section 2 contains the services list, which renderClientContract fills from the admin's
// checkbox selections. Editors show it as a read-only preview; it is always saved empty.
const SCOPE_LIST_SEL = '[data-scope-services-list]';

function _fillScopeListPreview(editEl, labels) {
  const list = editEl && editEl.querySelector(SCOPE_LIST_SEL);
  if (!list) return;
  list.setAttribute('contenteditable', 'false');
  list.innerHTML = labels.length
    ? labels.map(l => `<li>${escHtml(l)}</li>`).join('')
    : '<li style="color:#aaa;font-style:italic">Selected services appear here</li>';
}

// Section 4 amounts and dates are [data-pay-field] slots filled from the contract fees.
// Editors show them as read-only previews; they are always saved as "—".
const PAY_FIELD_SEL = '[data-pay-field]';

function _paymentFieldValues(a, client) {
  const fee     = parseFloat(a.performanceFee) || 0;
  const trans   = parseFloat(a.transportation)  || 0;
  const lodge   = parseFloat(a.lodging)          || 0;
  const total   = fee + trans + lodge;
  const deposit = total * 0.25;
  return {
    fee:            fmtMoney(a.performanceFee),
    transportation: fmtMoney(a.transportation),
    lodging:        fmtMoney(a.lodging),
    total:          fmtMoney(total),
    deposit:        fmtMoney(deposit),
    balance:        fmtMoney(total - deposit),
    balanceDue:     fmtDate(a.eventDate || (client && client.eventDate)) || '—',
  };
}

/* Master editor has no client, so slots show what fills them */
const PAY_FIELD_LABELS = {
  fee: '[performance fee]', transportation: '[transportation]', lodging: '[lodging]',
  total: '[total cost]', deposit: '[25% deposit]', balance: '[remaining balance]', balanceDue: '[event date]',
};

function _fillPayFieldsPreview(editEl, values) {
  if (!editEl) return;
  editEl.querySelectorAll(PAY_FIELD_SEL).forEach(el => {
    el.setAttribute('contenteditable', 'false');
    el.textContent = values[el.dataset.payField] || '—';
  });
}

/* Editor HTML with the services-list and amount previews stripped, ready to compare/save */
function _editorSectionHTML(editEl) {
  const clone = editEl.cloneNode(true);
  const list  = clone.querySelector(SCOPE_LIST_SEL);
  if (list) { list.innerHTML = ''; list.removeAttribute('contenteditable'); }
  clone.querySelectorAll(PAY_FIELD_SEL).forEach(el => { el.textContent = '—'; el.removeAttribute('contenteditable'); });
  return clone.innerHTML.trim();
}

/* Section 2 must keep its services list, or the selected services would vanish from the contract */
function _scopeListMissing(editEl) {
  return !!editEl && !editEl.querySelector(SCOPE_LIST_SEL);
}

function _sectionBaseHTML(key) {
  // Priority: master contract override, then the original page HTML (captured at load time).
  // Never reads the live DOM — renderClientContract modifies scope-services-list, so reading
  // the live DOM would give a drifting baseline that causes false "modified" detections.
  const master = DB.getMasterContract();
  if (master[key]) return master[key];
  return _CONTRACT_HTML_DEFAULTS[key] || '';
}

/* ---- Per-client section visibility ----
   contract.hiddenSections lists section keys (data-section-key) left out of this client's
   contract. Visible sections renumber, and "Section Na" cross-references follow. */
const LOCKED_SECTIONS = new Set(['eventDetails', 'contact', 'agreement']);
const _SECTION_ORIG = []; // [{ key, num, title }] captured at load, in page order

function _captureSectionDefaults() {
  document.querySelectorAll('#contract-print-area [data-section-key]').forEach(block => {
    const h = block.querySelector('.agreement-section-title');
    const m = h && h.textContent.trim().match(/^(\d+)\.\s*(.*)$/);
    if (m) _SECTION_ORIG.push({ key: block.dataset.sectionKey, num: +m[1], title: m[2] });
  });
}

function _hiddenSections(contract) {
  return new Set((contract.hiddenSections || []).filter(k => !LOCKED_SECTIONS.has(k)));
}

/* original section number → displayed number */
function _sectionNumberMap(contract) {
  const hidden = _hiddenSections(contract);
  const map = {};
  let n = 0;
  _SECTION_ORIG.forEach(s => { if (!hidden.has(s.key)) map[s.num] = ++n; });
  return map;
}

/* "Section 8" for the given key, numbered as this client's contract shows it */
function sectionRef(contract, key) {
  const s = _SECTION_ORIG.find(x => x.key === key);
  if (!s) return 'Section';
  return 'Section ' + (_sectionNumberMap(contract)[s.num] || s.num);
}

function applySectionVisibility(contract) {
  const hidden = _hiddenSections(contract);
  const map    = _sectionNumberMap(contract);
  _SECTION_ORIG.forEach(s => {
    const block = document.querySelector('#contract-print-area [data-section-key="' + s.key + '"]');
    if (!block) return;
    block.classList.toggle('hidden', hidden.has(s.key));
    const h = block.querySelector('.agreement-section-title');
    if (h) h.textContent = (map[s.num] || s.num) + '. ' + s.title;
  });
  // Cross-references such as <em>Section 4a</em>. The original text is kept on the element,
  // since sections without custom language are not re-rendered between clients.
  document.querySelectorAll('#contract-print-area em').forEach(em => {
    if (!em.dataset.origRef) {
      const t = em.textContent.trim();
      if (!/^Section \d+[a-z]?$/.test(t)) return;
      em.dataset.origRef = t;
    }
    em.textContent = em.dataset.origRef.replace(/\d+/, d => map[d] || d);
  });
}

function renderSectionToggles(clientId) {
  const wrap = document.getElementById('section-toggles');
  if (!wrap) return;
  const contract = DB.getContract(clientId);
  const hidden   = _hiddenSections(contract);
  const locked   = !!contract.signedAt;
  const hint     = document.getElementById('section-toggles-hint');
  if (hint) hint.textContent = locked
    ? 'This contract has been signed, so its sections can no longer be changed.'
    : 'Uncheck a section to remove it from this client\'s contract. Later sections renumber automatically.';
  wrap.innerHTML = _SECTION_ORIG.filter(s => !LOCKED_SECTIONS.has(s.key)).map(s => {
    const title = s.title.charAt(0) + s.title.slice(1).toLowerCase();
    return `<label class="scope-check-label">
      <input type="checkbox" class="section-toggle" value="${escHtml(s.key)}"
        ${hidden.has(s.key) ? '' : 'checked'} ${locked ? 'disabled' : ''}>
      <span>${s.num}. ${escHtml(title)}</span>
    </label>`;
  }).join('');
  wrap.querySelectorAll('.section-toggle').forEach(cb => {
    cb.addEventListener('change', function() {
      const c = DB.getContract(clientId);
      if (c.signedAt) return;
      const set = _hiddenSections(c);
      if (this.checked) set.delete(this.value); else set.add(this.value);
      c.hiddenSections = Array.from(set);
      DB.setContract(clientId, c);
      const s = _SECTION_ORIG.find(x => x.key === this.value);
      showToast((s ? s.title.charAt(0) + s.title.slice(1).toLowerCase() : 'Section') +
        (this.checked ? ' added to' : ' removed from') + ' the contract.');
    });
  });
}

function renderLangEditor(clientId) {
  renderSectionToggles(clientId);
  const container = document.getElementById('lang-editor-sections');
  if (!container) return;
  const contract      = DB.getContract(clientId);
  const customText    = contract.customText || {};
  const scopeOverrides = contract.scopeLabelOverrides || {};
  const scope         = (contract.admin && contract.admin.scopeOfServices) || [];

  // Render per-service label overrides
  const scopeWrap = document.getElementById('scope-label-overrides');
  if (scopeWrap) {
    if (!scope.length) {
      scopeWrap.innerHTML = '<p style="font-family:var(--font-sans);font-size:12px;color:#bbb;margin:0 0 8px">No scope of services selected yet.</p>';
    } else {
      scopeWrap.innerHTML = scope.map(svc => `
        <div class="field-group" style="margin-bottom:10px">
          <label style="font-size:11px;color:#999">${escHtml(svc)}</label>
          <input type="text" class="scope-label-input" data-service="${escHtml(svc)}"
            placeholder="${escHtml(svc)}"
            value="${escHtml(scopeOverrides[svc] || '')}">
        </div>`).join('');
    }
  }

  container.innerHTML = CONTRACT_SECTIONS.map(s => {
    const baseHTML    = _sectionBaseHTML(s.key);
    const currentHTML = customText[s.key] || baseHTML;
    const isCustom    = !!customText[s.key];
    return `<div class="lang-section-block">
      <div class="lang-section-block-label">
        <span>${escHtml(s.label)}${isCustom ? ' <span class="lang-custom-badge">Custom</span>' : ''}</span>
        <button type="button" class="lang-reset-btn" data-section="${s.key}" title="Reset to master/default">Reset</button>
      </div>
      ${s.key === 'paymentTerms' ? '<p class="lang-section-hint">Highlighted amounts and dates fill in from the contract fees. Edit the wording around them, or delete one to remove it.</p>' : ''}
      <div class="lang-section-edit" id="lang-${s.key}" contenteditable="true">${currentHTML}</div>
    </div>`;
  }).join('');

  const scopeLabels = scope.map(svc => scopeOverrides[svc] || svc);
  _fillScopeListPreview(document.getElementById('lang-scope'), scopeLabels);
  const payPreview = _paymentFieldValues(contract.admin || {}, DB.getClients().find(c => c.id === clientId));
  _fillPayFieldsPreview(document.getElementById('lang-paymentTerms'), payPreview);

  container.querySelectorAll('.lang-reset-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const edit = document.getElementById('lang-' + this.dataset.section);
      if (!edit) return;
      edit.innerHTML = _sectionBaseHTML(this.dataset.section);
      _fillScopeListPreview(edit, scopeLabels);
      _fillPayFieldsPreview(edit, payPreview);
    });
  });
}

function saveLangOverrides(clientId) {
  if (_scopeListMissing(document.getElementById('lang-scope'))) {
    showToast('Section 2 is missing its list of services. Click Reset on Section 2 to restore it.', 5000);
    return;
  }
  const contract   = DB.getContract(clientId);
  const customText = {};
  CONTRACT_SECTIONS.forEach(s => {
    const el = document.getElementById('lang-' + s.key);
    if (!el) return;
    const currentHTML = _editorSectionHTML(el);
    const baseHTML    = _sectionBaseHTML(s.key);
    if (currentHTML !== baseHTML) customText[s.key] = currentHTML;
  });
  contract.customText = customText;

  // Save scope label overrides
  const scopeOverrides = {};
  document.querySelectorAll('.scope-label-input').forEach(inp => {
    const svc = inp.dataset.service;
    const val = inp.value.trim();
    if (svc && val && val !== svc) scopeOverrides[svc] = val;
  });
  contract.scopeLabelOverrides = scopeOverrides;

  DB.setContract(clientId, contract);
  flashSaved('lang-saved-confirm');
  showToast('Contract language saved.');
}

function applyLangOverrides(contract) {
  const masterText = DB.getMasterContract();
  const customText = contract.customText || {};
  CONTRACT_SECTIONS.forEach(s => {
    const el = document.querySelector('[data-contract-section="' + s.key + '"]');
    if (!el) return;
    // Priority: per-client override → master contract → HTML default
    if (customText[s.key]) {
      el.innerHTML = customText[s.key];
    } else if (masterText[s.key]) {
      el.innerHTML = masterText[s.key];
    } else if (_CONTRACT_HTML_DEFAULTS[s.key]) {
      // Reset, so a previously viewed client's custom text doesn't carry over
      el.innerHTML = _CONTRACT_HTML_DEFAULTS[s.key];
    }
  });
}

/* ============================================
   ADMIN MASTER CONTRACT EDITOR
   ============================================ */

function renderMasterContractEditor() {
  const container  = document.getElementById('master-contract-sections');
  if (!container) return;
  const masterText = DB.getMasterContract();

  container.innerHTML = CONTRACT_SECTIONS.map(s => {
    const htmlDefault = _CONTRACT_HTML_DEFAULTS[s.key] || '';
    const currentHTML = masterText[s.key] || htmlDefault;
    const isOverride  = !!masterText[s.key];
    return `<div class="lang-section-block">
      <div class="lang-section-block-label">
        <span>${escHtml(s.label)}${isOverride ? ' <span class="lang-custom-badge">Modified</span>' : ''}</span>
        <button type="button" class="lang-reset-btn master-reset-btn" data-section="${s.key}" title="Reset to original HTML default">Reset to Original</button>
      </div>
      ${s.key === 'paymentTerms' ? '<p class="lang-section-hint">Highlighted amounts and dates fill in from each contract\'s fees. Edit the wording around them, or delete one to remove it.</p>' : ''}
      <div class="lang-section-edit" id="master-lang-${s.key}" contenteditable="true">${currentHTML}</div>
    </div>`;
  }).join('');

  _fillScopeListPreview(document.getElementById('master-lang-scope'), []);
  _fillPayFieldsPreview(document.getElementById('master-lang-paymentTerms'), PAY_FIELD_LABELS);

  container.querySelectorAll('.master-reset-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const edit = document.getElementById('master-lang-' + this.dataset.section);
      if (!edit) return;
      edit.innerHTML = _CONTRACT_HTML_DEFAULTS[this.dataset.section] || '';
      _fillScopeListPreview(edit, []);
      _fillPayFieldsPreview(edit, PAY_FIELD_LABELS);
    });
  });
}

function saveMasterContract() {
  if (_scopeListMissing(document.getElementById('master-lang-scope'))) {
    showToast('Section 2 is missing its list of services. Click Reset to Original on Section 2 to restore it.', 5000);
    return;
  }
  const masterText = {};
  CONTRACT_SECTIONS.forEach(s => {
    const el = document.getElementById('master-lang-' + s.key);
    if (!el) return;
    const htmlDefault = _CONTRACT_HTML_DEFAULTS[s.key] || '';
    const currentHTML = _editorSectionHTML(el);
    if (currentHTML !== htmlDefault) masterText[s.key] = currentHTML;
  });
  DB.setMasterContract(masterText);
  flashSaved('master-contract-saved');
  showToast('Master contract saved. All future contracts will use this language.');
}

/* ============================================
   CLIENT SONG SELECTOR (checkbox version)
   ============================================ */

function _normalizePref(v) {
  // Migrate old 'Other Request' value → 'Yes'
  if (v === 'Other Request') return 'Yes';
  return v;
}

function _songSelectionCounts(prefs) {
  const priorityCount = Object.values(prefs).filter(v => v === 'Priority').length;
  const yesCount      = Object.values(prefs).filter(v => v === 'Yes').length;
  return { priorityCount, yesCount, total: priorityCount + yesCount };
}

function renderSongSelector(clientId) {
  const client   = DB.getClients().find(c => c.id === clientId);
  const gcp      = DB.getGCP(clientId);
  const rawPrefs = gcp.songs || {};
  const prefs    = {};
  Object.keys(rawPrefs).forEach(k => { prefs[k] = _normalizePref(rawPrefs[k]); });

  // Set the first-view baseline the very first time this client opens the selector.
  // Legacy clients who already have selections get baseline=1 so recently-added songs
  // can surface as new. Fresh clients with no selections get Date.now() so nothing
  // in the existing catalog ever jumps in as "new" once they start clicking.
  if (!gcp.songsFirstViewedAt) {
    gcp.songsFirstViewedAt = countSelectedSongs(clientId) > 0 ? 1 : Date.now();
    DB.setGCPField(clientId, 'songsFirstViewedAt', gcp.songsFirstViewedAt);
  }

  // Freeze the set of new song IDs once per browser session, applying the 30-day window.
  if (!_newSongIds[clientId]) {
    const baseline    = gcp.songsFirstViewedAt;
    const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000;
    const cutoff      = Date.now() - THIRTY_DAYS;
    _newSongIds[clientId] = new Set(
      DB.getMasterSongs()
        .filter(s => s.addedAt > baseline && s.addedAt > cutoff)
        .map(s => s.id)
    );
  }
  const frozenNewIds = _newSongIds[clientId];

  const query    = (document.getElementById('song-selector-search').value || '').toLowerCase();
  const allSongs = DB.getMasterSongs()
    .filter(s => !query || s.title.toLowerCase().includes(query) || s.artist.toLowerCase().includes(query))
    .sort((a, b) => a.title.localeCompare(b.title));
  const newSongs = allSongs.filter(s => frozenNewIds.has(s.id));

  const { total } = _songSelectionCounts(prefs);
  const hasStarted = total > 0 || (gcp.songRequests || []).length > 0;
  const labelEl = document.getElementById('songs-selected-count');
  if (labelEl) labelEl.textContent = total + ' song' + (total === 1 ? '' : 's') + ' marked';


  function songHTML(s) {
    const isNew = frozenNewIds.has(s.id);
    const pref  = prefs[s.id] || '';
    const newBadge = (isNew && !pref && hasStarted) ? ' <span class="song-new-badge">New</span>' : '';
    const chk = (val) => pref === val ? 'checked' : '';
    const previewUrl = SPOTIFY_PREVIEWS[(s.title || '').toLowerCase()];
    const previewBtn = previewUrl
      ? `<button class="song-preview-btn" data-preview-url="${escHtml(previewUrl)}"
           onclick="toggleSongPreview(this)" title="Preview on Spotify"
           aria-label="Preview ${escHtml(s.title)} on Spotify"><i class="fas fa-play"></i></button>`
      : `<span class="song-preview-spacer"></span>`;
    return `<div class="song-item">
      <div class="song-info">
        ${previewBtn}
        <div class="song-text">
          <div class="song-title">${escHtml(s.title)}${newBadge}</div>
          <div class="song-artist">${escHtml(s.artist)}</div>
        </div>
      </div>
      <div class="song-check-cell priority-cell">
        <input type="checkbox" data-song-id="${s.id}" data-pref="Priority"
          onchange="updateSongPref('${clientId}','${s.id}','Priority',this.checked)"
          ${chk('Priority')}>
      </div>
      <div class="song-check-cell yes-cell">
        <input type="checkbox" data-song-id="${s.id}" data-pref="Yes"
          onchange="updateSongPref('${clientId}','${s.id}','Yes',this.checked)"
          ${chk('Yes')}>
      </div>
      <div class="song-check-cell dnp-cell">
        <input type="checkbox" data-song-id="${s.id}" data-pref="Do Not Play"
          onchange="updateSongPref('${clientId}','${s.id}','Do Not Play',this.checked)"
          ${chk('Do Not Play')}>
      </div>
    </div>`;
  }

  const newSection = document.getElementById('new-songs-section');
  const newList    = document.getElementById('new-songs-list');
  if (newSongs.length && !query && hasStarted) {
    newSection.classList.remove('hidden');
    newList.innerHTML = newSongs.map(songHTML).join('');
  } else {
    newSection.classList.add('hidden');
  }
  document.getElementById('all-songs-list').innerHTML = allSongs.map(songHTML).join('');

  renderSongRequests(clientId);
}

function updateSongPref(clientId, songId, pref, checked) {
  const gcp   = DB.getGCP(clientId);
  const prefs = {};
  Object.keys(gcp.songs || {}).forEach(k => { prefs[k] = _normalizePref(gcp.songs[k]); });

  // Radio behavior: one option per song
  if (checked) {
    prefs[songId] = pref;
  } else {
    delete prefs[songId];
  }

  DB.setGCPField(clientId, 'songs', prefs);
  renderSongSelector(clientId);
}

function refLinkIcon(url) {
  if (/spotify\.com/i.test(url))  return '<i class="fab fa-spotify"></i>';
  if (/youtu(be\.com|\.be)/i.test(url)) return '<i class="fab fa-youtube"></i>';
  return '<i class="fas fa-link"></i>';
}

function renderSongRequests(clientId) {
  const gcp      = DB.getGCP(clientId);
  const requests = gcp.songRequests || [];

  const priority = requests.filter(r => r.type === 'Priority');
  const other    = requests.filter(r => r.type === 'Other');

  const prioEl = document.getElementById('req-priority-count');
  const otherEl = document.getElementById('req-other-count');
  if (prioEl)  prioEl.textContent  = priority.length;
  if (otherEl) otherEl.textContent = other.length;

  const container = document.getElementById('song-requests-list');
  if (!container) return;

  if (!requests.length) {
    container.innerHTML = '<p class="req-empty-msg">No song requests yet. Add one below.</p>';
    return;
  }

  function reqHTML(r) {
    const cls = r.type === 'Priority' ? 'req-item-priority' : 'req-item-other';
    const badge = r.type === 'Priority'
      ? '<span class="req-type-badge req-badge-priority"><i class="fas fa-star"></i> Priority</span>'
      : '<span class="req-type-badge req-badge-other"><i class="fas fa-music"></i> Other</span>';
    const spotifyHTML = r.spotify
      ? `<a href="${escHtml(r.spotify)}" target="_blank" rel="noopener" class="req-spotify-link" title="Open link">${refLinkIcon(r.spotify)}</a>`
      : '';
    return `<div class="song-request-item ${cls}">
      <div class="song-info">
        <div class="song-title">${escHtml(r.title)}${spotifyHTML}</div>
        <div class="song-artist">${escHtml(r.artist)}</div>
      </div>
      ${badge}
      <button class="song-delete-btn" onclick="deleteSongRequest('${clientId}','${r.id}')" title="Remove request">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>`;
  }

  container.innerHTML =
    priority.map(reqHTML).join('') +
    other.map(reqHTML).join('');
}

function addSongRequest(clientId) {
  const titleEl   = document.getElementById('req-title');
  const artistEl  = document.getElementById('req-artist');
  const spotifyEl = document.getElementById('req-spotify');
  const typeEl    = document.querySelector('input[name="req-type"]:checked');

  const title   = (titleEl   ? titleEl.value.trim()   : '');
  const artist  = (artistEl  ? artistEl.value.trim()  : '');
  const spotify = (spotifyEl ? spotifyEl.value.trim() : '');
  const type    = typeEl ? typeEl.value : 'Other';

  if (!title || !artist) { showToast('Please enter both a song title and artist.'); return; }

  const gcp      = DB.getGCP(clientId);
  const requests = gcp.songRequests || [];

  if (type === 'Priority') {
    const prioCount = requests.filter(r => r.type === 'Priority').length;
    if (prioCount >= 2) {
      showToast('Maximum 2 Priority song requests. Remove one first.');
      return;
    }
  }

  const total = requests.length;
  if (total >= 20) { showToast('Maximum 20 song requests reached.'); return; }

  requests.push({ id: uid(), title, artist, type, spotify: spotify || '', addedAt: Date.now() });
  DB.setGCPField(clientId, 'songRequests', requests);

  if (titleEl)   titleEl.value   = '';
  if (artistEl)  artistEl.value  = '';
  if (spotifyEl) spotifyEl.value = '';
  // Reset type to Other
  const otherRadio = document.querySelector('input[name="req-type"][value="Other"]');
  if (otherRadio) otherRadio.checked = true;

  renderSongRequests(clientId);
}

function deleteSongRequest(clientId, requestId) {
  const gcp      = DB.getGCP(clientId);
  const updated  = (gcp.songRequests || []).filter(r => r.id !== requestId);
  DB.setGCPField(clientId, 'songRequests', updated);
  renderSongRequests(clientId);
}

function saveSongSelections(clientId) {
  const songs      = DB.getGCP(clientId).songs || {};
  const catalog    = DB.getMasterSongs();
  const dnpCount   = catalog.filter(s => songs[s.id] === 'Do Not Play').length;
  const maxAllowed = Math.floor(catalog.length * 0.5);

  if (dnpCount > maxAllowed) {
    showToast(
      "You’ve marked more than 50% of our catalog as Do Not Play. " +
      "Please remove some selections so the band has enough material to fill your event.",
      6000
    );
    return;
  }

  showToast('Song selections saved!');
  renderClientDash(clientId);
  showView('view-client-dash');
  setNavSection('Client Portal');
}

/* ============================================
   CLIENT CHECKLIST
   ============================================ */
const CHECKLIST_FIELDS = [
  'cl-arrival-time','cl-loadinlocation','cl-parking','cl-parking-payment',
  'cl-dressing-room','cl-guest-arrival','cl-cocktail-sep','cl-cocktail-sep-location',
  'cl-cocktail-outdoor','cl-cocktail-start','cl-cocktail-end',
  'cl-cocktail-location','cl-cocktail-electric','cl-cocktail-spotify-title','cl-cocktail-spotify',
  'cl-dress-code','cl-coordinator','cl-coordinator-phone',
  'cl-wifi-name','cl-wifi-pass','cl-stage-size','cl-outdoor','cl-power',
  'cl-reception-start','cl-dinner-time','cl-dinner-style','cl-table-announce',
  'cl-meals','cl-band-eat','cl-dance-floor','cl-reception-end',
  'cl-attendance','cl-loadout',
  'cl-announce-party','cl-announce-party-time','cl-announce-party-how','cl-party-names','cl-spotify-party-song','cl-spotify-party-artist','cl-spotify-party',
  'cl-grand-entrance','cl-grand-entrance-time','cl-couple-announce','cl-spotify-couple-song','cl-spotify-couple-artist','cl-spotify-couple',
  'cl-first-dance','cl-first-dance-length','cl-first-dance-song','cl-first-dance-artist','cl-first-dance-spotify',
  'cl-spotify-dinner-title','cl-spotify-dinner','cl-spotify-break-title','cl-spotify-break',
  'cl-notes'
];

function _applyChecklistVisibility(clientId) {
  const contract = DB.getContract(clientId);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];
  const hasJazzBand = scope.includes('Jazz Cocktail Band');

  // Cocktail: separate location text field when "Separate Location" = Yes
  const sepSel = document.getElementById('cl-cocktail-sep');
  const sepLocWrap = document.getElementById('cl-cocktail-sep-location-wrap');
  if (sepLocWrap) sepLocWrap.classList.toggle('hidden', !(sepSel && sepSel.value === 'Yes'));

  // Cocktail band fields: only show when Jazz Cocktail Band is in scope
  document.querySelectorAll('.cl-cocktail-band-field').forEach(el => {
    el.classList.toggle('hidden', !hasJazzBand);
  });

  // Cocktail Spotify: hide when Jazz Cocktail Band is in scope (live band replaces playlist)
  const spotifyWrap = document.getElementById('cl-cocktail-spotify-wrap');
  if (spotifyWrap) spotifyWrap.classList.toggle('hidden', hasJazzBand);

  // Wedding party entrance
  const announceParty = document.getElementById('cl-announce-party');
  const showParty = announceParty && announceParty.value === 'Yes';
  ['cl-announce-party-time-wrap','cl-announce-party-how-wrap','cl-party-names-wrap','cl-spotify-party-wrap','cl-spotify-party-artist-wrap','cl-spotify-party-link-wrap'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', !showParty);
  });

  // Couple grand entrance
  const grandEntrance = document.getElementById('cl-grand-entrance');
  const showCouple = grandEntrance && grandEntrance.value === 'Yes';
  ['cl-grand-entrance-time-wrap','cl-couple-announce-wrap','cl-spotify-couple-wrap','cl-spotify-couple-artist-wrap','cl-spotify-couple-link-wrap'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('hidden', !showCouple);
  });

}

/* ============================================
   VENDOR MEALS
   ============================================ */
const BAND_MEMBERS = ['Gino','Ian','Savannah','Miely','Luebs','Thomas','Lee','Luke','Nick','Hannah'];

function _getVendorMeals(clientId) {
  return DB.getGCP(clientId).vendorMeals || { status: 'custom', options: [], selections: {} };
}

function _saveVendorMeals(clientId, vm) {
  DB.setGCPField(clientId, 'vendorMeals', vm);
}

function renderVendorMeals(clientId) {
  const vm   = _getVendorMeals(clientId);
  const wrap = document.getElementById('cl-vendor-meals-wrap');
  const mealsVal = (document.getElementById('cl-meals') || {}).value;
  if (wrap) wrap.classList.toggle('hidden', mealsVal !== 'Yes');
  if (mealsVal !== 'Yes') return;

  // Status button highlight
  ['custom','na','tbd'].forEach(s => {
    const btn = document.getElementById(`vm-btn-${s}`);
    if (btn) btn.classList.toggle('vm-status-btn--active', vm.status === s);
  });

  // Custom area
  const customArea = document.getElementById('vm-custom-area');
  const statusMsg  = document.getElementById('vm-status-msg');
  const isCustom   = !vm.status || vm.status === 'custom';
  if (customArea) customArea.classList.toggle('hidden', !isCustom);
  if (statusMsg) {
    if (vm.status === 'na') {
      statusMsg.textContent = 'Vendor meals are not applicable for this event.';
      statusMsg.classList.remove('hidden');
    } else if (vm.status === 'tbd') {
      statusMsg.textContent = 'Vendor meal selections are to be determined.';
      statusMsg.classList.remove('hidden');
    } else {
      statusMsg.classList.add('hidden');
    }
  }

  // Options list
  const listEl = document.getElementById('vm-options-list');
  if (listEl) {
    const opts = vm.options || [];
    listEl.innerHTML = opts.length
      ? opts.map((o, i) => `
        <div class="vm-option-item">
          <span class="vm-option-label">${escHtml(o)}</span>
          <button type="button" class="vm-option-delete" onclick="deleteVendorMealOption('${clientId}',${i})" title="Remove">
            <i class="fas fa-times"></i>
          </button>
        </div>`).join('')
      : (isCustom ? '<p class="vm-empty">No meal options added yet. Add at least one above.</p>' : '');
  }

  // Counts from artist selections
  const countsEl = document.getElementById('vm-counts');
  if (countsEl) {
    const sels = vm.selections || {};
    const hasSels = Object.keys(sels).length > 0;
    const mealOptions = vm.options || [];
    if (hasSels && mealOptions.length > 0) {
      const counts = {};
      mealOptions.forEach(o => { counts[o] = 0; });
      Object.values(sels).forEach(v => { if (counts[v] !== undefined) counts[v]++; });
      const mealTotal = Object.values(counts).reduce((a, b) => a + b, 0);
      countsEl.innerHTML = `
        <div class="vm-counts-header">
          <span>Band Selections</span>
          <span class="vm-counts-meta">${mealTotal} meals total</span>
        </div>
        <div class="vm-counts-grid">
          ${mealOptions.map(o => `
            <div class="vm-count-cell">
              <span class="vm-count-num">${counts[o]}</span>
              <span class="vm-count-label">${escHtml(o)}</span>
            </div>`).join('')}
        </div>`;
      countsEl.classList.remove('hidden');
    } else {
      countsEl.classList.add('hidden');
    }
  }
}

function setVendorMealStatus(clientId, status) {
  const vm = _getVendorMeals(clientId);
  vm.status = status;
  if (status !== 'custom') vm.options = [];
  _saveVendorMeals(clientId, vm);
  renderVendorMeals(clientId);
}

function addVendorMealOption(clientId) {
  const inp = document.getElementById('vm-option-input');
  const val = (inp ? inp.value.trim() : '');
  if (!val) return;
  const vm = _getVendorMeals(clientId);
  vm.status = 'custom';
  vm.options = vm.options || [];
  if (!vm.options.includes(val)) vm.options.push(val);
  _saveVendorMeals(clientId, vm);
  if (inp) inp.value = '';
  renderVendorMeals(clientId);
}

function deleteVendorMealOption(clientId, index) {
  const vm = _getVendorMeals(clientId);
  vm.options = (vm.options || []).filter((_, i) => i !== index);
  _saveVendorMeals(clientId, vm);
  renderVendorMeals(clientId);
}

/* ============================================
   SPEECHES
   ============================================ */
function _sortByTime(arr) {
  arr.sort((a, b) => {
    if (!a.time && !b.time) return 0;
    if (!a.time) return 1;
    if (!b.time) return -1;
    return a.time.localeCompare(b.time);
  });
}

function _speechInlineEditHTML(s, clientId) {
  const ALL_RELS = ['Best Man','Maid of Honor','Matron of Honor','Father of the Bride','Mother of the Bride','Father of the Groom','Mother of the Groom','Bride/Groom','Officiant','Bridesmaid','Groomsman','Other'];
  const knownRels = new Set(ALL_RELS);
  const isOther = s.relation && !knownRels.has(s.relation);
  const relVal  = isOther ? 'Other' : (s.relation || '');
  const relOtherVal = isOther ? escHtml(s.relation) : '';
  const opts = ALL_RELS.map(r => `<option${r === relVal ? ' selected' : ''}>${escHtml(r)}</option>`).join('');
  return `
  <div class="speech-inline-edit">
    <div class="speech-add-row">
      <input type="time" id="sp-ie-time" value="${escHtml(s.time || '')}">
      <input type="text" id="sp-ie-speaker" value="${escHtml(s.speaker || '')}" placeholder="Speaker name" autocomplete="off">
      <select id="sp-ie-relation" onchange="document.getElementById('sp-ie-relation-other').classList.toggle('hidden',this.value!=='Other')">
        <option value="">Relation to couple…</option>${opts}
      </select>
      <input type="text" id="sp-ie-relation-other" placeholder="Specify relation…" autocomplete="off"${isOther ? '' : ' class="hidden"'} value="${relOtherVal}">
      <button type="button" class="btn-secondary" onclick="cancelSpeechInlineEdit('${clientId}')"><i class="fas fa-times"></i> Cancel</button>
      <button type="button" class="btn-primary" onclick="saveSpeechInlineEdit('${clientId}')"><i class="fas fa-save"></i> Save</button>
    </div>
    <div class="speech-notes-row">
      <input type="text" id="sp-ie-notes" value="${escHtml(s.notes || '')}" placeholder="Notes (optional)" autocomplete="off">
    </div>
  </div>`;
}

function renderSpeeches(clientId) {
  const el = document.getElementById('speeches-list');
  if (!el) return;
  const speeches = DB.getGCP(clientId).speeches || [];
  _sortByTime(speeches);
  if (!speeches.length) {
    el.innerHTML = '<div class="speech-empty">No speeches added yet.</div>';
    return;
  }
  el.innerHTML = speeches.map(s => {
    const editing = s.id === _editingSpeechId;
    return `
    <div class="speech-item${editing ? ' speech-item--editing' : ''}">
      <div class="speech-main-row">
        <span class="speech-time">${s.time ? escHtml(fmtTime12(s.time)) : '—'}</span>
        <span class="speech-speaker">${escHtml(s.speaker)}</span>
        <span class="speech-relation">${escHtml(s.relation)}</span>
        <div class="item-actions">
          ${editing ? '' : `<button type="button" class="item-action-btn item-action-btn--edit" onclick="editSpeech('${clientId}','${s.id}')" title="Edit"><i class="fas fa-pencil-alt"></i></button>`}
          <button type="button" class="item-action-btn item-action-btn--delete" onclick="deleteSpeech('${clientId}','${s.id}')" title="Remove"><i class="fas fa-times"></i></button>
        </div>
      </div>${s.notes ? `<div class="speech-notes">${escHtml(s.notes)}</div>` : ''}
      ${editing ? _speechInlineEditHTML(s, clientId) : ''}
    </div>`;
  }).join('');
}

function _clearSpeechForm() {
  const els = ['sp-speaker','sp-time','sp-relation','sp-relation-other','sp-notes'];
  els.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  const relOther = document.getElementById('sp-relation-other');
  if (relOther) relOther.classList.add('hidden');
}

function addSpeech(clientId) {
  const speaker  = (document.getElementById('sp-speaker') || {}).value?.trim() || '';
  const relSel   = document.getElementById('sp-relation');
  const relOther = document.getElementById('sp-relation-other');
  const relVal   = relSel ? relSel.value : '';
  const relation = relVal === 'Other' ? (relOther ? relOther.value.trim() : '') : relVal;
  const time     = (document.getElementById('sp-time') || {}).value || '';
  const notes    = (document.getElementById('sp-notes') || {}).value?.trim() || '';
  if (!speaker) { showToast('Please enter a speaker name.'); return; }
  const gcp = DB.getGCP(clientId);
  const speeches = gcp.speeches || [];
  speeches.push({ id: uid(), time, speaker, relation, notes });
  _sortByTime(speeches);
  DB.setGCPField(clientId, 'speeches', speeches);
  _clearSpeechForm();
  renderSpeeches(clientId);
}

function saveSpeechInlineEdit(clientId) {
  if (!_editingSpeechId) return;
  const g = id => document.getElementById(id);
  const speaker  = g('sp-ie-speaker')?.value?.trim() || '';
  const relSel   = g('sp-ie-relation');
  const relOther = g('sp-ie-relation-other');
  const relVal   = relSel ? relSel.value : '';
  const relation = relVal === 'Other' ? (relOther ? relOther.value.trim() : '') : relVal;
  const time     = g('sp-ie-time')?.value || '';
  const notes    = g('sp-ie-notes')?.value?.trim() || '';
  if (!speaker) { showToast('Please enter a speaker name.'); return; }
  const gcp = DB.getGCP(clientId);
  const speeches = gcp.speeches || [];
  const idx = speeches.findIndex(s => s.id === _editingSpeechId);
  if (idx !== -1) {
    speeches[idx] = { ...speeches[idx], time, speaker, relation, notes };
    _sortByTime(speeches);
    DB.setGCPField(clientId, 'speeches', speeches);
  }
  _editingSpeechId = null;
  renderSpeeches(clientId);
}

function cancelSpeechInlineEdit(clientId) {
  _editingSpeechId = null;
  renderSpeeches(clientId);
}

function editSpeech(clientId, speechId) {
  _editingSpeechId = speechId;
  renderSpeeches(clientId);
  setTimeout(() => {
    const ie = document.querySelector('.speech-item--editing .speech-inline-edit');
    if (ie) ie.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 50);
}

function deleteSpeech(clientId, speechId) {
  const gcp = DB.getGCP(clientId);
  const updated = (gcp.speeches || []).filter(s => s.id !== speechId);
  DB.setGCPField(clientId, 'speeches', updated);
  if (_editingSpeechId === speechId) _editingSpeechId = null;
  renderSpeeches(clientId);
}

/* ============================================
   SPECIAL / PARENT DANCES
   ============================================ */
function _danceInlineEditHTML(d, clientId) {
  const WITH_RELS   = ['Bride','Groom','Other'];
  const TITLES      = ['Father','Mother','Step-Father','Step-Mother','Grandfather','Grandmother','Parent','Guardian','Other'];
  const LENGTHS     = ['Full Song','Fade ~30 sec','Fade ~1 min','Fade ~1.5 min','Fade ~2 min','Custom'];
  const isWrOther   = d.withRelation && !['Bride','Groom'].includes(d.withRelation);
  const wrVal       = isWrOther ? 'Other' : (d.withRelation || '');
  const wrOtherVal  = isWrOther ? escHtml(d.withRelation) : '';
  const isTitleOther = d.title && !['Father','Mother','Step-Father','Step-Mother','Grandfather','Grandmother','Parent','Guardian'].includes(d.title);
  const titleVal    = isTitleOther ? 'Other' : (d.title || '');
  const titleOtherVal = isTitleOther ? escHtml(d.title) : '';
  const isCustomLen = d.length && !['Full Song','Fade ~30 sec','Fade ~1 min','Fade ~1.5 min','Fade ~2 min',''].includes(d.length);
  const lenVal      = isCustomLen ? 'Custom' : (d.length || '');
  const wrOpts  = WITH_RELS.map(r  => `<option${r===wrVal?' selected':''}>${escHtml(r)}</option>`).join('');
  const tOpts   = TITLES.map(t    => `<option${t===titleVal?' selected':''}>${escHtml(t)}</option>`).join('');
  const lOpts   = LENGTHS.map(l   => `<option${l===lenVal?' selected':''}>${escHtml(l)}</option>`).join('');
  return `
  <div class="speech-inline-edit">
    <div class="sd-ie-grid">
      <input type="time" id="sd-ie-time" value="${escHtml(d.time||'')}">
      <input type="text" id="sd-ie-name" value="${escHtml(d.name||'')}" placeholder="Name (e.g. Bride)" autocomplete="off">
      <input type="text" id="sd-ie-with-name" value="${escHtml(d.withName||'')}" placeholder="Dancing with (name)" autocomplete="off">
      <select id="sd-ie-with-relation" onchange="document.getElementById('sd-ie-with-relation-other').classList.toggle('hidden',this.value!=='Other')">
        <option value="">Relation…</option>${wrOpts}
      </select>
      <input type="text" id="sd-ie-with-relation-other" placeholder="Specify relation…" value="${wrOtherVal}" autocomplete="off"${isWrOther?'':' class="hidden"'}>
      <select id="sd-ie-title" onchange="document.getElementById('sd-ie-title-other').classList.toggle('hidden',this.value!=='Other')">
        <option value="">Title…</option>${tOpts}
      </select>
      <input type="text" id="sd-ie-title-other" placeholder="Specify title…" value="${titleOtherVal}" autocomplete="off"${isTitleOther?'':' class="hidden"'}>
      <input type="text" id="sd-ie-song"    value="${escHtml(d.song||'')}"    placeholder="Song (optional)" autocomplete="off">
      <input type="text" id="sd-ie-artist"  value="${escHtml(d.artist||'')}"  placeholder="Artist (optional)" autocomplete="off">
      <input type="text" id="sd-ie-spotify" value="${escHtml(d.spotify||'')}" placeholder="Spotify link (optional)" autocomplete="off">
      <select id="sd-ie-length" onchange="document.getElementById('sd-ie-length-custom').classList.toggle('hidden',this.value!=='Custom')">
        <option value="">Song length…</option>${lOpts}
      </select>
      <input type="text" id="sd-ie-length-custom" placeholder="e.g. 2:15" value="${isCustomLen?escHtml(d.length):''}" autocomplete="off"${isCustomLen?'':' class="hidden"'}>
    </div>
    <div class="sd-ie-actions">
      <button type="button" class="btn-secondary" onclick="cancelSpecialDanceInlineEdit('${clientId}')"><i class="fas fa-times"></i> Cancel</button>
      <button type="button" class="btn-primary" onclick="saveSpecialDanceInlineEdit('${clientId}')"><i class="fas fa-save"></i> Save</button>
    </div>
  </div>`;
}

function renderSpecialDances(clientId) {
  const el = document.getElementById('special-dances-list');
  if (!el) return;
  const dances = DB.getGCP(clientId).specialDances || [];
  _sortByTime(dances);
  if (!dances.length) {
    el.innerHTML = '<div class="speech-empty">No special dances added yet.</div>';
    return;
  }
  el.innerHTML = dances.map(d => {
    const editing     = d.id === _editingDanceId;
    const songPart    = d.song   ? ` &mdash; <em>${escHtml(d.song)}${d.artist ? ' / ' + escHtml(d.artist) : ''}</em>` : '';
    const lengthPart  = d.length ? ` <span class="sd-length-badge">${escHtml(d.length)}</span>` : '';
    return `
    <div class="speech-item${editing ? ' speech-item--editing' : ''}">
      <div class="speech-main-row">
        <span class="speech-time">${d.time ? escHtml(fmtTime12(d.time)) : '—'}</span>
        <span class="speech-speaker">${escHtml(d.name)}${d.withRelation ? ' (' + escHtml(d.withRelation) + ')' : ''}</span>
        <span class="speech-relation">dancing with ${escHtml(d.withName)}${d.title ? ' (' + escHtml(d.title) + ')' : ''}${songPart}${lengthPart}</span>
        <div class="item-actions">
          ${editing ? '' : `<button type="button" class="item-action-btn item-action-btn--edit" onclick="editSpecialDance('${clientId}','${d.id}')" title="Edit"><i class="fas fa-pencil-alt"></i></button>`}
          <button type="button" class="item-action-btn item-action-btn--delete" onclick="deleteSpecialDance('${clientId}','${d.id}')" title="Remove"><i class="fas fa-times"></i></button>
        </div>
      </div>
      ${editing ? _danceInlineEditHTML(d, clientId) : ''}
    </div>`;
  }).join('');
}

function _clearDanceForm() {
  ['sd-name','sd-with-name','sd-song','sd-artist','sd-spotify','sd-with-relation-other','sd-title-other'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  ['sd-title','sd-with-relation','sd-length'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  const sdCustom = document.getElementById('sd-length-custom');
  if (sdCustom) { sdCustom.value = ''; sdCustom.classList.add('hidden'); }
  const timeEl = document.getElementById('sd-time');
  if (timeEl) timeEl.value = '';
  const withRelOther = document.getElementById('sd-with-relation-other');
  const titleOther   = document.getElementById('sd-title-other');
  if (withRelOther) withRelOther.classList.add('hidden');
  if (titleOther)   titleOther.classList.add('hidden');
}

function addSpecialDance(clientId) {
  const name         = (document.getElementById('sd-name')                || {}).value?.trim() || '';
  const withRelSel   = document.getElementById('sd-with-relation');
  const withRelOther = document.getElementById('sd-with-relation-other');
  const withRelVal   = withRelSel ? withRelSel.value : '';
  const withRelation = withRelVal === 'Other' ? (withRelOther ? withRelOther.value.trim() : '') : withRelVal;
  const withName     = (document.getElementById('sd-with-name')           || {}).value?.trim() || '';
  const titleSel     = document.getElementById('sd-title');
  const titleOther   = document.getElementById('sd-title-other');
  const titleVal     = titleSel ? titleSel.value : '';
  const title        = titleVal === 'Other' ? (titleOther ? titleOther.value.trim() : '') : titleVal;
  const time         = (document.getElementById('sd-time')                || {}).value || '';
  const song         = (document.getElementById('sd-song')                || {}).value?.trim() || '';
  const artist       = (document.getElementById('sd-artist')              || {}).value?.trim() || '';
  const spotify      = (document.getElementById('sd-spotify')             || {}).value?.trim() || '';
  const length       = _resolveLengthValue('sd-length', 'sd-length-custom');
  if (!name) { showToast('Please enter a name.'); return; }
  const gcp = DB.getGCP(clientId);
  const dances = gcp.specialDances || [];
  dances.push({ id: uid(), time, name, withRelation, withName, title, song, artist, spotify, length });
  _sortByTime(dances);
  DB.setGCPField(clientId, 'specialDances', dances);
  _clearDanceForm();
  renderSpecialDances(clientId);
}

function saveSpecialDanceInlineEdit(clientId) {
  if (!_editingDanceId) return;
  const g = id => document.getElementById(id);
  const name         = g('sd-ie-name')?.value?.trim() || '';
  const withRelSel   = g('sd-ie-with-relation');
  const withRelOther = g('sd-ie-with-relation-other');
  const withRelVal   = withRelSel ? withRelSel.value : '';
  const withRelation = withRelVal === 'Other' ? (withRelOther ? withRelOther.value.trim() : '') : withRelVal;
  const withName     = g('sd-ie-with-name')?.value?.trim()  || '';
  const titleSel     = g('sd-ie-title');
  const titleOther   = g('sd-ie-title-other');
  const titleVal     = titleSel ? titleSel.value : '';
  const title        = titleVal === 'Other' ? (titleOther ? titleOther.value.trim() : '') : titleVal;
  const time         = g('sd-ie-time')?.value    || '';
  const song         = g('sd-ie-song')?.value?.trim()    || '';
  const artist       = g('sd-ie-artist')?.value?.trim()  || '';
  const spotify      = g('sd-ie-spotify')?.value?.trim() || '';
  const lenSel       = g('sd-ie-length');
  const lenCustom    = g('sd-ie-length-custom');
  const length       = lenSel?.value === 'Custom' ? (lenCustom?.value.trim() || '') : (lenSel?.value || '');
  if (!name) { showToast('Please enter a name.'); return; }
  const gcp = DB.getGCP(clientId);
  const dances = gcp.specialDances || [];
  const idx = dances.findIndex(d => d.id === _editingDanceId);
  if (idx !== -1) {
    dances[idx] = { ...dances[idx], time, name, withRelation, withName, title, song, artist, spotify, length };
    _sortByTime(dances);
    DB.setGCPField(clientId, 'specialDances', dances);
  }
  _editingDanceId = null;
  renderSpecialDances(clientId);
}

function cancelSpecialDanceInlineEdit(clientId) {
  _editingDanceId = null;
  renderSpecialDances(clientId);
}

function editSpecialDance(clientId, danceId) {
  _editingDanceId = danceId;
  renderSpecialDances(clientId);
  setTimeout(() => {
    const ie = document.querySelector('.speech-item--editing .speech-inline-edit');
    if (ie) ie.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, 50);
}

function deleteSpecialDance(clientId, danceId) {
  const gcp = DB.getGCP(clientId);
  const updated = (gcp.specialDances || []).filter(d => d.id !== danceId);
  DB.setGCPField(clientId, 'specialDances', updated);
  if (_editingDanceId === danceId) _editingDanceId = null;
  renderSpecialDances(clientId);
}

function autoGrowEl(el) {
  el.style.height = 'auto';
  el.style.height = el.scrollHeight + 'px';
}

function initAutoGrow(container) {
  const root = container || document;
  root.querySelectorAll('textarea.auto-grow').forEach(el => {
    autoGrowEl(el);
    el.addEventListener('input', function() { autoGrowEl(this); });
  });
}

const LENGTH_PRESETS = new Set(['Full Song','Fade ~30 sec','Fade ~1 min','Fade ~1.5 min','Fade ~2 min','Custom','']);

function _applyLengthCustom(selectId, customId, savedValue) {
  const sel = document.getElementById(selectId);
  const inp = document.getElementById(customId);
  if (!sel || !inp) return;
  if (!savedValue || LENGTH_PRESETS.has(savedValue)) {
    sel.value = savedValue || '';
    inp.classList.add('hidden');
    inp.value = '';
  } else {
    sel.value = 'Custom';
    inp.value = savedValue;
    inp.classList.remove('hidden');
  }
}

function _resolveLengthValue(selectId, customId) {
  const sel = document.getElementById(selectId);
  const inp = document.getElementById(customId);
  if (!sel) return '';
  return sel.value === 'Custom' ? (inp ? inp.value.trim() : '') : sel.value;
}

function loadChecklist(clientId) {
  _checklistClientId = clientId;
  const cl = DB.getGCP(clientId).checklist || {};
  CHECKLIST_FIELDS.forEach(id => { const el = document.getElementById(id); if (el && cl[id] !== undefined) el.value = cl[id]; });
  // Restore custom length inputs
  _applyLengthCustom('cl-first-dance-length', 'cl-first-dance-length-custom', cl['cl-first-dance-length'] || '');
  // Seed dress code from contract if not yet set in checklist
  const dcEl = document.getElementById('cl-dress-code');
  if (dcEl && !dcEl.value) {
    const contractDress = (DB.getContract(clientId).client || {}).dressCode || '';
    if (contractDress) dcEl.value = contractDress;
  }
  renderSpeeches(clientId);
  renderSpecialDances(clientId);
  renderVendorMeals(clientId);
  _applyChecklistVisibility(clientId);
  setTimeout(() => initAutoGrow(document.getElementById('view-checklist')), 0);
}

function saveChecklist(clientId) {
  const cl  = {};
  CHECKLIST_FIELDS.forEach(id => { const el = document.getElementById(id); if (el) cl[id] = el.value; });
  // Resolve custom length: replace the "Custom" placeholder with the typed text
  cl['cl-first-dance-length'] = _resolveLengthValue('cl-first-dance-length', 'cl-first-dance-length-custom');
  DB.setGCPField(clientId, 'checklist', cl);
  showToast('Checklist saved!');
  const s = getSession();
  if (s && s.role === 'admin') { renderAdminDash(); showView('view-admin-dash'); }
  else if (s) { renderClientDash(clientId); showView('view-client-dash'); }
}

/* Silent autosave — same logic as saveChecklist but no redirect and no toast */
function _checklistAutosave() {
  if (!_checklistClientId) return;
  const cl  = {};
  CHECKLIST_FIELDS.forEach(id => { const el = document.getElementById(id); if (el) cl[id] = el.value; });
  cl['cl-first-dance-length'] = _resolveLengthValue('cl-first-dance-length', 'cl-first-dance-length-custom');
  DB.setGCPField(_checklistClientId, 'checklist', cl);
  const confirmEl = document.getElementById('checklist-saved-confirm');
  if (confirmEl) {
    confirmEl.textContent = 'Auto-saved';
    confirmEl.classList.remove('hidden');
    clearTimeout(_clSavedMsgTimer);
    _clSavedMsgTimer = setTimeout(() => confirmEl.classList.add('hidden'), 2500);
  }
}

function _triggerChecklistAutosave() {
  clearTimeout(_clAutosaveTimer);
  _clAutosaveTimer = setTimeout(_checklistAutosave, 1500);
}

/* ============================================
   CLIENT CEREMONY PLANNER
   ============================================ */
const CEREMONY_FIELDS = [
  'cer-start','cer-end','cer-officiant-mic','cer-readers-mic',
  'cer-sep-location','cer-distance','cer-outdoor','cer-power',
  'cer-live-family-song','cer-live-bride-song','cer-live-exit-song',
  'cer-duties-seating-link',
  'cer-duties-family-link','cer-duties-family-artist','cer-duties-family-spotify',
  'cer-duties-bride-link','cer-duties-bride-artist','cer-duties-bride-spotify',
  'cer-duties-exit-link','cer-duties-exit-artist','cer-duties-exit-spotify',
  'cer-hybrid-family-song','cer-hybrid-family-artist','cer-hybrid-family-link',
  'cer-hybrid-bride-song','cer-hybrid-bride-artist','cer-hybrid-bride-link',
  'cer-hybrid-exit-song','cer-hybrid-exit-artist','cer-hybrid-exit-link',
  'cer-notes'
];

// Live ceremony moments are chosen from this list (no custom requests)
const CEREMONY_MOMENTS = ['family','bride','exit'];
const CEREMONY_SONGS = [
  'Accidentally in Love','Ave Maria','Birds of a Feather',"Can't Help Falling in Love",'Canon in D',
  'Clair de Lune','Goodbye Yellow Brick Road',"I'm Yours","If I Ain't Got You",
  "Jesu, Joy of Man's Desiring",'Lover','This Will Be (An Everlasting Love)','Viva la Vida','What a Wonderful World'
];

// 30-second previews from the "Good Company Ceremony Music" playlist (4iTRa31Y9hd5BYbrZjUIIU)
const CEREMONY_PREVIEWS = {
  'Accidentally in Love':               { artist: 'Paul Hankinson Covers',       url: 'https://p.scdn.co/mp3-preview/761d54dd3be8cbd739a3f77705f2b8fd1f1be200' },
  'Ave Maria':                          { artist: 'Susan Bach',                  url: 'https://p.scdn.co/mp3-preview/8b83ef949a156e60568b4eb088b7b3aac8db0521' },
  'Birds of a Feather':                 { artist: 'The Piano Cover Guy',         url: 'https://p.scdn.co/mp3-preview/3ec2f6471b1a5703e3e7fb39888fcdc7ef69ed0f' },
  "Can't Help Falling in Love":         { artist: 'Alan Ng',                     url: 'https://p.scdn.co/mp3-preview/c0187be9267dbc7e3846b4c8ac7a380050ff0d0d' },
  'Canon in D':                         { artist: 'Johann Pachelbel',            url: 'https://p.scdn.co/mp3-preview/f4cac52344cb7855730fb93dfa13e2da7335b11e' },
  'Clair de Lune':                      { artist: 'Claude Debussy',              url: 'https://p.scdn.co/mp3-preview/389ee585ddbbbe8e99de9da4aae845e51928d04e' },
  'Goodbye Yellow Brick Road':          { artist: 'Vitamin String Quartet',      url: 'https://p.scdn.co/mp3-preview/ab441d3f0e345e31fc4597140cca5389cfe9b498' },
  "I'm Yours":                          { artist: 'Vitamin String Quartet',      url: 'https://p.scdn.co/mp3-preview/632232ab0b04a0ae7a4afb82c833d8b57a724b9b' },
  "If I Ain't Got You":                 { artist: 'Steven Violín',               url: 'https://p.scdn.co/mp3-preview/3c213ce1570c9c20479a7710ee6ee75768038874' },
  "Jesu, Joy of Man's Desiring":        { artist: 'J.S. Bach, Leon Fleisher',    url: 'https://p.scdn.co/mp3-preview/055dd148334d144c2d6a06f80c8543927f035059' },
  'Lover':                              { artist: 'Paul Hankinson Covers, Clara Tietz', url: 'https://p.scdn.co/mp3-preview/999f1c685a4b8c93553d743ec9d6d9d836b10c4c' },
  'This Will Be (An Everlasting Love)': { artist: 'Stringspace',                 url: 'https://p.scdn.co/mp3-preview/56cc0412f3eb5cc2f33c76d4d7f144d4359075e5' },
  'Viva la Vida':                       { artist: 'La Vid Violin',               url: 'https://p.scdn.co/mp3-preview/92c19cc013ca3a3468b7dfda50e37667bd5e37c7' },
  'What a Wonderful World':             { artist: 'Alan Ng',                     url: 'https://p.scdn.co/mp3-preview/d31c55e7c2c2f65545b4f2fd8b48fbf9b248c4e5' },
};

// Render the collapsible preview list; closing it stops any preview that's playing
function _renderCeremonyPreviews() {
  document.querySelectorAll('[data-ceremony-preview]').forEach(list => {
    list.innerHTML = CEREMONY_SONGS.map(t => {
      const p = CEREMONY_PREVIEWS[t];
      const btn = p
        ? `<button type="button" class="song-preview-btn" data-preview-url="${escHtml(p.url)}"
             onclick="toggleSongPreview(this)" title="Play preview"
             aria-label="Preview ${escHtml(t)}"><i class="fas fa-play"></i></button>`
        : `<span class="song-preview-spacer"></span>`;
      return `<div class="song-item"><div class="song-info">${btn}<div class="song-text">
        <div class="song-title">${escHtml(t)}</div>
        ${p ? `<div class="song-artist">${escHtml(p.artist)}</div>` : ''}
      </div></div></div>`;
    }).join('');
    const det = list.closest('details');
    if (det) det.ontoggle = function() {
      if (!det.open && _previewAudio && _previewBtn && det.contains(_previewBtn)) {
        _previewAudio.pause();
        _previewBtn.innerHTML = '<i class="fas fa-play"></i>';
        _previewBtn = null;
      }
    };
  });
}

// Fill a song dropdown; a previously saved song that's no longer on the list is kept as an extra option
function _fillCeremonySongSelect(sel, current) {
  const songs = CEREMONY_SONGS.slice();
  if (current && !songs.includes(current)) songs.push(current);
  sel.innerHTML = '<option value="">Select a song…</option>' + songs.map(t => '<option>' + escHtml(t) + '</option>').join('');
  sel.value = current || '';
}

function loadCeremony(clientId) {
  const cer = DB.getGCP(clientId).ceremony || {};
  const contract = DB.getContract(clientId);
  const scope = (contract.admin && contract.admin.scopeOfServices) || [];
  const isLive = scope.includes('Live Ceremony Music');
  const isDuties = scope.includes('Ceremony Duties');
  const isHybrid = scope.includes('Hybrid Ceremony');
  const livePanel = document.getElementById('cer-music-live');
  const dutiesPanel = document.getElementById('cer-music-duties');
  const hybridPanel = document.getElementById('cer-music-hybrid');
  if (livePanel) livePanel.classList.toggle('hidden', !isLive);
  if (dutiesPanel) dutiesPanel.classList.toggle('hidden', !isDuties);
  if (hybridPanel) hybridPanel.classList.toggle('hidden', !isHybrid);
  CEREMONY_FIELDS.forEach(id => { const el = document.getElementById(id); if (el && cer[id] !== undefined) el.value = cer[id]; });
  _renderCeremonyPreviews();
  CEREMONY_MOMENTS.forEach(k => {
    const liveSel = document.getElementById('cer-live-' + k + '-song');
    if (liveSel) _fillCeremonySongSelect(liveSel, cer['cer-live-' + k + '-song']);
    const hybSel = document.getElementById('cer-hybrid-' + k + '-live-song');
    if (hybSel) _fillCeremonySongSelect(hybSel, cer['cer-hybrid-' + k + '-mode'] === 'Live' ? cer['cer-hybrid-' + k + '-song'] : '');
  });
  if (isHybrid) {
    CEREMONY_MOMENTS.forEach(function(key) {
      var savedMode = cer['cer-hybrid-' + key + '-mode'];
      if (!savedMode) return;
      var radio = document.querySelector('input[name="cer-hybrid-' + key + '-mode"][value="' + savedMode + '"]');
      if (radio) radio.checked = true;
      var lw = document.getElementById('cer-hybrid-' + key + '-live-wrap');
      var dw = document.getElementById('cer-hybrid-' + key + '-dj-wrap');
      if (lw) lw.classList.toggle('hidden', savedMode !== 'Live');
      if (dw) dw.classList.toggle('hidden', savedMode !== 'DJ');
    });
  }
}

function saveCeremony(clientId) {
  const cer = {};
  CEREMONY_FIELDS.forEach(id => { const el = document.getElementById(id); if (el) cer[id] = el.value; });
  CEREMONY_MOMENTS.forEach(function(key) {
    // Live songs come from the dropdown only — clear any old artist / link
    cer['cer-live-' + key + '-artist'] = '';
    cer['cer-live-' + key + '-link'] = '';
    var checked = document.querySelector('input[name="cer-hybrid-' + key + '-mode"]:checked');
    if (checked) cer['cer-hybrid-' + key + '-mode'] = checked.value;
    if (checked && checked.value === 'Live') {
      var sel = document.getElementById('cer-hybrid-' + key + '-live-song');
      cer['cer-hybrid-' + key + '-song'] = sel ? sel.value : '';
      cer['cer-hybrid-' + key + '-artist'] = '';
      cer['cer-hybrid-' + key + '-link'] = '';
    }
  });
  DB.setGCPField(clientId, 'ceremony', cer);
  showToast('Ceremony planner saved!');
  const s = getSession();
  if (s && s.role === 'admin') { renderAdminDash(); showView('view-admin-dash'); }
  else if (s) { renderClientDash(clientId); showView('view-client-dash'); }
}

/* ============================================
   PRE-SIGNED PDF STORAGE (no parsing)
   ============================================ */
let _pendingPdfData = null; // { file, name }

function storePDFFile(file) {
  _pendingPdfData = { file, name: file.name };
  const confirmEl = document.getElementById('pdf-upload-confirm');
  confirmEl.className = 'pdf-parse-result success';
  confirmEl.innerHTML = '<i class="fas fa-check-circle"></i> <strong>' + escHtml(file.name) + '</strong> ready. Fill in contract details manually after creating the client.';
  confirmEl.classList.remove('hidden');
}

/* ============================================
   CLIENT MANAGEMENT
   ============================================ */
async function addClient(name, email, password, eventDate, spouseName, phone) {
  if (DB.getClients().find(c => c.email.toLowerCase() === email.toLowerCase()))
    return { ok: false, error: 'A client with this email already exists.' };
  try {
    const authUid = await createClientAuth(email.trim().toLowerCase(), password);
    const client  = { id: authUid, name: name.trim(), email: email.trim().toLowerCase(), eventDate: eventDate || '', createdAt: Date.now() };
    if (spouseName && spouseName.trim()) client.spouseName = spouseName.trim();
    if (phone && phone.trim()) client.phone = phone.trim();
    DB.setClients([...DB.getClients(), client]);
    return { ok: true, client };
  } catch(e) {
    if (e.code === 'auth/email-already-in-use') {
      // Orphaned Auth account (Firestore doc was deleted but Auth account wasn't).
      // Auto-delete the orphaned account and retry once.
      try {
        const deleteFn = _functions.httpsCallable('deleteAuthUserByEmail');
        await deleteFn({ email: email.trim().toLowerCase() });
        const authUid = await createClientAuth(email.trim().toLowerCase(), password);
        const client  = { id: authUid, name: name.trim(), email: email.trim().toLowerCase(), eventDate: eventDate || '', createdAt: Date.now() };
        if (spouseName && spouseName.trim()) client.spouseName = spouseName.trim();
        if (phone && phone.trim()) client.phone = phone.trim();
        DB.setClients([...DB.getClients(), client]);
        return { ok: true, client };
      } catch(retryErr) {
        return { ok: false, error: 'A client with this email already exists.' };
      }
    }
    return { ok: false, error: e.message };
  }
}

let _deleteClientId = null;
function confirmDeleteClient(clientId) {
  _deleteClientId = clientId;
  const client = DB.getClients().find(c => c.id === clientId);
  document.getElementById('confirm-title').textContent = 'Delete Client';
  document.getElementById('confirm-body').textContent  =
    `Delete ${client ? client.name : 'this client'}? This permanently removes all their data.`;
  openModal('modal-confirm');
}

async function deleteClient(clientId) {
  await DB.deleteClientData(clientId);
  showToast('Client deleted.');
  renderAdminDash();
  showView('view-admin-dash');
}

/* ============================================
   BOOTSTRAP
   ============================================ */
function bootstrap() {
  _auth.onAuthStateChanged(async function(user) {
    if (!user) { showView('view-login'); updateNav(null); return; }
    const isAdmin = user.email === ADMIN_EMAIL;
    if (isAdmin) {
      await DB.loadAll();
      _currentSession = { role: 'admin', email: user.email, clientId: null };
    } else {
      await DB.loadClientData(user.uid);
      _currentSession = { role: 'client', email: user.email, clientId: user.uid };
    }
    initSeedData();
    updateNav(_currentSession);
    if (isAdmin) { renderAdminDash(); showView('view-admin-dash'); }
    else { renderClientDash(user.uid); showView('view-client-dash'); }
  });
}

/* ============================================
   EVENT LISTENERS
   ============================================ */
document.addEventListener('DOMContentLoaded', function() {
  // Capture original contract section HTML before any renders modify the DOM.
  CONTRACT_SECTIONS.forEach(s => {
    const el = document.querySelector('[data-contract-section="' + s.key + '"]');
    if (el) _CONTRACT_HTML_DEFAULTS[s.key] = el.innerHTML.trim();
  });
  _captureSectionDefaults();

  bootstrap();

  /* ---- Login ---- */
  document.getElementById('login-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const errEl = document.getElementById('login-error');
    errEl.classList.add('hidden');
    const email = document.getElementById('login-email').value.trim();
    const pw    = document.getElementById('login-password').value;
    try {
      await _auth.signInWithEmailAndPassword(email, pw);
      // onAuthStateChanged in bootstrap() handles routing
    } catch(err) {
      const bad = ['auth/user-not-found','auth/wrong-password','auth/invalid-credential','auth/invalid-email'];
      errEl.textContent = bad.includes(err.code) ? 'Invalid email or password.' : err.message;
      errEl.classList.remove('hidden');
    }
  });

  /* ---- Logout ---- */
  document.getElementById('pnav-logout').addEventListener('click', logout);

  /* ---- Admin: client search ---- */
  document.getElementById('client-search').addEventListener('input', renderAdminDash);

  /* ---- Admin: Add client ---- */
  document.getElementById('btn-add-client').addEventListener('click', function() {
    document.getElementById('add-client-form').reset();
    document.getElementById('add-client-error').classList.add('hidden');
    document.getElementById('contract-pre-signed').checked = false;
    document.getElementById('presigned-upload-wrap').classList.add('hidden');
    document.getElementById('pdf-upload-confirm').className = 'pdf-parse-result hidden';
    _pendingPdfData = null;
    openModal('modal-add-client');
  });

  /* Pre-signed checkbox toggle */
  document.getElementById('contract-pre-signed').addEventListener('change', function() {
    document.getElementById('presigned-upload-wrap').classList.toggle('hidden', !this.checked);
    if (!this.checked) {
      _pendingPdfData = null;
      document.getElementById('contract-pdf-input').value = '';
      document.getElementById('pdf-upload-confirm').className = 'pdf-parse-result hidden';
    }
  });

  /* PDF drop zone — store only, no parsing */
  (function() {
    const zone = document.getElementById('pdf-drop-zone');
    const input = document.getElementById('contract-pdf-input');
    zone.addEventListener('dragover', function(e){ e.preventDefault(); zone.classList.add('drag-over'); });
    zone.addEventListener('dragleave', function(){ zone.classList.remove('drag-over'); });
    zone.addEventListener('drop', function(e){
      e.preventDefault(); zone.classList.remove('drag-over');
      const files = Array.from(e.dataTransfer.files).filter(function(f){ return f.type === 'application/pdf'; });
      if (files.length) storePDFFile(files[0]);
    });
    input.addEventListener('change', function(){
      if (this.files.length) storePDFFile(this.files[0]);
    });
  })();

  document.getElementById('add-client-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name   = document.getElementById('new-client-name').value.trim();
    const spouse = document.getElementById('new-client-spouse').value.trim();
    const phone  = document.getElementById('new-client-phone').value.trim();
    const email  = document.getElementById('new-client-email').value.trim();
    const pw     = document.getElementById('new-client-password').value;
    const date   = document.getElementById('new-client-event-date').value;
    const errEl  = document.getElementById('add-client-error');
    if (!name || !email || !pw) { errEl.textContent='Name, email, and password are required.'; errEl.classList.remove('hidden'); return; }

    const submitBtn = this.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    const result = await addClient(name, email, pw, date, spouse, phone);
    if (!result.ok) {
      errEl.textContent = result.error; errEl.classList.remove('hidden');
      if (submitBtn) submitBtn.disabled = false;
      return;
    }

    if (document.getElementById('contract-pre-signed').checked) {
      const cid = result.client.id;
      let pdfUrl = '';
      if (_pendingPdfData && _pendingPdfData.file) {
        try { pdfUrl = await uploadPDF(cid, _pendingPdfData.file); } catch(_) {}
      }
      DB.setContract(cid, {
        preSignedOutsidePortal: true,
        preSignedPdfData: pdfUrl,
        preSignedPdfName: _pendingPdfData ? _pendingPdfData.name : 'performance-agreement.pdf',
        admin:  { eventDate: date || '', scopeOfServices: [] },
        client: { name: name, venue: '', startTime: '', endTime: '', dressCode: '', contactName: '', phone: '' }
      });
      _pendingPdfData = null;
    }

    if (submitBtn) submitBtn.disabled = false;
    closeModal('modal-add-client');
    renderAdminDash();
    showToast('Client added: ' + name);
  });

  /* ---- Admin: On File contract fees — same money formatting, live total + payout breakdown ---- */
  ['ps-performance-fee','ps-transportation','ps-lodging'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => { calcPresignedTotal(); updatePayoutTotals(); });
    el.addEventListener('blur', function() { this.value = fmtMoneyInput(this.value); });
    el.addEventListener('focus', function() {
      const n = parseMoney(this.value);
      this.value = n ? String(n) : '';
    });
  });

  /* ---- Admin: contract auto-calc + money formatting ---- */
  ['ac-performance-fee','ac-transportation','ac-lodging'].forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', calcContractTotals);
    el.addEventListener('blur', function() {
      if (this.value) this.value = fmtMoneyInput(this.value);
    });
    el.addEventListener('focus', function() {
      const n = parseMoney(this.value);
      this.value = n ? String(n) : '';
    });
  });

  /* ---- Admin: band payouts (separate from the contract save) ---- */
  ['ac-performance-fee','ac-transportation','ac-lodging'].forEach(id => {
    document.getElementById(id).addEventListener('input', updatePayoutTotals);
  });
  document.getElementById('btn-save-payouts').addEventListener('click', savePayouts);

  /* ---- Admin: save contract ---- */
  document.getElementById('admin-contract-form').addEventListener('submit', function(e) {
    e.preventDefault();
    if (!currentAdminClientId) return;
    const contract = DB.getContract(currentAdminClientId);
    const fee   = parseMoney(document.getElementById('ac-performance-fee').value);
    const trans = parseMoney(document.getElementById('ac-transportation').value);
    const lodge = parseMoney(document.getElementById('ac-lodging').value);
    const checkedServices = Array.from(
      document.querySelectorAll('input[name="scope-service"]:checked')
    ).map(cb => cb.value);

    contract.admin = {
      clientName:      document.getElementById('ac-client-name').value,
      signerName:      document.getElementById('ac-signer-name').value.trim(),
      eventDate:       document.getElementById('ac-event-date').value,
      performanceFee:  parseMoney(document.getElementById('ac-performance-fee').value),
      transportation:  parseMoney(document.getElementById('ac-transportation').value),
      lodging:         parseMoney(document.getElementById('ac-lodging').value),
      totalCost:       fee + trans + lodge,
      deposit:         (fee + trans + lodge) * 0.25,
      finalBalance:    (fee + trans + lodge) * 0.75,
      scopeOfServices: checkedServices,
      adminNotes:      (contract.admin || {}).adminNotes || ''
    };
    DB.setContract(currentAdminClientId, contract);
    // Sync client name, event date and spouse name back to client record so dashboard stays current
    const spouseVal = document.getElementById('ac-spouse-name').value.trim();
    const nameVal   = contract.admin.clientName.trim();
    const _clients  = DB.getClients();
    const _client   = _clients.find(c => c.id === currentAdminClientId);
    if (_client) {
      if (nameVal) _client.name = nameVal;
      _client.spouseName = spouseVal;
      if (contract.admin.eventDate) _client.eventDate = contract.admin.eventDate;
      DB.setClients(_clients);
    }
    showToast('Contract info saved.');
    renderAdminDash();
    showView('view-admin-dash');
  });

  /* ---- Admin notes: auto-save on input (debounced) ---- */
  let _adminNotesSaveTimer = null;
  const adminNotesTextarea = document.getElementById('ac-admin-notes');
  if (adminNotesTextarea) {
    adminNotesTextarea.addEventListener('input', function() {
      clearTimeout(_adminNotesSaveTimer);
      const savedMsg = document.getElementById('admin-notes-saved-msg');
      if (savedMsg) savedMsg.classList.add('hidden');
      _adminNotesSaveTimer = setTimeout(() => {
        if (!currentAdminClientId) return;
        const contract = DB.getContract(currentAdminClientId);
        if (!contract.admin) contract.admin = {};
        contract.admin.adminNotes = adminNotesTextarea.value;
        DB.setContract(currentAdminClientId, contract);
        if (savedMsg) { savedMsg.classList.remove('hidden'); setTimeout(() => savedMsg.classList.add('hidden'), 2000); }
      }, 800);
    });
  }

  /* ---- Admin: back from client detail ---- */
  document.getElementById('admin-client-back').addEventListener('click', function() {
    renderAdminDash(); showView('view-admin-dash'); setNavSection('Admin Portal');
  });

  document.getElementById('btn-view-as-client').addEventListener('click', function() {
    if (currentAdminClientId) impersonateClient(currentAdminClientId);
  });

  document.getElementById('btn-exit-impersonate').addEventListener('click', exitImpersonation);

  /* ---- Admin: delete client ---- */
  document.getElementById('btn-delete-client').addEventListener('click', function() {
    if (currentAdminClientId) confirmDeleteClient(currentAdminClientId);
  });

  /* ---- Admin: master contract ---- */
  document.getElementById('btn-master-contract').addEventListener('click', function() {
    renderMasterContractEditor(); showView('view-master-contract'); setNavSection('Master Contract');
  });
  document.getElementById('master-contract-back').addEventListener('click', function() {
    renderAdminDash(); showView('view-admin-dash'); setNavSection('Admin Portal');
  });
  document.getElementById('btn-save-master-contract').addEventListener('click', function() {
    saveMasterContract();
  });

  /* ---- Admin: manage songs ---- */
  document.getElementById('btn-manage-songs').addEventListener('click', function() {
    renderMasterSongList(); showView('view-admin-songs'); setNavSection('Master Song List');
  });
  document.getElementById('admin-songs-back').addEventListener('click', function() {
    renderAdminDash(); showView('view-admin-dash'); setNavSection('Admin Portal');
  });

  /* ---- Admin: add song ---- */
  document.getElementById('btn-add-song').addEventListener('click', function() {
    document.getElementById('add-song-form').reset();
    document.getElementById('add-song-error').classList.add('hidden');
    openModal('modal-add-song');
  });
  document.getElementById('add-song-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const title  = document.getElementById('new-song-title').value.trim();
    const artist = document.getElementById('new-song-artist').value.trim();
    const lead   = document.getElementById('new-song-lead').value.trim();
    const key    = document.getElementById('new-song-key').value.trim();
    const errEl  = document.getElementById('add-song-error');
    if (!title || !artist) { errEl.textContent='Title and artist are required.'; errEl.classList.remove('hidden'); return; }
    if (!addSong(title, artist, lead, key)) { errEl.textContent='That song is already in the list.'; errEl.classList.remove('hidden'); return; }
    closeModal('modal-add-song');
    renderMasterSongList();
    showToast('"' + title + '" added to catalog.');
  });
  document.getElementById('song-search').addEventListener('input', renderMasterSongList);

  /* ---- Admin: edit song ---- */
  document.getElementById('edit-song-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const id     = document.getElementById('edit-song-id').value;
    const title  = document.getElementById('edit-song-title').value.trim();
    const artist = document.getElementById('edit-song-artist').value.trim();
    const lead   = document.getElementById('edit-song-lead').value.trim();
    const key    = document.getElementById('edit-song-key').value.trim();
    const errEl  = document.getElementById('edit-song-error');
    if (!title || !artist) { errEl.textContent = 'Title and artist are required.'; errEl.classList.remove('hidden'); return; }
    const songs  = DB.getMasterSongs();
    const song   = songs.find(s => s.id === id);
    if (!song) return;
    song.title  = title;
    song.artist = artist;
    song.lead   = lead;
    song.key    = key;
    DB.setMasterSongs(songs);
    closeModal('modal-edit-song');
    renderMasterSongList();
    showToast('Song updated.');
  });

  /* ---- Client: back buttons ---- */
  document.querySelectorAll('.client-back').forEach(btn => {
    btn.addEventListener('click', function() {
      const s = getSession();
      if (s) renderClientDash(s.clientId);
      showView('view-client-dash');
      setNavSection('Client Portal');
    });
  });

  /* ---- Client: module cards ---- */
  document.querySelectorAll('.module-card').forEach(card => {
    card.addEventListener('click', function() {
      const target = this.dataset.view;
      const s = getSession();
      if (!s || s.role !== 'client') return;
      if (target === 'view-contract') {
        const cs = contractStatus(s.clientId);
        if (cs.label === 'Pending') {
          showToast('Your contract is being prepared by Good Company. Check back soon.');
          return;
        }
        renderClientContract(s.clientId);
        setNavSection('Performance Agreement');
      } else if (target === 'view-songs') {
        renderSongSelector(s.clientId); setNavSection('Song Selector');
      } else if (target === 'view-checklist') {
        loadChecklist(s.clientId); setNavSection('Day-of Checklist');
      } else if (target === 'view-ceremony') {
        loadCeremony(s.clientId); setNavSection('Ceremony Planner');
      }
      showView(target);
    });
  });

  /* ---- Client: new songs banner ---- */
  document.getElementById('new-songs-go').addEventListener('click', function() {
    const s = getSession();
    if (!s) return;
    renderSongSelector(s.clientId); setNavSection('Song Selector'); showView('view-songs');
  });

  /* ---- TBD checkboxes for start/end time ---- */
  const _updateTbdNotice = () => {
    const startTbd = document.getElementById('cc-start-time-tbd').checked;
    const endTbd   = document.getElementById('cc-end-time-tbd').checked;
    document.getElementById('tbd-time-notice').classList.toggle('hidden', !startTbd && !endTbd);
  };
  [['cc-start-time-tbd', 'cc-start-time'], ['cc-end-time-tbd', 'cc-end-time']].forEach(([cbId, inputId]) => {
    document.getElementById(cbId).addEventListener('change', function() {
      const inp = document.getElementById(inputId);
      if (this.checked) { inp.value = ''; inp.disabled = true; }
      else              { inp.disabled = false; }
      _updateTbdNotice();
    });
  });

  /* ---- Client: contract sign ---- */
  document.getElementById('client-contract-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const s = getSession();
    if (!s) return;

    const contactName   = document.getElementById('cc-contact-name').value.trim();
    const address       = document.getElementById('cc-address').value.trim();
    const email         = document.getElementById('cc-email').value.trim();
    const phone         = document.getElementById('cc-phone').value.trim();
    const startInput    = document.getElementById('cc-start-time').value;
    const endInput      = document.getElementById('cc-end-time').value;
    const startTbd      = document.getElementById('cc-start-time-tbd').checked;
    const endTbd        = document.getElementById('cc-end-time-tbd').checked;
    const start         = startTbd ? 'TBD' : startInput;
    const end           = endTbd   ? 'TBD' : endInput;
    const venue         = document.getElementById('cc-venue').value.trim();
    const dressCode     = document.querySelector('input[name="dress-code"]:checked');
    const paymentMethod = document.querySelector('input[name="payment-method"]:checked');
    const consent       = document.querySelector('input[name="consent"]:checked');
    const sigDate       = document.getElementById('cc-sig-date').value;

    const _c      = DB.getContract(s.clientId);
    const _hidden = _hiddenSections(_c);
    const ref     = key => sectionRef(_c, key);
    if (!start || !end)    { showToast('Please enter the performance start and end times, or check TBD.'); return; }
    if (!venue)            { showToast('Please enter the venue / location.'); return; }
    if (!contactName || !address || !email || !phone) { showToast(`Please fill in all contact fields (${ref('contact')}).`); return; }
    if (!paymentMethod && !_hidden.has('paymentForms')) { showToast(`Please select a payment method (${ref('paymentForms')}).`); return; }
    if (!dressCode && !_hidden.has('attire'))           { showToast(`Please select a dress code (${ref('attire')}).`); return; }
    if (!consent && !_hidden.has('consent'))            { showToast(`Please select a photo/video consent option (${ref('consent')}).`); return; }
    if (isSignatureEmpty()) { showToast(`Please provide your signature (${ref('agreement')}).`); return; }

    const blob = await new Promise(res => _sigCanvas.toBlob(res, 'image/png'));
    let sigUrl = _sigCanvas.toDataURL('image/png'); // fallback
    try { sigUrl = await uploadSignature(s.clientId, 'client', blob); } catch(e) { console.error('Sig upload failed:', e); }

    const contract = DB.getContract(s.clientId);
    contract.client = {
      contactName, startTime: start, endTime: end, venue,
      address, email, phone,
      paymentMethod: paymentMethod && !_hidden.has('paymentForms') ? paymentMethod.value : '',
      dressCode:     dressCode     && !_hidden.has('attire')       ? dressCode.value     : '',
      consent:       consent       && !_hidden.has('consent')      ? consent.value       : '',
      sigDate
    };
    contract.signedAt      = Date.now();
    contract.signatureData = sigUrl;
    DB.setContract(s.clientId, contract);
    showToast('Agreement signed! Awaiting counter-signature from Good Company.');
    renderClientContract(s.clientId);
    renderClientDash(s.clientId);
  });

  /* ---- Client/Admin: print contract with custom PDF filename ---- */
  document.getElementById('btn-print-contract').addEventListener('click', function() {
    const s = getSession();
    const clientId = currentAdminClientId || (s && s.clientId);
    const originalTitle = document.title;
    if (clientId) {
      const client   = DB.getClients().find(c => c.id === clientId);
      const contract = DB.getContract(clientId);
      const name     = (contract.admin && contract.admin.clientName) || (client && client.name) || 'Client';
      const dateStr  = (contract.admin && contract.admin.eventDate) || (client && client.eventDate) || '';
      const datePart = dateStr ? fmtDate(dateStr) : '';
      document.title = datePart
        ? `Good Company Performance Agreement - ${name} - ${datePart}`
        : `Good Company Performance Agreement - ${name}`;
    }
    window.print();
    document.title = originalTitle;
  });

  /* ---- Phone auto-format on all phone fields ---- */
  const PHONE_FIELD_IDS = new Set(['cc-phone','ps-phone','new-client-phone','cl-coordinator-phone']);
  document.addEventListener('input', function(e) {
    if (e.target && (PHONE_FIELD_IDS.has(e.target.id) || e.target.type === 'tel')) {
      e.target.value = formatPhone(e.target.value);
    }
  });

  /* ---- Client: song selector search ---- */
  document.getElementById('song-selector-search').addEventListener('input', function() {
    const s = getSession();
    if (s) renderSongSelector(s.clientId);
  });

  /* ---- Client: add song request ---- */
  document.getElementById('btn-add-request').addEventListener('click', function() {
    const s = getSession();
    if (s) addSongRequest(s.clientId);
  });

  /* ---- Client: save songs → back to dash ---- */
  document.getElementById('btn-save-songs').addEventListener('click', function() {
    const s = getSession();
    if (s) saveSongSelections(s.clientId);
  });

  /* ---- Client: save checklist ---- */
  function handleSaveChecklist() { const s=getSession(); if(s) saveChecklist(s.clientId); }
  document.getElementById('btn-save-checklist').addEventListener('click', handleSaveChecklist);
  document.getElementById('btn-save-checklist-bottom').addEventListener('click', handleSaveChecklist);

  /* ---- Checklist: autosave on every field change (debounced 1.5s) ---- */
  CHECKLIST_FIELDS.forEach(function(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', _triggerChecklistAutosave);
    if (el.tagName !== 'SELECT') el.addEventListener('input', _triggerChecklistAutosave);
  });
  /* Also watch the custom length input (not in CHECKLIST_FIELDS, resolved separately) */
  const clCustomLenEl = document.getElementById('cl-first-dance-length-custom');
  if (clCustomLenEl) clCustomLenEl.addEventListener('input', _triggerChecklistAutosave);
  document.getElementById('btn-add-speech').addEventListener('click', function() {
    if (_checklistClientId) addSpeech(_checklistClientId);
  });
  const btnCancelSpeech = document.getElementById('btn-cancel-speech-edit');
  if (btnCancelSpeech) btnCancelSpeech.addEventListener('click', _clearSpeechForm);
  document.getElementById('sp-relation').addEventListener('change', function() {
    const other = document.getElementById('sp-relation-other');
    if (other) other.classList.toggle('hidden', this.value !== 'Other');
  });

  /* ---- Checklist: conditional field toggles (attached once) ---- */
  function clToggle(selectId, wrapIds) {
    const sel = document.getElementById(selectId);
    if (!sel) return;
    sel.addEventListener('change', function() {
      const show = this.value === 'Yes';
      wrapIds.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle('hidden', !show);
        if (show) el.querySelectorAll('textarea.auto-grow').forEach(autoGrowEl);
      });
    });
  }
  clToggle('cl-announce-party', ['cl-announce-party-time-wrap','cl-announce-party-how-wrap','cl-party-names-wrap','cl-spotify-party-wrap','cl-spotify-party-artist-wrap','cl-spotify-party-link-wrap']);
  clToggle('cl-grand-entrance', ['cl-grand-entrance-time-wrap','cl-couple-announce-wrap','cl-spotify-couple-wrap','cl-spotify-couple-artist-wrap','cl-spotify-couple-link-wrap']);
  // Vendor meals: show/hide when meals confirmed changes
  const clMealsSel = document.getElementById('cl-meals');
  if (clMealsSel) {
    clMealsSel.addEventListener('change', function() {
      if (_checklistClientId) renderVendorMeals(_checklistClientId);
    });
  }
  // Vendor meal option: add on Enter key
  const vmInput = document.getElementById('vm-option-input');
  if (vmInput) {
    vmInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') { e.preventDefault(); if (_checklistClientId) addVendorMealOption(_checklistClientId); }
    });
  }
  // Cocktail separate location: show text field when Yes
  const cocktailSepSel = document.getElementById('cl-cocktail-sep');
  if (cocktailSepSel) {
    cocktailSepSel.addEventListener('change', function() {
      const wrap = document.getElementById('cl-cocktail-sep-location-wrap');
      if (wrap) wrap.classList.toggle('hidden', this.value !== 'Yes');
    });
  }

  /* Special dances */
  const btnAddDance = document.getElementById('btn-add-special-dance');
  if (btnAddDance) btnAddDance.addEventListener('click', function() {
    if (_checklistClientId) addSpecialDance(_checklistClientId);
  });
  const btnCancelDance = document.getElementById('btn-cancel-dance-edit');
  if (btnCancelDance) btnCancelDance.addEventListener('click', _clearDanceForm);
  const sdWithRelSel = document.getElementById('sd-with-relation');
  if (sdWithRelSel) sdWithRelSel.addEventListener('change', function() {
    const other = document.getElementById('sd-with-relation-other');
    if (other) other.classList.toggle('hidden', this.value !== 'Other');
  });
  const sdTitleSel = document.getElementById('sd-title');
  if (sdTitleSel) sdTitleSel.addEventListener('change', function() {
    const other = document.getElementById('sd-title-other');
    if (other) other.classList.toggle('hidden', this.value !== 'Other');
  });
  const sdLengthSel = document.getElementById('sd-length');
  if (sdLengthSel) sdLengthSel.addEventListener('change', function() {
    const inp = document.getElementById('sd-length-custom');
    if (inp) { inp.classList.toggle('hidden', this.value !== 'Custom'); if (this.value !== 'Custom') inp.value = ''; }
  });
  const fdLengthSel = document.getElementById('cl-first-dance-length');
  if (fdLengthSel) fdLengthSel.addEventListener('change', function() {
    const inp = document.getElementById('cl-first-dance-length-custom');
    if (inp) { inp.classList.toggle('hidden', this.value !== 'Custom'); if (this.value !== 'Custom') inp.value = ''; }
  });

  /* ---- Admin: ceremony service mutual exclusivity (regular + presigned forms) ---- */
  function wireCeremonyMutualExclusion(nameAttr) {
    const liveCb   = document.querySelector('input[name="' + nameAttr + '"][value="Live Ceremony Music"]');
    const dutiesCb = document.querySelector('input[name="' + nameAttr + '"][value="Ceremony Duties"]');
    const hybridCb = document.querySelector('input[name="' + nameAttr + '"][value="Hybrid Ceremony"]');
    if (liveCb)   liveCb.addEventListener('change',   function() { if (this.checked) { if (dutiesCb) dutiesCb.checked = false; if (hybridCb) hybridCb.checked = false; } });
    if (dutiesCb) dutiesCb.addEventListener('change', function() { if (this.checked) { if (liveCb)   liveCb.checked   = false; if (hybridCb) hybridCb.checked = false; } });
    if (hybridCb) hybridCb.addEventListener('change', function() { if (this.checked) { if (liveCb)   liveCb.checked   = false; if (dutiesCb) dutiesCb.checked   = false; } });
  }
  wireCeremonyMutualExclusion('scope-service');
  [['ac-event-date', 'scope-service'], ['ps-event-date', 'ps-scope-service']].forEach(([dateId, name]) => {
    const d = document.getElementById(dateId);
    if (d) d.addEventListener('change', () => syncBandSizeLabels(name, d.value));
  });
  wireCeremonyMutualExclusion('ps-scope-service');

  /* ---- Hybrid Ceremony: Live/DJ moment toggles ---- */
  (function _wireHybridToggles() {
    CEREMONY_MOMENTS.forEach(function(key) {
      ['Live','DJ'].forEach(function(mode) {
        var radio = document.querySelector('input[name="cer-hybrid-' + key + '-mode"][value="' + mode + '"]');
        if (!radio) return;
        radio.addEventListener('change', function() {
          if (!this.checked) return;
          var lw = document.getElementById('cer-hybrid-' + key + '-live-wrap');
          var dw = document.getElementById('cer-hybrid-' + key + '-dj-wrap');
          if (lw) lw.classList.toggle('hidden', mode !== 'Live');
          if (dw) dw.classList.toggle('hidden', mode !== 'DJ');
        });
      });
    });
  })();

  /* ---- Client: save ceremony ---- */
  function handleSaveCeremony() { const s=getSession(); if(s) saveCeremony(s.clientId); }
  document.getElementById('btn-save-ceremony').addEventListener('click', handleSaveCeremony);
  document.getElementById('btn-save-ceremony-bottom').addEventListener('click', handleSaveCeremony);

  /* ---- Modals: close ---- */
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', function() { const id=this.dataset.modal; if(id) closeModal(id); });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) { if(e.target===this) closeModal(this.id); });
  });

  /* ---- Admin: download contract PDF ---- */
  document.getElementById('btn-admin-dl-contract').addEventListener('click', function() {
    if (!currentAdminClientId) return;
    const contract = DB.getContract(currentAdminClientId);
    if (contract.preSignedOutsidePortal && contract.preSignedPdfData) {
      const a = document.createElement('a');
      a.href = contract.preSignedPdfData;
      a.download = contract.preSignedPdfName || 'performance-agreement.pdf';
      a.click();
      return;
    }
    // Render portal contract in readonly view — admin can download from within that view
    renderClientContract(currentAdminClientId);
    const clientBack  = document.getElementById('contract-client-back');
    const adminBack   = document.getElementById('contract-admin-back');
    if (clientBack) clientBack.classList.add('hidden');
    if (adminBack)  adminBack.classList.remove('hidden');
    showView('view-contract');
    setNavSection('Performance Agreement');
  });

  /* ---- Admin: back from contract view ---- */
  document.getElementById('contract-admin-back').addEventListener('click', function() {
    const clientBack = document.getElementById('contract-client-back');
    const adminBack  = document.getElementById('contract-admin-back');
    if (clientBack) clientBack.classList.remove('hidden');
    if (adminBack)  adminBack.classList.add('hidden');
    if (currentAdminClientId) openClientDetail(currentAdminClientId);
    else { renderAdminDash(); showView('view-admin-dash'); }
    setNavSection('Admin Portal');
  });

  /* ---- Admin: contract language editor toggle ---- */
  document.getElementById('toggle-lang-editor').addEventListener('click', function() {
    const wrap = document.getElementById('lang-editor-wrap');
    const isHidden = wrap.classList.toggle('hidden');
    this.textContent = isHidden ? 'Edit Sections' : 'Hide Editor';
  });

  /* ---- Admin: save language overrides ---- */
  document.getElementById('btn-save-lang').addEventListener('click', function() {
    if (currentAdminClientId) saveLangOverrides(currentAdminClientId);
  });

  /* ---- Admin: save presigned contract fields ---- */
  document.getElementById('btn-save-presigned-fields').addEventListener('click', function() {
    if (currentAdminClientId) savePresignedFields(currentAdminClientId);
  });

  /* ---- Admin: counter-sign ---- */
  document.getElementById('btn-admin-countersign').addEventListener('click', function() {
    if (currentAdminClientId) adminCounterSign(currentAdminClientId);
  });

  /* ---- Confirm modal ---- */
  document.getElementById('confirm-ok').addEventListener('click', function() {
    closeModal('modal-confirm');
    if (_deleteSongId)   { deleteSong(_deleteSongId);     _deleteSongId   = null; }
    else if (_deleteClientId) { deleteClient(_deleteClientId); _deleteClientId = null; }
  });

  /* ---- Firestore write error handler: surfaces silent failures to the user ---- */
  window._onFirestoreError = function() {
    showToast('Save failed — check your connection. Try saving again.', 5000);
  };
});
