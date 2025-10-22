/**
 * Detailed information for each cheese fact
 * Contains comprehensive research-backed content for detail pages
 */

export interface FactSection {
  id: number
  title: string
  paragraphs: string[]
  points?: string[]
}

export interface KeyFact {
  value: string
  label: string
}

export interface FactDetailData {
  id: number
  icon: string
  iconLabel: string
  title: string
  description: string
  category: 'history' | 'science' | 'culture' | 'production'
  categoryLabel: string
  sections: FactSection[]
  keyFacts?: KeyFact[]
  citations?: string[]
}

export const factDetailsData: FactDetailData[] = [
  {
    id: 1,
    icon: '🏛️',
    iconLabel: 'Historic building',
    title: 'Ancient Tradition',
    description:
      'The oldest traces of cheesemaking were found in Croatia and are about 7,200 years old. The oldest cheese ever discovered is 3,200 years old!',
    category: 'history',
    categoryLabel: 'History',
    sections: [
      {
        id: 1,
        title: 'Archaeological Discovery',
        paragraphs: [
          'An international team of researchers analyzed fatty residues in pottery from the Dalmatian coast of Croatia and found evidence of fermented dairy products – soft cheeses and yogurts – that are approximately 7,200 years old.',
          'The researchers examined pottery from two sites in Croatia in Dalmatia – Pokrovnik and Danilo Bitinj. They tested the pottery residues for carbon isotopes, which can indicate the type of fat and distinguish between meat, fish, milk, and fermented dairy products.'
        ]
      },
      {
        id: 2,
        title: 'Significance of the Discovery',
        paragraphs: [
          'This discovery pushes cheese-making back 4,000 years. The Croatian cheese possibly marks the earliest evidence of cheese-making in the Mediterranean.',
          'Analysis of carbon isotopes on the inner surface of unwashed rhyta pottery shards showed that many were used not only for dairy products, but also for fermented dairy products such as cheese and yogurt.'
        ]
      },
      {
        id: 3,
        title: 'Early Cheese-Making Techniques',
        paragraphs: [
          'Fragments of pottery were also found with hole patterns, indicating a potential function as a sieve for the cheese-making process. Three of the four analyzed "sieves" showed evidence that they were used for this purpose.'
        ]
      }
    ],
    keyFacts: [
      { value: '7,200', label: 'Years Old' },
      { value: '2', label: 'Sites Found' },
      { value: '4,000', label: 'Years Back-dated' }
    ],
    citations: [
      'McClure, Sarah B., et al. "Fatty Acid Specific δ13C Values Reveal Earliest Mediterranean Cheese Production 7,200 Years Ago." PLOS ONE, vol. 13, no. 9, 2018, e0202807.',
      '"Evidence of 7,200-Year-Old Cheese-Making Found on the Dalmatian Coast." ScienceDaily, 5 Sept. 2018, www.sciencedaily.com/releases/2018/09/180905142048.htm.',
      '"7200-Year-Old Traces of Cheese Have Been Discovered in Croatia." ScienceAlert, 6 Sept. 2018, www.sciencealert.com/cheese-discovery-rhyta-pottery-croatia-7-200-years-old.',
      '"Evidence of 7,200-Year-Old Cheese Making Found on the Dalmatian Coast." Phys.org, 5 Sept. 2018, phys.org/news/2018-09-earliest-mediterranean-cheese-production-revealed.html.'
    ]
  },
  {
    id: 2,
    icon: '🌍',
    iconLabel: 'Globe',
    title: 'Over 2,000 Varieties',
    description:
      'There are over 2,000 different types of cheese worldwide. Mozzarella is the most popular cheese globally, particularly due to pizza consumption.',
    category: 'culture',
    categoryLabel: 'Culture',
    sections: [
      {
        id: 1,
        title: 'Diversity of Cheese Types',
        paragraphs: [
          'There are more than 1,800 types of cheese worldwide, with some sources citing even higher numbers. Hundreds of cheese varieties from different countries are produced, with more than 750 cheese types being made in the United Kingdom alone.'
        ]
      },
      {
        id: 2,
        title: 'The Most Popular Cheese Types',
        paragraphs: [
          "Mozzarella has become the most popular cheese worldwide thanks to the incredible popularity of pizza. Mozzarella surpassed cheddar as America's most popular cheese and continues to dominate global consumption.",
          "Gouda is one of the most popular and produced cheeses worldwide, with the Netherlands producing over 600 million kilos annually. In the Netherlands, over half of all cheese production is devoted to Gouda, making it the country's most popular cheese."
        ]
      },
      {
        id: 3,
        title: 'Top 6 Cheese Types',
        paragraphs: [],
        points: [
          'Cheddar – A classic English cheese',
          'Mozzarella – The pizza favorite',
          'Brie – A creamy French soft cheese',
          'Parmesan – The Italian king',
          'Feta – Greek brined cheese',
          'Gouda – Dutch tradition'
        ]
      }
    ],
    keyFacts: [
      { value: '1,800+', label: 'Cheese Types' },
      { value: '750+', label: 'UK Varieties' },
      { value: '600M kg', label: 'Gouda/Year (NL)' }
    ],
    citations: [
      '"How Many Cheeses in the World?" Great British Trading Limited, greatbritishtrading.co.uk/blogs/news/how-many-cheeses-in-the-world.',
      'Kindstedt, Paul S. Cheese and Culture: A History of Cheese and Its Place in Western Civilization. Chelsea Green Publishing, 2012.',
      '"Mozzarella Still America\'s Most Popular Cheese." U.S. Department of Agriculture Economic Research Service, 1 Sept. 2016, www.ers.usda.gov/data-products/chart-gallery/chart-detail?chartId=77138.',
      '"Britain Now Produces 350 More Varieties of Cheese Than France." Newsweek, 5 Sept. 2016, www.newsweek.com/britain-produces-more-cheese-france-484465.'
    ]
  },
  {
    id: 3,
    icon: '⚡',
    iconLabel: 'Lightning bolt',
    title: 'Cheese as Power Source',
    description:
      'In Albertville, France, electricity is generated from Beaufort cheese! Bacteria are added to whey to produce biogas, which generates 2,800 MWh/year.',
    category: 'science',
    categoryLabel: 'Science',
    sections: [
      {
        id: 1,
        title: 'The Power Plant',
        paragraphs: [
          'The town of Albertville in southeastern France has begun using cheese to generate electricity. A power plant was built in the Savoie region that uses the byproduct of local Beaufort cheese as the basis for its biogas power generation system.',
          'The power plant, which opened in October 2015, takes the whey left over from cheese production and ferments it to produce methane gas, which powers an engine that heats water and generates 2.8 million kilowatt-hours (kWh) of electricity annually – enough to supply a community of 1,500 residents.'
        ]
      },
      {
        id: 2,
        title: 'The Production Process',
        paragraphs: [
          'Nearly 100,000 liters of whey from nine different dairy cooperatives are processed daily at the facility.',
          'The French company Valbio developed the power plant, which generates electricity from skimmed whey, a byproduct obtained from Beaufort cheese.'
        ]
      },
      {
        id: 3,
        title: 'Environmental Benefits',
        paragraphs: [
          'Biogas is a climate-neutral technology, meaning it does not release carbon dioxide into the atmosphere. It is also a storable and transportable form of energy that reduces the need for polluting fossil fuels.',
          'The power plant has almost completely eliminated waste generated in the production of Beaufort cheese, as leftover cream at the facilities is reused as protein powder and butter, with the only waste remaining from the process being clean water.'
        ]
      }
    ],
    keyFacts: [
      { value: '2,800', label: 'MWh per Year' },
      { value: '1,500', label: 'Households Supplied' },
      { value: '100,000', label: 'Liters Whey Daily' }
    ],
    citations: [
      '"Cheese By-Product Fuelled Power Plant Serves 1,500 French Residents." Power Technology, 24 Dec. 2015, www.power-technology.com/news/newscheese-by-product-fuelled-power-plant-serves-1500-french-residents-4759145/.',
      '"Which Cheese Produces More Electricity: Brie or Beaufort?" The Christian Science Monitor, 21 Dec. 2015, www.csmonitor.com/Environment/2015/1221/Which-cheese-produces-more-electricity-Brie-or-Beaufort.',
      '"French Power Station Turning Cheese into Electricity for 1,500 Inhabitants in Albertville." Recycling Council of Alberta, recycle.ab.ca/newsletterarticle/french-power-station-turning-cheese-into-electricity-for-1500-inhabitants-in-albertville/.',
      '"Green Cheese Power." Atlas of the Future, atlasofthefuture.org/project/valgo/.'
    ]
  },
  {
    id: 4,
    icon: '🦷',
    iconLabel: 'Tooth',
    title: 'Good for Teeth',
    description:
      'Cheese varieties like cheddar and other aged cheeses help prevent cavities by promoting saliva flow and raising pH levels in the mouth.',
    category: 'science',
    categoryLabel: 'Science',
    sections: [
      {
        id: 1,
        title: 'Cavity Prevention Mechanisms',
        paragraphs: [
          'Chewing cheese stimulates saliva flow, which is one of the main ways it protects teeth. The alkaline nature of saliva buffers the acids formed in plaque, and increased saliva production also helps wash away more sugar.'
        ]
      },
      {
        id: 2,
        title: 'Calcium and Phosphorus',
        paragraphs: [
          'The calcium and phosphates in milk, cheese, and other dairy products help return minerals that your teeth may have lost through other foods.',
          'The high calcium and phosphorus content appears to be another factor in the cariostatic mechanism of cheese.'
        ]
      },
      {
        id: 3,
        title: 'Protein Benefits and pH Balance',
        paragraphs: [
          'Both casein and whey protein appear to be involved in reducing enamel demineralization.',
          'Research shows that cheese can raise pH levels in your mouth. pH levels increased every 10 minutes in those who ate cheddar cheese, which is beneficial since a pH below 5.5 puts a person at risk for tooth erosion.'
        ]
      }
    ],
    keyFacts: [
      { value: '5.5', label: 'Safe pH Level' },
      { value: '15g', label: 'Effective Amount' },
      { value: '10 Min', label: 'pH Rise Interval' }
    ],
    citations: [
      'Kashket, Shelby, and Dominick P. DePaola. "Cheese Consumption and the Development and Progression of Dental Caries." Nutrition Reviews, vol. 60, no. 4, 2002, pp. 97-103.',
      'Gedalia, I., et al. "Tooth Enamel Softening with a Cola Type Drink and Rehardening with Hard Cheese or Stimulated Saliva In Situ." Journal of Oral Rehabilitation, vol. 18, no. 6, 1991, pp. 501-506.',
      '"Cheese May Prevent Cavities." Dentistry IQ, www.dentistryiq.com/dental-hygiene/clinical-hygiene/article/16354116/cheese-may-prevent-cavities.',
      '"Eating Cheese Can Help Your Teeth." Delta Dental, www1.deltadentalins.com/wellness/nutrition/articles/cheese.html.'
    ]
  },
  {
    id: 5,
    icon: '🏭',
    iconLabel: 'Factory',
    title: 'First Cheese Factory',
    description:
      'The first cheese factory was founded in Switzerland in 1815. However, successful mass production began in 1851 in the United States.',
    category: 'history',
    categoryLabel: 'History',
    sections: [
      {
        id: 1,
        title: 'Swiss Pioneering',
        paragraphs: [
          'The first factory for industrial cheese production was opened on February 3, 1815 in Switzerland. This marked a significant turning point in the history of cheese-making, as production transitioned from artisanal operations to industrial facilities.'
        ]
      },
      {
        id: 2,
        title: 'American Innovation',
        paragraphs: [
          'Large-scale production, however, found its true success in the United States. Credit goes to Jesse Williams, a dairy farmer from Rome, New York, who in 1851 began producing cheese on an assembly line using milk from neighboring farms.',
          'Williams is often called the "Father of Cheese" for his pioneering work in mass production. Within decades, hundreds of dairy cooperatives existed.'
        ]
      },
      {
        id: 3,
        title: 'Industrial Revolution',
        paragraphs: [
          "The success of Williams' assembly line approach revolutionized the cheese industry and helped establish the United States as a major cheese producer.",
          'Mass-produced rennet began in the 1860s, which further advanced the standardization and scale of cheese production.'
        ]
      }
    ],
    keyFacts: [
      { value: '1815', label: 'First Factory' },
      { value: '1851', label: 'Mass Production' },
      { value: '1860s', label: 'Mass Rennet' }
    ],
    citations: [
      '"This Day in History (3-Feb-1815) – World\'s 1st Commercial Cheese Factory Established, in Switzerland." Days to Remember, mukundsathe.com/2016/02/03/this-day-in-history-3-feb-1815-worlds-1st-commercial-cheese-factory-established-in-switzerland/.',
      '"Jesse Williams\' Cheese Factory Revolutionized Modern Cheesemaking." New York Almanack, www.newyorkalmanack.com/2019/05/jesse-williams-revolutionary-ny-cheese-factory/.',
      'Kindstedt, Paul S. Cheese and Culture: A History of Cheese and Its Place in Western Civilization. Chelsea Green Publishing, 2012.',
      'Donnelly, Catherine, editor. The Oxford Companion to Cheese. Oxford University Press, 2016.'
    ]
  },
  {
    id: 6,
    icon: '🏦',
    iconLabel: 'Bank',
    title: 'Cheese as Collateral',
    description:
      'The Italian Credem Bank accepts Parmesan cheese as collateral for favorable loans. About 430,000 wheels of Parmesan worth over 200 million dollars are stored in the bank vault!',
    category: 'culture',
    categoryLabel: 'Culture',
    sections: [
      {
        id: 1,
        title: 'The Cheese Collateral System',
        paragraphs: [
          'Credito Emiliano, a bank in the Italian region of Emilia-Romagna, offers loans in exchange for uniquely Italian collateral: golden wheels of Parmigiano-Reggiano cheese.',
          'Since 1953, the regional bank Credito Emiliano has accepted curious collateral for small business loans: huge wheels of Parmigiano-Reggiano cheese.'
        ]
      },
      {
        id: 2,
        title: 'Storage and Value',
        paragraphs: [
          'In a high-security complex surrounded by barbed wire, the bank locally known as Credem stores about 430,000 wheels of Parmigiano-Reggiano produced by farmers in the area.',
          'A Credem subsidiary, Magazziini Generali delle Tagliate, keeps the savory collateral in two bank-owned warehouses that offer storage capacity for 440,000 80-pound cheese wheels.',
          'The total value is considerable: these assets are reportedly worth around 190 million euros, with other sources citing values between 120 and 200 million euros, depending on the time period.'
        ]
      },
      {
        id: 3,
        title: 'How It Works',
        paragraphs: [
          'The bank takes the cheese from local Parmesan producers in exchange for a favorable loan. It charges between 3% and 5% interest, depending on the quality of the cheese, and a fee for properly aging the cheese in its climate-controlled, humidified vault.',
          'Credem accepts young cheese as collateral and values it at the current market price of aged cheese. The typical loan-to-value ratio is 70 to 80 percent, which cushions the bank against market fluctuations and product degradation.'
        ]
      }
    ],
    keyFacts: [
      { value: '430,000', label: 'Cheese Wheels' },
      { value: '€190M', label: 'Total Value' },
      { value: '1953', label: 'Since This Year' }
    ],
    citations: [
      '"A Bank That Takes Parmesan as Collateral: The Cheese Stands a Loan." Harvard Business School Working Knowledge, www.library.hbs.edu/working-knowledge/a-bank-that-takes-parmesan-as-collateral-the-cheese-stands-a-loan.',
      '"The Gold in This Italian Bank Is Actually 430,000 Wheels of Parmesan." VinePair, 2 Aug. 2019, vinepair.com/articles/cheese-bank-italy/.',
      '"Cash for Cheese: The Bank That Accepts Parmigiano Reggiano as Loan Collateral." Dairy Reporter, 14 July 2015, www.dairyreporter.com/Article/2015/07/14/Cash-for-Cheese-The-bank-that-accepts-Parmigiano-Reggiano-as-loan-collateral/.',
      '"The Italian Bank Where You Can Use Parmigiano-Reggiano Cheese as Loan Collateral." Tasting Table, www.tastingtable.com/1155099/the-italian-bank-where-you-can-use-parmigiano-reggiano-cheese-as-loan-collateral/.'
    ]
  },
  {
    id: 7,
    icon: '🕐',
    iconLabel: 'Clock',
    title: 'Long Aging',
    description:
      'Parmigiano-Reggiano can be aged for up to 36 months, developing a rich, complex flavor.',
    category: 'production',
    categoryLabel: 'Production',
    sections: [
      {
        id: 1,
        title: 'The Aging Process',
        paragraphs: [
          'During aging, the most critical phase of Parmigiano-Reggiano production, the cheese develops its typical organoleptic properties and its special granular texture.',
          'After processing, whole cheeses are stored on wooden tables in aging rooms in a controlled environment at 18 degrees Celsius and about 82% humidity. This helps dry the exterior and form a natural edible rind, while the interior develops its characteristic granular structure.'
        ]
      },
      {
        id: 2,
        title: 'Flavor Development at 36 Months',
        paragraphs: [
          'Parmigiano-Reggiano with 30-36 months of aging is particularly crumbly and granular, with a pronounced flavor featuring notes of spices, nuts, and meat broth.',
          'At 36 months and beyond, the crumbliness is further accentuated, accompanied by spicier aromas, where fresh fruit flavors give way to more intense dried fruit nuances.',
          'After a full 36 months of aging, the cheese has the most striking color and granular texture, with a complex blend of flavors from sweet hay to chestnut, plus the most intense umami effect with notes of rich beef broth and dried mushrooms.'
        ]
      },
      {
        id: 3,
        title: 'Enzymatic Changes',
        paragraphs: [
          'Thanks to the action of enzymes released by lactic acid bacteria, proteins are broken down during aging into smaller pieces, free peptides, and amino acids. The cheese has flavors of nuts and spices like nutmeg.'
        ]
      }
    ],
    keyFacts: [
      { value: '36', label: 'Months Aging' },
      { value: '18°C', label: 'Storage Temperature' },
      { value: '82%', label: 'Humidity' }
    ],
    citations: [
      '"The Ageing of Parmigiano Reggiano: The Value of Time." DalterFood Group, www.dalterfood.com/en/the-ageing-of-parmigiano-reggiano-the-value-of-time/.',
      '"Why Does Parmesan Cheese Age For So Long? Here\'s The Science." Delivisor, delivisor.com/blog/why-does-parmesan-cheese-age-for-so-long-heres-the-science/.',
      '"When You\'re Choosing Parmigiano Reggiano, Is Older Always Better?" Giadzy, giadzy.com/blogs/tips/when-you-re-choosing-parmigiano-reggiano-is-older-always-better.',
      '"Sensory Analysis: Evolution of the Sensory Characteristics of Parmigiano Reggiano." Parmigiano Reggiano Consortium, www.parmigianoreggiano.com/product-guide-sensory-analysis.'
    ]
  },
  {
    id: 8,
    icon: '🇬🇷',
    iconLabel: 'Greek flag',
    title: 'Biggest Cheese Lovers',
    description:
      'People in Greece are the biggest cheese consumers worldwide. On average, each person consumes about 27.3 kg per year, of which about ¾ is feta cheese.',
    category: 'culture',
    categoryLabel: 'Culture',
    sections: [
      {
        id: 1,
        title: 'World Record in Cheese Consumption',
        paragraphs: [
          'Greece holds the record for cheese consumption at 24.2 kg per capita per year, making it the country with the highest cheese consumption. Some sources cite slightly different numbers, with Greeks consuming an average of 68 pounds per person annually according to Eurostat.',
          'Total cheese consumption is 25 kilos per capita, which is the highest in the world. Greece is indeed the global leader in per capita cheese consumption, surpassing other cheese-loving nations like France and Iceland in most rankings.'
        ]
      },
      {
        id: 2,
        title: 'Feta Dominance',
        paragraphs: [
          'In terms of feta, the average annual consumption in Greece is more than 12 kilos out of a total cheese consumption of 25 kilos.',
          'Of all the cheese Greeks consume, 60% is soft cheese, and 40% of all consumed cheese is feta. This shows the exceptional importance of feta in Greek diet and culture.'
        ]
      },
      {
        id: 3,
        title: 'Cultural Significance',
        paragraphs: [
          'Feta is not just a food in Greece, but an integral part of national identity. It is served at almost every meal, from salads to main courses, and is a symbol of Greek culinary tradition.'
        ]
      }
    ],
    keyFacts: [
      { value: '24-25kg', label: 'Per Capita/Year' },
      { value: '12kg', label: 'Of Which Feta' },
      { value: '40%', label: 'Feta Share' }
    ],
    citations: [
      '"Annual Cheese Consumption - Per Capita - in EU and Worldwide." Cretan Cheese, cretancheese.com/annual-cheese-consumption-eu-vs-worldwide/.',
      '"Greece Is a Cheese Country." TheDelphi Guide, thedelphiguide.com/greece-cheese-country/.',
      '"Nutritional Characteristics of Prepacked Feta PDO Cheese Products in Greece: Assessment of Dietary Intakes and Nutritional Profiles." PMC, vol. 10, no. 4, 2020, pmc.ncbi.nlm.nih.gov/articles/PMC7143250/.',
      '"Feta the \'King\' of Greek Cheeses." TheDelphi Guide, thedelphiguide.com/feta-the-king-of-greek-cheeses/.'
    ]
  },
  {
    id: 9,
    icon: '🦌',
    iconLabel: 'Moose',
    title: 'Luxury Cheese',
    description:
      'Moose cheese from Sweden is sold for up to 500 dollars per pound, making it one of the most expensive cheeses in the world!',
    category: 'production',
    categoryLabel: 'Production',
    sections: [
      {
        id: 1,
        title: 'The Only Moose Cheese Farm in the World',
        paragraphs: [
          'Moose milk cheese can cost between 300 to 500 dollars per pound, making it one of the most expensive cheeses in the world. It is produced and available only at the Elk House in the Bjurholm region of Sweden.',
          'Älgens Hus (The Moose House) in Bjurholm, Sweden, produces four varieties of the expensive product, all thanks to three moose sisters: Gullan, Haelga, and Juno.'
        ]
      },
      {
        id: 2,
        title: 'Production Challenges',
        paragraphs: [
          'The moose cows only give milk from May to the end of September. Obtaining five liters of milk from each moose every day requires a gentle hand and a calm demeanor, which contributes to the prestige and price of the product.',
          'About 300 kilograms of this fascinating cheese are produced annually. The limited production time and small quantity contribute to the rarity and high price.'
        ]
      },
      {
        id: 3,
        title: 'Varieties of Moose Cheese',
        paragraphs: [
          'The Johanssons, who own Älgens Hus, produce four types of cheese from the protein-rich milk: a soft white mold variety similar to Camembert, a creamy blue cheese, a dried blue cheese, and feta.',
          "The latter, preserved in neutral vegetable oil, is the Elk House's bestseller."
        ]
      }
    ],
    keyFacts: [
      { value: '$300-500', label: 'Per Pound' },
      { value: '300kg', label: 'Annual Production' },
      { value: '3', label: 'Moose Cows' }
    ],
    citations: [
      '"Moose Cheese, Rare, Creamy & Produced By Only Three Moose Cows On A Swedish Farm." Perishable News, perishablenews.com/deli/moose-cheese-rare-creamy-produced-by-only-three-moose-cows-on-a-swedish-farm/.',
      '"The Only Place On Earth That Produces Genuine Moose Cheese." Tasting Table, www.tastingtable.com/1006487/the-only-place-on-earth-that-produces-genuine-moose-cheese/.',
      '"Why Is Moose Cheese 300 Dollars a Pound and Why Don\'t We Have It in Maine?" WJBQ, wjbq.com/why-is-moose-cheese-300-dollars-a-pound-and-why-dont-we-have-it-in-maine/.',
      '"Moose Cheese." Wikipedia, en.wikipedia.org/wiki/Moose_cheese.'
    ]
  },
  {
    id: 10,
    icon: '🚨',
    iconLabel: 'Police siren',
    title: 'Most Stolen Food',
    description:
      "About 4% of the world's cheese supply is stolen every year, making cheese the most stolen food in the world!",
    category: 'culture',
    categoryLabel: 'Culture',
    sections: [
      {
        id: 1,
        title: 'Alarming Scale of Theft',
        paragraphs: [
          "An astonishing 4 percent of the world's cheese ends up being stolen, making it the most stolen food in the world. A report by the British Center for Retail Research found that cheese is the most stolen food in the world.",
          'Time proclaimed it the "most stolen food on Earth," with nearly four percent of global cheese stocks being stolen each year.'
        ]
      },
      {
        id: 2,
        title: 'Connection to Organized Crime',
        paragraphs: [
          'Cheese theft is connected to organized crime in 20% of cases. Most cheese is stolen in large quantities for resale to other markets and restaurants.',
          'Thieves steal an average of three million dollars worth of Parmesan per year, with the biggest heist coming in 2015 when an 11-member gang in Emiliana-Romagna got away with a haul worth nearly 900,000 dollars, consisting of over 2,000 wheels.'
        ]
      },
      {
        id: 3,
        title: 'Notable Heists',
        paragraphs: [
          'In 2017, Italian police undertook "Operation Wine and Cheese" and managed to catch 10 masterminds behind the theft of 168 wheels (or 110,000 dollars) of Parmesan.',
          'Criminologists use the acronym CRAVED to describe stolen items that are concealable, removable, available, valuable, enjoyable, and disposable, and count cheese among these items.'
        ]
      }
    ],
    keyFacts: [
      { value: '4%', label: 'Stolen Annually' },
      { value: '20%', label: 'Organized Crime' },
      { value: '$3M', label: 'Parmesan per Year' }
    ],
    citations: [
      '"The Tastiest Crime: Why Cheese Is The Most Stolen Food In The World." Chowhound, www.chowhound.com/1828696/cheese-most-stolen-food-in-world/.',
      '"The Real Reason Cheese Is The Most Stolen Food In The World." Mashed, www.mashed.com/219606/the-real-reason-cheese-is-the-most-stolen-food-in-the-world/.',
      '"Why Cheese Is Stolen More Often Than Any Other Food." Food Republic, www.foodrepublic.com/1478370/cheese-most-stolen-food-world/.',
      '"This Is The Most Stolen Food In The World." Tasting Table, www.tastingtable.com/796810/this-is-the-most-stolen-food-in-the-world/.'
    ]
  },
  {
    id: 11,
    icon: '⚖️',
    iconLabel: 'Scale',
    title: 'Record Cheese',
    description:
      'The largest cheese ever made was a cheddar weighing 57,518 pounds (approx. 26,090 kg), produced by Agropur in Canada in 1995.',
    category: 'history',
    categoryLabel: 'History',
    sections: [
      {
        id: 1,
        title: 'The Champion Cheddar',
        paragraphs: [
          'The current Guinness World Record holder is a 57,518-pound cheddar produced on September 7, 1995 by Agropur for Loblaws Supermarkets Ltd in Granby, Quebec, Canada. This monumental cheese represented a remarkable milestone in cheese-making history.',
          'The weight of 57,518 pounds is equivalent to approximately 26,090 kilograms (26.09 tonnes), which is about the weight of three adult elephants! After it was made, the cheese was taken on tour in a specially designed, refrigerated lorry.'
        ]
      },
      {
        id: 2,
        title: "Wisconsin's Belle",
        paragraphs: [
          "There is also detailed information about a Wisconsin cheddar from 1988. This record holder was a monster cheddar produced on March 13-14, 1988 by Simon's Specialty Cheese from Little Chute, Wisconsin, USA.",
          'This cheese, nicknamed "Belle of Wisconsin," was a mammoth 20-ton block of cheddar cheese weighing 40,060 pounds. The cheese was taken on tour in a refrigerated "Cheesemobile" and toured 350 cities in 36 states.'
        ]
      },
      {
        id: 3,
        title: 'Manufacturing Process',
        paragraphs: [
          'Making such a huge cheese requires special equipment, precise temperature control, and months of planning. The process requires hundreds of gallons of milk and a team of experienced cheese-makers.',
          'These record cheeses serve not only as marketing tools, but also demonstrate the technical capabilities and heritage of American cheese-making.'
        ]
      }
    ],
    keyFacts: [
      { value: '57,518', label: 'Pounds (1995)' },
      { value: '40,060', label: 'Pounds (1988)' },
      { value: '26.09', label: 'Tonnes' }
    ],
    citations: [
      '"Largest Cheese (Cow\'s Milk)." Guinness World Records, www.guinnessworldrecords.com/world-records/68435-largest-cheese-cows-milk.',
      '"The Worlds Top 10 Biggest Cheeses Ever Made." The Very Best Top 10, theverybesttop10.com/biggest-cheeses-ever-made/.',
      '"The Biggest Cheeses in the World!" Curd Is The Word, www.curdistheword.com/post/the-biggest-cheeses-in-the-world.',
      '"Cheddar Cheese - Record Cheddars." LiquiSearch, www.liquisearch.com/cheddar_cheese/record_cheddars.'
    ]
  },
  {
    id: 12,
    icon: '🔬',
    iconLabel: 'Microscope',
    title: 'Four Main Steps',
    description:
      'Cheese-making involves four main steps: curdling, draining, pressing, and aging. Each step influences the final texture and flavor.',
    category: 'production',
    categoryLabel: 'Production',
    sections: [
      {
        id: 1,
        title: '1. Curdling (Coagulation)',
        paragraphs: [
          'The first step is to curdle the milk by adding an acid (such as lemon juice or vinegar) or rennet to the milk, causing it to separate into curds (solid) and whey (liquid).',
          'This process is called curdling or coagulation, in which the milk protein casein clumps together and precipitates out of solution. The type of coagulant used and the temperature influence the properties of the resulting curd.'
        ]
      },
      {
        id: 2,
        title: '2. Draining',
        paragraphs: [
          'After curdling and cutting the curd, the whey is drained off, leaving only a mat of cheese curd.',
          'Once the curd has been cut, it is removed from the remaining whey, and for some cheeses, it is sufficient to simply drain the whey. The speed and completeness of draining affects the moisture content of the finished cheese.'
        ]
      },
      {
        id: 3,
        title: '3. Pressing',
        paragraphs: [
          'Pressing the curd into molds helps shape the cheese and expel remaining whey. The more weight applied during pressing, the firmer the finished cheese.',
          'Different cheese varieties require different pressing times and weights. Soft cheeses are not pressed at all, while hard cheeses like cheddar are pressed for several hours under heavy weight.'
        ]
      },
      {
        id: 4,
        title: '4. Aging (Ripening)',
        paragraphs: [
          'Aging (or ripening) develops the flavor and texture of the cheese over time. Most cheeses are aged for varying periods to bring about the chemical changes necessary to transform fresh curd into a distinctive aged cheese.',
          'During aging, enzymes break down proteins and fats, creating the complex flavors and textures we associate with cheese. The aging period can range from a few weeks to several years.'
        ]
      }
    ],
    keyFacts: [
      { value: '4', label: 'Main Steps' },
      { value: '100%', label: 'Affects Flavor' },
      { value: 'Weeks-Years', label: 'Aging Period' }
    ],
    citations: [
      'Fox, Patrick F., et al. Fundamentals of Cheese Science. 2nd ed., Springer, 2017.',
      'Law, Barry A., and A. Y. Tamime. Technology of Cheesemaking. 2nd ed., Wiley-Blackwell, 2010.',
      'McSweeney, Paul L. H., and Patrick F. Fox. Cheese: Chemistry, Physics and Microbiology. 3rd ed., Academic Press, 2004.',
      'Donnelly, Catherine, editor. The Oxford Companion to Cheese. Oxford University Press, 2016.'
    ]
  }
]
