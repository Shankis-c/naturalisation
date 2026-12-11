/* =====================================================================
   LECONS.JS — Contenu d'apprentissage tiré du Livret du citoyen (édition mai 2026)
   Textes reformulés. p = numéro de page imprimé dans le livret.

   Pour chaque chapitre (clé = section du livret) :
     t      : titre du chapitre
     th     : thème de l'examen civique (1 à 5)
     cards  : fiches de leçon [titre, texte, page]
     pairs  : paires à relier [gauche, droite]
     chrono : événements dans l'ordre chronologique (le jeu en tire 4 ou 5)

   MES : mises en situation (format de l'examen civique : 4 propositions, 1 bonne)
     { th, sec, ctx, q, o:[bonne, fausse, fausse, fausse], e, p }
   ===================================================================== */

var THEMES = {
  1: "Principes et valeurs de la République",
  2: "Système institutionnel et politique",
  3: "Droits et devoirs",
  4: "Histoire, géographie et culture",
  5: "Vivre dans la société française"
};

/* Répartition officielle des 40 questions (arrêté du 10 octobre 2025) : [total, dont mises en situation] */
var EXAM_PLAN = { 1: [11, 6], 2: [6, 0], 3: [11, 6], 4: [8, 0], 5: [4, 0] };

var LECONS = {

"1a": { t: "La devise et les symboles", th: 1,
 cards: [
  ["La devise", "« Liberté, égalité, fraternité » : ce sont les valeurs fondatrices de la République, des repères communs pour vivre ensemble. La devise est inscrite au fronton des bâtiments publics (mairies, préfectures…).", 6],
  ["Liberté", "Chacun est libre de ses choix, de ses opinions, de sa manière de penser et de vivre. L’article 4 de la Déclaration des droits de l’homme et du citoyen (1789) la définit : « la liberté consiste à pouvoir faire tout ce qui ne nuit pas à autrui ».", 6],
  ["Égalité", "Tous les citoyens ont les mêmes droits, quels que soient leur sexe, leur origine, leur religion, leurs opinions ou leur orientation sexuelle. L’égalité femmes-hommes est inscrite dans la Constitution depuis 1946 et s’applique partout : travail, santé, éducation.", 6],
  ["Les discriminations", "Discriminer, c’est traiter une personne moins bien qu’une autre dans une situation comparable (logement, travail, loisirs…) à cause de son origine, son sexe, son âge, sa religion, son apparence… C’est puni par la loi. L’État lutte contre le sexisme, le racisme, l’antisémitisme et la haine anti-LGBT+.", 6],
  ["Fraternité", "Voir en l’autre un semblable malgré les différences. Elle se traduit par la solidarité : la Sécurité sociale, les impôts qui financent les services publics, les cotisations qui paient les retraites, l’engagement dans une association.", 7],
  ["Les symboles", "Le 14 juillet (fête nationale depuis 1880), La Marseillaise (écrite par Rouget de Lisle en 1792), le drapeau bleu-blanc-rouge (officiel depuis 1794), Marianne au bonnet phrygien et la langue française. Le coq n’a pas de statut officiel mais symbolise fierté, courage et vigilance.", 8]
 ],
 pairs: [["Devise", "Liberté, égalité, fraternité"], ["Hymne national", "La Marseillaise"], ["Fête nationale", "14 juillet"], ["Bonnet phrygien", "Symbole de la liberté"], ["Le coq", "Fierté, courage, vigilance"], ["Langue officielle", "Le français"]],
 chrono: ["Prise de la Bastille (1789)", "Fête de la Fédération (1790)", "La Marseillaise est écrite (1792)", "Le drapeau tricolore devient officiel (1794)", "Le 14 juillet devient fête nationale (1880)"]
},

"1b": { t: "Les principes de la République", th: 1,
 cards: [
  ["Article 1er de la Constitution", "« La France est une République indivisible, laïque, démocratique et sociale. » La Constitution du 4 octobre 1958 est tout en haut de la hiérarchie des normes : elle est au-dessus des lois.", 10],
  ["Indivisible", "Aucun individu ni groupe ne décide à la place de tous les Français. Partout, en métropole et outre-mer, les mêmes lois s’appliquent et il n’y a qu’une langue officielle : le français.", 10],
  ["Laïque", "La laïcité, célébrée le 9 décembre, garantit la liberté de conscience : avoir une religion, ne pas en avoir, en changer. Elle garantit le libre exercice des cultes dans le respect de l’ordre public et impose la neutralité de l’État (loi de 1905).", 10],
  ["Prosélytisme et blasphème", "Chercher à convaincre quelqu’un d’adopter sa religion est permis sans violence ni pression, mais interdit dans les services publics. Le blasphème n’est pas un délit : on peut critiquer une religion. Les limites de la liberté d’expression : diffamation, injures, incitation à la haine, négationnisme.", 11],
  ["La laïcité selon les lieux", "Dans la rue, on peut porter un signe religieux, mais il est interdit de cacher son visage (loi du 11 octobre 2010). Les agents publics doivent être neutres ; les usagers peuvent porter un signe religieux mais ne peuvent pas exiger d’adapter le service à leur religion.", 12],
  ["Au travail et à l’école", "Dans une entreprise privée, le règlement intérieur peut limiter les signes religieux si c’est justifié. À l’école publique, les signes religieux ostensibles sont interdits (loi du 15 mars 2004) ; les signes discrets sont permis. On ne peut pas refuser un cours pour raison religieuse.", 13],
  ["Démocratique et sociale", "La souveraineté appartient au peuple, qui l’exerce par ses représentants et par référendum (article 3). Sociale : l’État favorise l’égalité des chances par l’école gratuite, le logement social, le RSA et la Sécurité sociale.", 14]
 ],
 pairs: [["Loi de 1905", "Séparation des Églises et de l’État"], ["Loi du 15 mars 2004", "Signes religieux ostensibles interdits à l’école"], ["Loi du 11 octobre 2010", "Interdiction de dissimuler son visage"], ["9 décembre", "Journée de la laïcité"], ["Article 3 de la Constitution", "La souveraineté appartient au peuple"]],
 chrono: ["Loi de séparation des Églises et de l’État (1905)", "Constitution de la Ve République (1958)", "Loi sur les signes religieux à l’école (2004)", "Loi interdisant de dissimuler son visage (2010)"]
},

"2a": { t: "Démocratie et État de droit", th: 2,
 cards: [
  ["L’État de droit", "La loi s’impose à tous, y compris à l’État. La démocratie, c’est « le gouvernement du peuple, par le peuple et pour le peuple » (article 2). La Constitution se modifie par référendum ou par le Parlement réuni en Congrès.", 16],
  ["Trois pouvoirs séparés", "Législatif : voter les lois (députés et sénateurs). Exécutif : définir la politique et appliquer les lois (gouvernement). Judiciaire : rendre la justice (juges). Les partis politiques sont libres.", 16],
  ["Le Président de la République", "Chef de l’État et des armées, élu au suffrage universel direct pour 5 ans, renouvelable une fois. Il nomme le Premier ministre et, sur sa proposition, les ministres. Il faut 500 parrainages d’élus pour être candidat.", 16],
  ["Le Parlement", "Il vote les lois et contrôle le gouvernement. Assemblée nationale : 577 députés élus au suffrage direct pour 5 ans. Sénat : 348 sénateurs élus au suffrage indirect pour 6 ans.", 16],
  ["Justice et Conseil constitutionnel", "Les juges règlent les litiges et sanctionnent les infractions. Le Conseil constitutionnel vérifie que les lois respectent la Constitution et contrôle la régularité des élections nationales.", 17],
  ["Le droit de vote", "Suffrage universel masculin en 1848 ; les femmes votent depuis 1944 (premier vote en 1945). Pour voter : être français (ou européen pour les municipales et européennes), avoir 18 ans, ses droits civiques, et être inscrit sur les listes. Le vote est personnel et secret.", 17],
  ["Les élus locaux", "Conseillers régionaux, conseillers départementaux, maire et conseillers municipaux sont élus pour 6 ans. Les grands électeurs (élus) élisent les sénateurs.", 18]
 ],
 pairs: [["Président", "5 ans, suffrage universel direct"], ["Député", "577 élus pour 5 ans"], ["Sénateur", "6 ans, suffrage indirect"], ["Conseil constitutionnel", "Vérifie que les lois respectent la Constitution"], ["Maire", "Élu pour 6 ans"], ["Premier ministre", "Dirige l’action du gouvernement"]],
 chrono: ["Premier suffrage universel masculin (1848)", "Droit de vote des femmes (1944)", "Premier vote des femmes (1945)", "Constitution de la Ve République (1958)", "Majorité et droit de vote à 18 ans (1974)"]
},

"2b": { t: "L’organisation territoriale", th: 2,
 cards: [
  ["La décentralisation", "L’État confie des compétences à des collectivités territoriales : communes, départements, régions et collectivités d’outre-mer. Dans ces territoires, l’État est représenté par les préfets.", 19],
  ["Les communes", "34 875 communes au 1er janvier 2025. Chacune est gérée par un maire et un conseil municipal élus pour 6 ans. Elles s’occupent des écoles primaires, de l’état civil (naissances, mariages, décès), du sport et de la culture.", 19],
  ["Les départements", "101 départements : 96 en métropole et 5 outre-mer. Le plus récent est Mayotte (2011). Ils gèrent les collèges, l’action sociale, la protection de l’enfance, l’aide aux personnes âgées et les routes départementales.", 19],
  ["Les régions", "18 régions : 13 en métropole et 5 outre-mer. Elles gèrent les lycées, les transports publics, le développement économique et la formation professionnelle.", 19],
  ["L’outre-mer", "12 territoires : 5 sont à la fois départements et régions (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte) et 7 sont des collectivités à statut particulier (Nouvelle-Calédonie, Polynésie française, Saint-Martin, Saint-Barthélemy…).", 20]
 ],
 pairs: [["Commune", "Écoles primaires et état civil"], ["Département", "Collèges et action sociale"], ["Région", "Lycées et transports"], ["Préfet", "Représente l’État"], ["Mayotte", "Département le plus récent (2011)"]],
 chrono: []
},

"2c": { t: "L’Union européenne", th: 2,
 cards: [
  ["Aux origines", "La France est un pays fondateur. Après la CECA (1951), le traité de Rome crée en 1957 la Communauté économique européenne entre six pays, pour garantir la paix après la Seconde Guerre mondiale.", 22],
  ["L’Union européenne", "Créée en 1992 par le traité de Maastricht, elle compte aujourd’hui 27 États. La Charte des droits fondamentaux de l’Union (2000) protège les droits des personnes. Le drapeau compte 12 étoiles.", 22],
  ["La citoyenneté européenne", "Depuis 1992, les Français sont aussi citoyens européens. Ils élisent tous les 5 ans les députés du Parlement européen, qui siège à Strasbourg. Ils peuvent circuler, travailler, étudier et s’installer dans l’Union.", 23],
  ["Les symboles européens", "Hymne : l’Ode à la joie de Beethoven. Devise : « Unie dans la diversité ». Journée de l’Europe : le 9 mai (déclaration Schuman de 1950). L’euro circule depuis le 1er janvier 2002, partagé avec 20 autres pays.", 23],
  ["Les institutions", "La Commission européenne, organe exécutif, siège à Bruxelles. La Banque centrale européenne est installée à Francfort depuis 1998.", 23]
 ],
 pairs: [["Strasbourg", "Parlement européen"], ["Bruxelles", "Commission européenne"], ["Francfort", "Banque centrale européenne"], ["9 mai", "Journée de l’Europe"], ["Ode à la joie", "Hymne européen"]],
 chrono: ["Déclaration Schuman (1950)", "Création de la CECA (1951)", "Traité de Rome (1957)", "Traité de Maastricht (1992)", "Pièces et billets en euros (2002)", "Le Royaume-Uni quitte l’Union (2020)"]
},

"3a": { t: "Les droits fondamentaux", th: 3,
 cards: [
  ["Où sont écrits nos droits ?", "Dans la Constitution de 1958, la Déclaration des droits de l’homme et du citoyen de 1789, le préambule de 1946, la Charte de l’environnement de 2004 et la Convention européenne des droits de l’homme. Les lois sont sur legifrance.gouv.fr.", 25],
  ["Penser, croire, s’exprimer", "Chacun est libre de croire, de douter, d’adhérer à un parti. La liberté d’expression a des limites : appels à la violence, insultes, menaces et propos haineux sont interdits, y compris sur les réseaux sociaux.", 26],
  ["Presse et libre circulation", "La presse est libre mais ne peut ni diffamer ni inciter à des crimes. On circule librement en France et dans l’espace Schengen (25 États de l’UE et 4 États associés : Norvège, Islande, Suisse, Liechtenstein). Un mineur qui voyage sans ses parents a besoin d’une autorisation de sortie du territoire.", 27],
  ["Vie privée et dignité", "Le secret médical, l’intimité et le droit à l’image sont protégés : interdit de filmer ou photographier quelqu’un sans son accord dans un lieu privé. Une personne ne doit jamais être traitée comme un objet : esclavage, torture et travail forcé sont interdits.", 28],
  ["Disposer de son corps", "Contraception garantie, y compris pour les mineurs. Depuis le 8 mars 2024, la liberté de recourir à l’IVG est dans la Constitution. La PMA est ouverte à toutes les femmes (loi de 2021). La GPA est interdite. Excision et mutilations sont des crimes.", 29],
  ["Sûreté et justice", "Nul ne peut être arrêté sans raison légale. En garde à vue, on a le droit de se taire, d’avoir un avocat et de prévenir un proche. Toute personne est présumée innocente. Aides : aide juridictionnelle, Défenseur des droits (2011), maisons de justice et du droit.", 30],
  ["Droits politiques", "Voter et être candidat, se réunir, manifester (après déclaration préalable), créer ou rejoindre une association (loi du 1er juillet 1901). Chacun a aussi le droit de vivre dans un environnement sain (Charte de 2004).", 31]
 ],
 pairs: [["Loi du 1er juillet 1901", "Liberté d’association"], ["8 mars 2024", "IVG inscrite dans la Constitution"], ["Défenseur des droits", "Litiges avec l’administration et discriminations"], ["Aide juridictionnelle", "Payer un avocat quand on a peu de moyens"], ["Charte de l’environnement", "2004"], ["Code civil", "1804, Napoléon Bonaparte"]],
 chrono: ["Déclaration des droits de l’homme (1789)", "Code civil (1804)", "Loi sur les associations (1901)", "Charte de l’environnement (2004)", "Création du Défenseur des droits (2011)", "IVG dans la Constitution (2024)"]
},

"3b": { t: "Obligations et devoirs", th: 3,
 cards: [
  ["Trois types d’infractions", "Contraventions (excès de vitesse, tapage) : amende, tribunal de police. Délits (vol, fraude, harcèlement) : jusqu’à 10 ans de prison, tribunal correctionnel. Crimes (meurtre, viol, terrorisme) : jusqu’à la perpétuité, cour d’assises ou cour criminelle.", 32],
  ["Respecter les institutions", "Respecter les agents publics, les élus et les juges. Refuser d’obéir à un policier ou un gendarme est un délit. L’outrage au drapeau ou à l’hymne est puni. Les décisions de justice s’imposent à tous.", 33],
  ["Participer à la démocratie", "Voter n’est pas obligatoire mais c’est un devoir civique. Les résultats des élections s’imposent à tous, quelles que soient ses opinions.", 34],
  ["Payer ses impôts", "Chaque résident contribue selon ses moyens aux services publics (article 13 de la DDHC). Toute personne majeure doit déclarer ses revenus chaque année ; une fausse déclaration est sanctionnée.", 34],
  ["Défendre la Nation", "Service militaire obligatoire supprimé en 1997. Dès 16 ans, il faut se faire recenser à la mairie pour la Journée défense et citoyenneté (JDC). Le service militaire volontaire (8 mois) forme les 18-25 ans éloignés de l’emploi, et depuis septembre 2026 un service national volontaire de 10 mois est proposé aux 18-25 ans.", 35],
  ["Environnement et éducation", "Chacun doit protéger l’environnement (Charte de 2004). L’école est obligatoire de 3 à 16 ans et les parents transmettent les valeurs de la République à leurs enfants.", 36],
  ["Entraide", "Porter secours à une personne en danger, sans se mettre en péril, est une obligation : la non-assistance à personne en danger est un délit.", 36]
 ],
 pairs: [["Excès de vitesse", "Contravention"], ["Vol", "Délit"], ["Meurtre", "Crime"], ["Tribunal correctionnel", "Juge les délits"], ["Cour d’assises", "Juge les crimes"], ["Recensement", "Dès 16 ans, à la mairie"]],
 chrono: []
},

"4a": { t: "Histoire : des Francs à 1870", th: 4,
 cards: [
  ["Le Moyen Âge", "Clovis (466-511) unifie des royaumes francs et adopte le christianisme. Jeanne d’Arc (1412-1431) mène les troupes françaises pendant la guerre de Cent Ans contre l’Angleterre : elle est devenue une héroïne nationale.", 39],
  ["L’Ancien Régime", "Monarchie absolue : le roi a tous les pouvoirs. Henri IV signe l’édit de Nantes (1598) qui met fin aux guerres de religion. Louis XIV, le Roi-Soleil (1643-1715), fait construire Versailles. Molière écrit L’Avare.", 39],
  ["Les Lumières", "Rousseau, Voltaire, Diderot, Montesquieu défendent la tolérance, la liberté de pensée et le refus de l’arbitraire. Leurs idées inspirent la Révolution ; Montesquieu dénonce l’esclavage.", 39],
  ["La Révolution française", "Le 14 juillet 1789, prise de la Bastille. La Déclaration des droits de l’homme et du citoyen est adoptée (La Fayette y contribue). Louis XVI est renversé en 1792 et guillotiné en 1793. La Première République commence en 1792 ; Robespierre dirige la Terreur.", 40],
  ["Le Premier Empire", "Napoléon Bonaparte prend le pouvoir en 1799 et devient empereur en 1804. Il crée le Code civil, la Banque de France et les préfets. Il rétablit l’esclavage en 1802. Battu à Waterloo, il abdique en 1815.", 41],
  ["Monarchies et révolutions", "Restauration (1815-1830) avec Louis XVIII puis Charles X ; Monarchie de Juillet (1830-1848) avec Louis-Philippe. La révolution de 1848 ouvre la Deuxième République.", 41],
  ["1848 : fin de l’esclavage", "Victor Schoelcher rédige le décret d’abolition de l’esclavage (1848). La loi Taubira (2001) reconnaît la traite et l’esclavage comme crimes contre l’humanité ; on s’en souvient chaque 10 mai. Victor Hugo combat la misère et la peine de mort.", 42],
  ["Le Second Empire", "Louis-Napoléon Bonaparte, élu président, fait un coup d’État en 1851 et devient Napoléon III en 1852. L’Empire prend fin en 1870 après la défaite contre la Prusse.", 42]
 ],
 pairs: [["Henri IV", "Édit de Nantes (1598)"], ["Louis XIV", "Château de Versailles"], ["Napoléon Ier", "Code civil"], ["Victor Schoelcher", "Abolition de l’esclavage (1848)"], ["Victor Hugo", "Les Misérables"], ["Jeanne d’Arc", "Guerre de Cent Ans"]],
 chrono: ["Règne de Clovis (vers 500)", "Jeanne d’Arc (1412-1431)", "Édit de Nantes (1598)", "Prise de la Bastille (1789)", "Napoléon devient empereur (1804)", "Abolition de l’esclavage (1848)", "Fin du Second Empire (1870)"]
},

"4p": { t: "Histoire : de 1870 à nos jours", th: 4,
 cards: [
  ["La IIIe République (1870-1940)", "École gratuite (1881) puis laïque et obligatoire (1882) avec Jules Ferry. Grandes lois de liberté : presse (1881), syndicats (1884), associations (1901), séparation des Églises et de l’État (1905).", 43],
  ["La Première Guerre mondiale", "De 1914 à 1918. Victoire de la France (Clemenceau) et de ses alliés. 1,45 million de morts français. L’armistice du 11 novembre 1918 est commémoré chaque année ; le traité de Versailles (1919) crée la Société des Nations.", 43],
  ["La Seconde Guerre mondiale", "De 1939 à 1945, déclenchée par Hitler. La France est occupée en 1940. Les nazis exterminent des millions de Juifs : c’est la Shoah. Le régime de Vichy (Pétain) collabore avec l’Allemagne.", 43],
  ["Résistance et Libération", "Le 18 juin 1940, de Gaulle appelle à résister depuis Londres (BBC). Jean Moulin unifie la Résistance. Débarquement en Normandie le 6 juin 1944, libération de Paris le 25 août 1944, capitulation allemande le 8 mai 1945.", 44],
  ["La Ve République", "La IVe République (1946-1958) est instable. Adoptée par référendum le 28 septembre 1958 et promulguée le 4 octobre, la Constitution de la Ve République donne un exécutif fort. De Gaulle en est le premier Président.", 45],
  ["Décolonisation et Mai 68", "La plupart des colonies deviennent indépendantes dans les années 1950-1960 ; deux guerres : Indochine (1946-1954) et Algérie (1954-1962). En mai 1968, étudiants et salariés obtiennent des avancées sociales.", 45],
  ["Les grandes avancées", "Majorité à 18 ans (1974, Giscard d’Estaing). Loi Veil sur l’IVG (1975). Abolition de la peine de mort (1981, Robert Badinter). Mariage pour tous (2013, Christiane Taubira).", 46],
  ["Des Français venus d’ailleurs", "Des personnalités nées à l’étranger ont fait rayonner la France : Marie Curie (deux prix Nobel), Joséphine Baker (résistante), Marc Chagall, Marguerite Yourcenar (première femme à l’Académie française), Romain Gary (deux prix Goncourt).", 48]
 ],
 pairs: [["Jules Ferry", "École gratuite, laïque et obligatoire"], ["Simone Veil", "Loi sur l’IVG (1975)"], ["Robert Badinter", "Abolition de la peine de mort"], ["Jean Moulin", "Unifie la Résistance"], ["Marie Curie", "Prix Nobel, née en Pologne"], ["Charles de Gaulle", "Appel du 18 juin 1940"]],
 chrono: ["Lois Jules Ferry sur l’école (1881-1882)", "Loi de séparation des Églises et de l’État (1905)", "Armistice de la Grande Guerre (1918)", "Appel du 18 juin (1940)", "Débarquement en Normandie (1944)", "Ve République (1958)", "Majorité à 18 ans (1974)", "Abolition de la peine de mort (1981)", "Mariage pour tous (2013)"]
},

"4b": { t: "Territoire et géographie", th: 4,
 cards: [
  ["La France en chiffres", "68,6 millions d’habitants en 2025 et 675 000 km². La métropole a 8 voisins terrestres (Allemagne, Andorre, Belgique, Espagne, Italie, Luxembourg, Monaco, Suisse) et 5 500 km de côtes : Manche, mer du Nord, Atlantique, Méditerranée.", 49],
  ["Une puissance mondiale", "Membre permanent du Conseil de sécurité de l’ONU avec droit de veto, ambassades dans plus de 150 pays, membre de l’OTAN, du G7, du G20 et de la Francophonie. 7e économie mondiale en 2024.", 49],
  ["Économie et mers", "Secteurs forts : aéronautique, luxe, agroalimentaire, énergie, pharmacie, numérique, automobile. Grands ports : Le Havre, Marseille-Fos, Dunkerque, Nantes-Saint-Nazaire. Deuxième puissance maritime au monde, première puissance agricole de l’Union.", 50],
  ["Montagnes et fleuves", "Le Mont-Blanc (environ 4 805 m, Alpes) est le plus haut sommet d’Europe occidentale. Pyrénées, Massif central, Jura, Vosges. La Loire est le plus long fleuve ; la Seine traverse Paris, la Garonne Toulouse et Bordeaux, le Rhône Lyon ; le Rhin longe l’Allemagne.", 51],
  ["Volcans, forêts, grottes", "Le Piton de la Fournaise (La Réunion) est l’un des volcans les plus actifs au monde. Les forêts couvrent 32 % de la métropole ; la forêt amazonienne de Guyane est la plus grande. La grotte de Lascaux (Dordogne) abrite des peintures préhistoriques.", 52]
 ],
 pairs: [["La Seine", "Paris"], ["La Garonne", "Toulouse et Bordeaux"], ["Le Rhône", "Lyon"], ["Le Rhin", "Frontière avec l’Allemagne"], ["La Loire", "Plus long fleuve de France"], ["Mont-Blanc", "Environ 4 805 m"]],
 chrono: []
},

"4c": { t: "Culture et patrimoine", th: 4,
 cards: [
  ["Musées", "Plus de 1 200 musées. Le Louvre, musée universel depuis 1793, expose La Joconde de Léonard de Vinci. Le musée d’Orsay, ancienne gare, réunit la plus grande collection impressionniste au monde.", 54],
  ["Artistes célèbres", "George Sand, Baudelaire (Les Fleurs du mal), Cézanne, Rodin (Le Penseur), Monet (Les Nymphéas), Renoir, Debussy, Simone de Beauvoir, Albert Camus, Marguerite Duras, Édith Piaf (La Vie en rose).", 55],
  ["Monuments", "La tour Eiffel, construite par Gustave Eiffel pour l’Exposition universelle de 1889. Le Mont-Saint-Michel en Normandie et le Palais des Papes d’Avignon sont inscrits au patrimoine mondial de l’UNESCO.", 56],
  ["La langue française", "4e langue la plus parlée au monde, avec plus de 300 millions de locuteurs. Langue officielle dans plus de 30 pays. L’Organisation internationale de la Francophonie réunit 93 États et gouvernements.", 57],
  ["Les fêtes", "14 juillet : défilé militaire sur les Champs-Élysées et fêtes populaires. 1er mai : fête du Travail, férié depuis 1947, avec le muguet. 21 juin : fête de la musique, depuis 1982. En septembre : Journées du patrimoine (créées en 1984).", 57],
  ["Sport et gastronomie", "Tour de France depuis 1903. Coupes du monde de football gagnées en 1998 et 2018. Jeux olympiques et paralympiques de Paris en 2024. Le repas gastronomique français est inscrit au patrimoine immatériel de l’UNESCO.", 58]
 ],
 pairs: [["La Joconde", "Musée du Louvre"], ["Les Nymphéas", "Claude Monet"], ["Le Penseur", "Auguste Rodin"], ["Les Fleurs du mal", "Charles Baudelaire"], ["La Vie en rose", "Édith Piaf"], ["Tour Eiffel", "Exposition universelle de 1889"]],
 chrono: ["Le Louvre devient musée (1793)", "Construction de la tour Eiffel (1889)", "Premier Tour de France (1903)", "Première fête de la musique (1982)", "Première Coupe du monde de football gagnée (1998)", "Jeux olympiques de Paris (2024)"]
},

"5a": { t: "La vie quotidienne", th: 5,
 cards: [
  ["Se loger", "Un achat immobilier se signe chez le notaire ; construire demande un permis de construire en mairie. 40 % des habitants sont locataires : il faut payer loyer et charges, demander l’accord du propriétaire pour les gros travaux. Le propriétaire doit fournir un logement décent. Logement social (HLM) : demande en ligne.", 62],
  ["Sur la route", "Il faut un permis, une carte grise, une assurance et un contrôle technique à jour. Un excès de plus de 50 km/h ou conduire avec plus de 0,8 g/l d’alcool sont des délits. Conduire sans permis : jusqu’à 1 an de prison et 15 000 €.", 63],
  ["Assurances et responsabilité civile", "Chacun doit réparer les dommages causés aux autres, même sans le vouloir, y compris par ses enfants mineurs ou son animal. Assurances habitation, véhicule, scolaire.", 64],
  ["Vivre ensemble", "Interdit de fumer dans les lieux publics fermés et, depuis le 1er juillet 2025, dans les parcs, sur les plages, aux arrêts de bus et aux abords des écoles. Vente d’alcool interdite aux mineurs. Déchets, crottes de chien, graffitis et bruit sont sanctionnés.", 65],
  ["Protéger l’environnement", "Environ 500 kg de déchets par personne et par an. Le tri est obligatoire, y compris des biodéchets depuis 2024. Les objets encombrants vont à la déchèterie. Chauffage à 19 °C maximum, transports en commun, vélo et covoiturage.", 66],
  ["La santé", "La Sécurité sociale est née en 1945. L’inscription à l’Assurance maladie est obligatoire ; la carte Vitale prouve les droits et la CPAM rembourse. Une mutuelle complète les remboursements. Les soignants respectent le secret médical.", 68],
  ["Les numéros d’urgence", "Gratuits, 24h/24 : 15 SAMU, 17 police, 18 pompiers, 112 urgence européen, 115 hébergement d’urgence, 119 enfance en danger, 196 secours en mer, 3919 violences conjugales, 3018 harcèlement, 114 par SMS pour les personnes sourdes.", 69]
 ],
 pairs: [["15", "SAMU"], ["17", "Police secours"], ["18", "Sapeurs-pompiers"], ["112", "Numéro d’urgence européen"], ["115", "Hébergement d’urgence"], ["3919", "Violences conjugales"], ["119", "Enfance en danger"], ["3018", "Harcèlement"]],
 chrono: ["Création de la Sécurité sociale (1945)", "Loi Évin contre le tabac (1991)", "Interdiction des sacs plastique jetables (2017)", "Tri obligatoire des biodéchets (2024)", "Interdiction de fumer dans les parcs et sur les plages (2025)"]
},

"5b": { t: "Travailler en France", th: 5,
 cards: [
  ["Les règles du travail", "Le Code du travail fixe la durée légale : 35 heures par semaine. Les conventions collectives adaptent les règles par métier ; le règlement intérieur est obligatoire dès 50 salariés.", 70],
  ["Salaire et égalité", "Tout salarié doit toucher au moins le SMIC. Chacun peut rejoindre un syndicat. Aucune discrimination n’est permise à l’embauche ; en cas de litige avec l’employeur, on saisit le conseil de prud’hommes.", 70],
  ["Le contrat de travail", "Obligatoire : il fixe le salaire, la date de début, la durée du travail et le type de contrat. CDD pour un emploi temporaire, CDI pour un emploi permanent, ou intérim.", 71],
  ["Chercher un emploi", "Il faut s’inscrire à France Travail, qui accompagne, forme et peut verser l’allocation d’aide au retour à l’emploi (ARE). Les moins de 25 ans sont suivis par les Missions locales.", 71],
  ["Créer son entreprise", "Pas besoin d’être français. Il faut immatriculer l’entreprise et déclarer son siège. Les chambres de métiers et les CCI aident les créateurs.", 71],
  ["La fonction publique", "Ouverte à tous sans discrimination, en général par concours. Il faut être français ou européen ; certains emplois de souveraineté (défense, affaires étrangères) sont réservés aux Français.", 72]
 ],
 pairs: [["CDD", "Emploi temporaire"], ["CDI", "Emploi permanent"], ["Prud’hommes", "Litiges entre salarié et employeur"], ["France Travail", "Aide à la recherche d’emploi"], ["SMIC", "Salaire minimum"], ["35 heures", "Durée légale par semaine"]],
 chrono: []
},

"5c": { t: "La vie familiale", th: 5,
 cards: [
  ["Le mariage", "Seul le mariage civil en mairie est reconnu par la loi, à partir de 18 ans (16 ans avec l’accord du procureur et des parents). La polygamie est une infraction. Le mariage est ouvert aux couples de même sexe depuis le 17 mai 2013.", 73],
  ["Séparation et état civil", "On peut divorcer devant un juge ou par consentement mutuel devant un notaire ; les deux parents gardent l’autorité parentale. Une naissance se déclare à la mairie dans les 5 jours.", 73],
  ["Les droits des parents", "Une salariée ne peut pas être licenciée parce qu’elle est enceinte. Le congé paternité dure 28 jours depuis 2021. Congé parental d’éducation, et depuis 2026 un congé supplémentaire de naissance d’un ou deux mois.", 73],
  ["Les droits de l’enfant", "La Convention internationale des droits de l’enfant (1989) : égalité, identité, santé, école, vie privée, protection contre la violence et l’exploitation, droit d’être entendu.", 74],
  ["L’autorité parentale", "Protéger l’enfant, veiller à sa santé, son éducation, ses fréquentations et ses écrans, sans violence. Les châtiments corporels et l’excision sont interdits.", 74],
  ["L’école", "Obligatoire de 3 à 16 ans ; on s’inscrit à la mairie. Maternelle dès 3 ans, élémentaire de 6 à 11 ans, collège (4 ans), lycée (3 ans). Seules les absences pour santé ou raisons familiales sont acceptées.", 75],
  ["Le numérique", "Les parents surveillent l’usage des écrans. La loi du 7 juillet 2023 fixe la majorité numérique à 15 ans : avant cet âge, l’inscription sur un réseau social demande l’accord d’un parent.", 76]
 ],
 pairs: [["Majorité numérique", "15 ans"], ["Congé paternité", "28 jours"], ["Déclaration de naissance", "Dans les 5 jours"], ["Mariage civil", "À la mairie"], ["Collège", "4 années"], ["Lycée", "Seconde, première, terminale"]],
 chrono: ["Convention des droits de l’enfant (1989)", "Mariage pour tous (2013)", "Congé paternité de 28 jours (2021)", "Majorité numérique à 15 ans (2023)", "Congé supplémentaire de naissance (2026)"]
},

"an": { t: "La Déclaration de 1789 et la Charte", th: 3,
 cards: [
  ["Article 1er de la DDHC", "« Les hommes naissent et demeurent libres et égaux en droits. » Les distinctions sociales ne peuvent être fondées que sur l’utilité commune.", 78],
  ["Liberté et loi", "Article 4 : la liberté, c’est faire tout ce qui ne nuit pas à autrui. Article 6 : la loi est l’expression de la volonté générale et doit être la même pour tous.", 78],
  ["Justice", "Article 7 : nul ne peut être arrêté que dans les cas prévus par la loi. Article 9 : tout homme est présumé innocent jusqu’à ce qu’il ait été déclaré coupable.", 78],
  ["Opinions et expression", "Article 10 : nul ne doit être inquiété pour ses opinions, même religieuses, si l’ordre public est respecté. Article 11 : la libre communication des pensées est l’un des droits les plus précieux.", 78],
  ["Impôt et pouvoirs", "Article 13 : une contribution commune est indispensable, répartie selon les moyens de chacun. Article 16 : sans garantie des droits ni séparation des pouvoirs, il n’y a pas de Constitution.", 78],
  ["La Charte des droits et devoirs", "Signée lors de la naturalisation, elle rappelle les symboles, les principes de la République et les droits et devoirs du citoyen : voter, concourir à la défense, participer aux jurys d’assises, payer impôts et cotisations.", 79]
 ],
 pairs: [["Article 1er", "Libres et égaux en droits"], ["Article 4", "Ne pas nuire à autrui"], ["Article 9", "Présomption d’innocence"], ["Article 11", "Libre communication des pensées"], ["Article 13", "Contribution commune (impôt)"], ["Article 16", "Séparation des pouvoirs"]],
 chrono: []
}
};

/* Ordre des chapitres du Livret */
var LIVRET_ORDRE = ["1a", "1b", "2a", "2b", "2c", "3a", "3b", "4a", "4p", "4b", "4c", "5a", "5b", "5c", "an"];

/* ===================== MISES EN SITUATION ===================== */
var MES = [
/* ---- Thème 1 : principes et valeurs ---- */
{th:1,sec:"1a",ctx:"Lors d’un entretien d’embauche, le recruteur vous demande quelle est votre religion.",q:"Que dit la loi ?",o:["La décision d’embauche doit reposer sur des raisons professionnelles : cette question n’a pas lieu d’être","Il a le droit de choisir ses salariés selon leur religion","Vous devez obligatoirement répondre","C’est autorisé dans les petites entreprises"],e:"Toute décision d’un employeur doit être fondée sur des raisons professionnelles et non personnelles. Écarter un candidat pour sa religion est une discrimination.",p:7},
{th:1,sec:"1a",ctx:"Un propriétaire refuse de louer son appartement à votre ami à cause de son origine.",q:"De quoi s’agit-il ?",o:["D’une discrimination punie par la loi","D’un choix libre du propriétaire","D’une situation normale si le loyer est élevé","D’une simple impolitesse sans conséquence"],e:"Traiter différemment une personne pour son origine, notamment pour un logement, est une discrimination punie par la loi. On peut saisir le Défenseur des droits.",p:6},
{th:1,sec:"1a",ctx:"Dans votre équipe, un collègue refuse de suivre les consignes de sa nouvelle responsable parce que c’est une femme.",q:"Quel principe s’applique ?",o:["L’égalité entre les femmes et les hommes, qui s’applique aussi au travail","La liberté de choisir son responsable","La laïcité","Le respect de la hiérarchie seulement si la responsable est plus âgée"],e:"L’égalité femmes-hommes est inscrite dans la Constitution depuis 1946 et s’applique dans tous les domaines, dont le travail.",p:6},
{th:1,sec:"1a",ctx:"Sur un réseau social, un voisin publie des insultes contre une personne en raison de son orientation sexuelle.",q:"Que dire de ce comportement ?",o:["C’est interdit : la haine anti-LGBT+ est combattue et punie","C’est protégé par la liberté d’expression","C’est autorisé si le message est publié sur Internet","C’est permis s’il ne cite pas le nom de la personne"],e:"La liberté d’expression ne couvre pas les insultes ni l’incitation à la haine. L’État lutte activement contre la haine anti-LGBT+.",p:7},
{th:1,sec:"1a",ctx:"Une association de votre quartier organise une collecte pour aider les familles en difficulté.",q:"Quelle valeur de la devise cette action illustre-t-elle le mieux ?",o:["La fraternité","La liberté","L’égalité","La laïcité"],e:"La fraternité se traduit par la solidarité : collectes, engagement associatif, entraide entre générations.",p:7},
{th:1,sec:"1a",ctx:"Lors d’une manifestation, une personne piétine et brûle un drapeau tricolore.",q:"Que prévoit la loi ?",o:["L’outrage au drapeau est puni par le Code pénal","C’est autorisé au nom de la liberté d’expression","C’est autorisé si la manifestation est déclarée","Seul le maire peut décider d’une sanction"],e:"Pour protéger les symboles de la République, le Code pénal sanctionne l’outrage au drapeau tricolore ou à l’hymne national.",p:33},
{th:1,sec:"1b",ctx:"À la mairie, l’agent qui vous reçoit au guichet porte un grand signe religieux bien visible.",q:"Est-ce conforme au principe de laïcité ?",o:["Non : les agents publics doivent rester neutres pendant leur travail","Oui : chacun peut montrer sa religion partout","Oui, si l’usager est de la même religion","Oui, si le maire l’autorise"],e:"Les personnes qui travaillent dans les services publics ne doivent pas montrer leurs croyances pendant leur travail : c’est une condition de l’égalité de traitement des usagers.",p:12},
{th:1,sec:"1b",ctx:"Vous vous rendez à la préfecture en portant une kippa.",q:"Avez-vous le droit d’entrer ainsi ?",o:["Oui : la neutralité s’impose aux agents, pas aux usagers","Non : tout signe religieux est interdit dans un bâtiment public","Non, sauf autorisation écrite du préfet","Oui, mais seulement le week-end"],e:"Les usagers d’un service public peuvent porter un signe religieux, à condition de respecter les règles de fonctionnement du service.",p:12},
{th:1,sec:"1b",ctx:"À l’hôpital public, un patient exige que le service modifie ses horaires de soins pour respecter sa pratique religieuse.",q:"Le service doit-il s’adapter ?",o:["Non : on ne peut pas exiger l’adaptation d’un service public au nom d’une religion","Oui, le service public doit s’adapter à toutes les religions","Oui, si le patient paie un supplément","Oui, mais uniquement pour les religions majoritaires"],e:"Il n’est pas possible d’exiger une adaptation du service public au nom d’une religion.",p:12},
{th:1,sec:"1b",ctx:"Votre fille, élève dans un collège public, veut porter une grande croix très visible par-dessus ses vêtements.",q:"Que prévoit la loi ?",o:["Les signes religieux ostensibles sont interdits à l’école publique ; les signes discrets sont permis","Tous les signes religieux sont autorisés au collège","Tous les signes, même discrets, sont interdits","C’est au professeur principal de décider"],e:"La loi du 15 mars 2004 interdit les signes ou tenues qui montrent la religion de façon ostensible. Les signes discrets sont autorisés.",p:13},
{th:1,sec:"1b",ctx:"Un journal publie une caricature qui se moque d’une religion. Un ami veut porter plainte pour blasphème.",q:"Que lui répondez-vous ?",o:["Le blasphème n’est pas un délit en France : c’est la liberté d’expression","Il obtiendra la fermeture du journal","Le journal risque la prison pour blasphème","Seuls les responsables religieux peuvent porter plainte"],e:"En France, chacun peut critiquer ou se moquer d’une religion, y compris par la caricature. Les limites concernent la diffamation, l’injure et l’incitation à la haine.",p:11},
{th:1,sec:"1b",ctx:"Des personnes distribuent calmement des tracts religieux dans la rue.",q:"Ont-elles le droit de le faire ?",o:["Oui, tant que cela ne trouble pas l’ordre public et sans contrainte","Non, le prosélytisme est interdit partout","Non, sauf dans les lieux de culte","Oui, et aussi à l’intérieur des mairies"],e:"Le prosélytisme est autorisé s’il n’use ni de violence, ni de menace, ni de pression. Il est interdit dans les services publics.",p:11},
{th:1,sec:"1b",ctx:"Une personne veut se promener dans un parc le visage entièrement caché par une cagoule.",q:"Est-ce autorisé ?",o:["Non : la loi du 11 octobre 2010 interdit de dissimuler son visage dans l’espace public","Oui, l’espace public est libre","Oui, si c’est pour des raisons religieuses","Oui, la nuit seulement"],e:"La dissimulation du visage dans l’espace public (cagoule, masque, voile intégral) est interdite pour protéger l’ordre public.",p:12},
{th:1,sec:"1b",ctx:"Salarié dans une entreprise privée, vous souhaitez vous absenter pour une fête religieuse.",q:"Que pouvez-vous faire ?",o:["Demander une autorisation d’absence ; l’employeur peut refuser si ce n’est pas discriminatoire","Vous absenter sans prévenir : c’est un droit","Rien : les fêtes religieuses sont interdites au travail","Exiger que toute l’entreprise ferme ce jour-là"],e:"On peut solliciter une autorisation d’absence. L’employeur peut la refuser, par exemple pour nécessité de service, à condition que ce ne soit pas discriminatoire.",p:13},
{th:1,sec:"1b",ctx:"Votre frère adulte annonce qu’il veut changer de religion. Une partie de la famille s’y oppose.",q:"Que dit la loi française ?",o:["Il est libre de changer de religion : c’est la liberté de conscience","La famille doit donner son accord","Il doit obtenir une autorisation de la mairie","C’est interdit après 30 ans"],e:"La laïcité garantit à chacun la liberté d’avoir une religion, de ne pas en avoir ou d’en changer.",p:10},
{th:1,sec:"1b",ctx:"Lors d’un dîner, quelqu’un affirme qu’un groupe religieux devrait avoir ses propres lois en France.",q:"Quel principe s’y oppose ?",o:["L’indivisibilité : les mêmes lois s’appliquent à tous, partout","La fraternité","La liberté d’association","Le droit de grève"],e:"La République est indivisible : aucun groupe ne décide à la place de l’ensemble des Français, et la loi est la même pour tous, quelle que soit la religion.",p:10},

/* ---- Thème 2 : système institutionnel ---- */
{th:2,sec:"2a",ctx:"Un ami vous propose de voter à sa place aux élections municipales, car il sera absent.",q:"Que devez-vous faire ?",o:["Refuser : il doit établir une procuration officielle","Accepter avec sa carte d’identité","Accepter si le bureau de vote est d’accord","Voter deux fois dans des bureaux différents"],e:"Le vote est personnel et secret. Pour voter à la place de quelqu’un, il faut une procuration établie selon les règles.",p:17},
{th:2,sec:"2a",ctx:"Le jour du vote, une personne veut entrer dans l’isoloir avec vous pour vous conseiller.",q:"Est-ce permis ?",o:["Non : il est interdit d’entrer à plusieurs dans un isoloir","Oui, si c’est un membre de la famille","Oui, si elle ne touche pas le bulletin","Oui, dans les petites communes"],e:"Le vote est secret : il est interdit d’entrer à plusieurs dans l’isoloir ou de communiquer avec une personne d’un autre isoloir.",p:17},
{th:2,sec:"2b",ctx:"Votre voisine, de nationalité espagnole, habite votre commune depuis 3 ans.",q:"Peut-elle voter aux élections municipales ?",o:["Oui, les ressortissants de l’Union européenne peuvent voter aux municipales","Non, seuls les Français votent","Oui, mais seulement à la présidentielle","Non, il faut 10 ans de résidence"],e:"Les ressortissants de l’Union européenne peuvent voter et être candidats aux élections municipales et européennes.",p:19},
{th:2,sec:"2a",ctx:"Vous avez 18 ans, vous êtes français, mais vous n’êtes pas inscrit sur les listes électorales.",q:"Pouvez-vous voter le jour de l’élection ?",o:["Non : il faut être inscrit sur les listes électorales (en mairie ou en ligne)","Oui, avec une simple pièce d’identité","Oui, si vous êtes né en France","Oui, en donnant votre adresse au bureau de vote"],e:"Pour voter, il faut notamment être inscrit sur les listes électorales. L’inscription se fait en mairie ou sur Internet.",p:17},

/* ---- Thème 3 : droits et devoirs ---- */
{th:3,sec:"3b",ctx:"Vous êtes témoin d’un grave accident de la route ; une personne est blessée.",q:"Quelle est votre obligation ?",o:["Porter secours sans vous mettre en danger, par exemple en appelant le 15 ou le 112","Partir pour ne pas être impliqué","Filmer la scène pour la police","Attendre qu’un autre témoin réagisse"],e:"L’assistance à personne en danger est une obligation légale. Ne pas le faire est un délit.",p:36},
{th:3,sec:"3a",ctx:"Votre voisine vous confie que son conjoint la frappe et lui interdit de sortir.",q:"Que pouvez-vous lui conseiller ?",o:["Appeler le 3919 ou le 17 et porter plainte : ce sont des violences punies par la loi","Ne rien dire : c’est une affaire privée","Attendre que la situation s’arrange","Quitter le pays"],e:"Les victimes de violences peuvent porter plainte auprès de la police ou de la gendarmerie. Le 3919 écoute les victimes de violences conjugales gratuitement.",p:69},
{th:3,sec:"3a",ctx:"Quelqu’un vous a filmé chez vous sans votre accord et publie la vidéo sur Internet.",q:"Que pouvez-vous faire ?",o:["Porter plainte : c’est une atteinte à la vie privée et au droit à l’image","Rien, Internet est un espace libre","Seulement demander poliment de retirer la vidéo","Publier à votre tour une vidéo de cette personne"],e:"Il est interdit de filmer ou d’enregistrer une personne sans son autorisation dans un lieu privé. On peut porter plainte auprès de la police ou de la gendarmerie.",p:28},
{th:3,sec:"3a",ctx:"Un proche est placé en garde à vue.",q:"Quels droits a-t-il ?",o:["Être informé des motifs, garder le silence, avoir un avocat et prévenir un proche","Aucun droit avant le jugement","Seulement le droit de téléphoner à son employeur","Le droit de partir quand il le souhaite"],e:"En cas d’arrestation ou de garde à vue, la personne est informée des motifs et de ses droits : garder le silence, être assistée d’un avocat, prévenir un proche.",p:29},
{th:3,sec:"3a",ctx:"Vous devez aller au tribunal mais vous n’avez pas les moyens de payer un avocat.",q:"Quelle aide pouvez-vous demander ?",o:["L’aide juridictionnelle","Le RSA","L’allocation chômage","Aucune : la justice est réservée à ceux qui peuvent payer"],e:"L’aide juridictionnelle est une aide de l’État pour les personnes qui ont peu de moyens et doivent être accompagnées par un avocat.",p:30},
{th:3,sec:"3a",ctx:"Une administration traite votre dossier de façon injuste et vous pensez être victime de discrimination.",q:"Qui pouvez-vous saisir gratuitement ?",o:["Le Défenseur des droits","Le Conseil constitutionnel","Le Président de la République directement","Le Parlement européen"],e:"Le Défenseur des droits, autorité indépendante créée en 2011, intervient en cas de litige avec une administration, de discrimination ou d’atteinte aux droits.",p:30},
{th:3,sec:"3a",ctx:"Avec d’autres habitants, vous voulez organiser une manifestation dans votre ville.",q:"Que faut-il faire avant ?",o:["La déclarer auprès de l’administration, avec le parcours et les organisateurs","Rien : manifester est libre sans aucune formalité","Obtenir l’accord de la police nationale à Paris","Payer une taxe à la mairie"],e:"Pour éviter les troubles à l’ordre public, une manifestation doit être déclarée à l’avance, en précisant notamment son parcours et ses organisateurs.",p:31},
{th:3,sec:"3a",ctx:"Votre fille de 17 ans est enceinte et souhaite une IVG.",q:"Que dit la loi ?",o:["Une femme enceinte, même mineure, peut recourir à l’IVG dans les conditions prévues par la loi","Il faut obligatoirement l’accord du père","C’est interdit avant 18 ans","C’est interdit en France"],e:"Depuis le 8 mars 2024, la liberté de recourir à l’IVG est garantie par la Constitution, y compris pour une femme mineure.",p:29},
{th:3,sec:"3a",ctx:"Un couple de vos amis veut faire appel à une mère porteuse en France.",q:"Est-ce autorisé ?",o:["Non : la gestation pour autrui (GPA) est interdite en France","Oui, si la mère porteuse est d’accord","Oui, avec l’accord du maire","Oui, depuis la loi de 2021"],e:"La loi de bioéthique de 2021 ouvre la PMA à toutes les femmes, mais la GPA reste interdite en France : un contrat de GPA est nul et servir d’intermédiaire est un délit.",p:29},
{th:3,sec:"3a",ctx:"Un collègue veut publier sur un réseau social un message appelant à la violence contre un groupe de personnes.",q:"Que lui dites-vous ?",o:["C’est interdit : les contenus qui incitent à la haine ou à la violence sont punis","C’est la liberté d’expression","C’est autorisé avec un pseudonyme","C’est permis si le compte est privé"],e:"La liberté d’expression sur les réseaux sociaux est protégée, mais les contenus qui incitent à la haine ou à la violence sont interdits.",p:26},
{th:3,sec:"3b",ctx:"Un policier vous fait signe de vous arrêter lors d’un contrôle routier.",q:"Que devez-vous faire ?",o:["Vous arrêter et respecter ses ordres : refuser d’obéir est un délit","Continuer si vous êtes pressé","Vous arrêter seulement s’il est en uniforme de gendarme","Demander d’abord l’avis d’un avocat"],e:"Le refus d’obéir à un ordre d’un policier ou d’un gendarme est un délit qui expose à une sanction pénale.",p:33},
{th:3,sec:"3b",ctx:"Cette année, vous avez eu des revenus en France mais vous pensez ne pas les déclarer.",q:"Que dit la loi ?",o:["Toute personne majeure doit déclarer chaque année l’intégralité de ses revenus","Ce n’est obligatoire que pour les Français","Ce n’est obligatoire qu’au-delà de 5 ans de résidence","On peut choisir de déclarer une année sur deux"],e:"Il est obligatoire, chaque année, pour toute personne majeure résidant en France, de déclarer ses revenus et de payer ses impôts. Une fausse déclaration est sanctionnée.",p:34},
{th:3,sec:"3b",ctx:"Votre fils, devenu français, vient d’avoir 16 ans.",q:"Quelle démarche doit-il faire ?",o:["Se faire recenser à la mairie pour la Journée défense et citoyenneté","S’inscrire au service militaire obligatoire","Demander un passeport diplomatique","Aucune démarche avant 18 ans"],e:"Dès 16 ans, les Françaises et les Français doivent se faire recenser à la mairie pour participer à la Journée défense et citoyenneté (JDC).",p:35},
{th:3,sec:"3b",ctx:"Des parents décident de ne pas inscrire à l’école leur enfant de 4 ans.",q:"Que risquent-ils ?",o:["Des poursuites : l’instruction est obligatoire dès 3 ans","Rien : l’école commence à 6 ans","Rien si l’enfant parle déjà français","Une simple lettre de rappel sans suite"],e:"La scolarité est obligatoire de 3 à 16 ans. Les parents qui ne respectent pas cette obligation s’exposent à des poursuites.",p:36},
{th:3,sec:"3b",ctx:"Votre candidat a perdu l’élection et certains proposent d’empêcher le nouveau maire de s’installer.",q:"Quelle attitude est conforme à la démocratie ?",o:["Respecter le résultat : il s’impose à tous, quelles que soient ses opinions","Bloquer la mairie jusqu’à un nouveau vote","Refuser d’obéir aux décisions du nouveau maire","Organiser un autre vote entre amis"],e:"Le respect des résultats électoraux est un principe essentiel de la démocratie et de l’État de droit.",p:34},
{th:3,sec:"3a",ctx:"Des parents envisagent de faire exciser leur fille pendant les vacances.",q:"Que dit la loi française ?",o:["C’est interdit : l’excision est une atteinte grave à l’intégrité de l’enfant, punie par la loi","C’est autorisé si c’est une tradition familiale","C’est autorisé si c’est fait à l’étranger","C’est une décision qui appartient aux parents"],e:"Toute atteinte au corps comme l’excision est interdite. L’autorité parentale s’exerce sans violence et les mutilations sont lourdement sanctionnées.",p:29},

/* ---- Thème 4 : histoire, géographie, culture ---- */
{th:4,sec:"4c",ctx:"Un ami veut visiter des monuments habituellement fermés au public.",q:"Quel événement lui conseillez-vous ?",o:["Les Journées du patrimoine, en septembre","La fête de la musique, le 21 juin","Le 1er mai","Le Tour de France, en juillet"],e:"Chaque année en septembre, les Journées du patrimoine permettent de visiter des lieux habituellement fermés au public.",p:53},
{th:4,sec:"4p",ctx:"Le 11 novembre, votre enfant vous demande pourquoi il n’y a pas école.",q:"Que lui expliquez-vous ?",o:["On commémore l’armistice de 1918 et on rend hommage aux morts pour la France","C’est la fête nationale","C’est la fin de la Seconde Guerre mondiale","C’est la journée de l’Europe"],e:"Le 11 novembre est férié pour commémorer l’armistice de 1918, la victoire, la paix, et rendre hommage à tous les morts pour la France.",p:43},

/* ---- Thème 5 : vivre dans la société française ---- */
{th:5,sec:"5a",ctx:"En 2026, vous voulez fumer une cigarette sur un banc d’un jardin public, pendant ses heures d’ouverture.",q:"Est-ce permis ?",o:["Non : depuis le 1er juillet 2025, il est interdit de fumer dans les parcs et jardins publics","Oui, on peut fumer partout dehors","Oui, si aucun enfant n’est présent","Oui, uniquement le week-end"],e:"Depuis le 1er juillet 2025, il est interdit de fumer dans les parcs, sur les plages, aux arrêts de bus et aux abords des écoles. Amende : 135 €.",p:65},
{th:5,sec:"5a",ctx:"Votre vieux réfrigérateur ne fonctionne plus.",q:"Où devez-vous le déposer ?",o:["À la déchèterie","Sur le trottoir devant chez vous","Dans la poubelle de votre immeuble","Dans un bois éloigné"],e:"Les appareils électroménagers et encombrants vont à la déchèterie. Les dépôts sauvages sont interdits et punis d’une amende.",p:66},
{th:5,sec:"5b",ctx:"Votre employeur vous propose de travailler quelques heures « au noir », sans les déclarer.",q:"Que faire ?",o:["Refuser : le travail non déclaré est interdit et vous prive de vos droits","Accepter si c’est moins de 10 heures","Accepter, c’est toléré","Accepter et ne rien dire"],e:"Un contrat de travail est obligatoire et le travail non déclaré est illégal. Il prive aussi le salarié de protection sociale.",p:71},
{th:5,sec:"5c",ctx:"Une salariée annonce sa grossesse ; peu après, son employeur veut la licencier pour ce motif.",q:"Est-ce légal ?",o:["Non : la loi interdit de licencier une salariée parce qu’elle est enceinte","Oui, si l’entreprise est petite","Oui, pendant la période d’essai seulement","Oui, avec un préavis d’un mois"],e:"Pendant la grossesse et le congé maternité, la loi garantit à la femme de conserver son emploi. En cas de litige, le conseil de prud’hommes est compétent.",p:73},
{th:5,sec:"5c",ctx:"Votre enfant de 13 ans veut créer seul un compte sur un réseau social.",q:"Que dit la loi ?",o:["La loi fixe la majorité numérique à 15 ans : avant, il lui faut l’accord d’un parent","C’est libre à tout âge","Il faut avoir 18 ans","C’est autorisé dès 10 ans"],e:"La loi du 7 juillet 2023 a fixé la majorité numérique à 15 ans pour lutter notamment contre le cyberharcèlement.",p:76},
{th:5,sec:"5a",ctx:"Vous ne trouvez pas de place pour vous garer et une place réservée aux personnes handicapées est libre.",q:"Pouvez-vous l’utiliser ?",o:["Non : elle est réservée aux titulaires de la carte « mobilité inclusion »","Oui, pour moins de 10 minutes","Oui, si vous laissez vos feux allumés","Oui, la nuit"],e:"Les places réservées sont destinées aux personnes en situation de handicap titulaires de la carte « mobilité inclusion ».",p:63},
{th:5,sec:"5a",ctx:"Le logement que vous louez est très mal isolé et l’humidité rend une pièce inutilisable.",q:"Que dit la loi ?",o:["Le propriétaire doit fournir un logement décent : sûr, bien entretenu et correctement isolé","Le locataire doit tout réparer à ses frais","Le propriétaire n’a aucune obligation après la signature","Le locataire peut arrêter de payer sans prévenir"],e:"Le propriétaire doit offrir un logement décent. Le locataire, lui, doit payer son loyer et ses charges.",p:62}
];
