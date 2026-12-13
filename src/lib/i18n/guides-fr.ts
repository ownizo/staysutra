import type { GuideText } from "@/lib/guides";

export const frGuides: Record<string, GuideText> = {
  "libro-bienvenida-airbnb": {
    title: "Que mettre dans le livre d'accueil d'un Airbnb",
    description:
      "Le voyageur ne lit pas un manuel. Il lit le réseau, le départ et les déchets. Le reste est de trop.",
    paragraphs: [
      "Un livre d'accueil n'est pas un dépliant de la ville. Le voyageur a déjà la carte sur le téléphone. Ce qu'il n'a pas, et qu'il demande à onze heures du soir, c'est le nom du réseau, l'heure de départ et quel conteneur utiliser.",
      "Cela suffit pour la première page. Le nom de la maison, en grand. En dessous, le réseau et le mot de passe, dans une taille que l'on lit debout. Un code QR ne sert à rien si le mot de passe tient sur une ligne.",
      "La deuxième page est le départ. Une heure, pas un paragraphe. Lumières, fenêtres, clés. Si la maison a une vraie règle, une, elle va ici. Dix règles ne se lisent pas.",
      "Les déchets sont à part, parce qu'en Belgique cela change d'une rue à l'autre. Jaune, gris, vert. Si le conteneur est au coin et pas à la porte, dis-le. C'est la phrase qui évite le message de huit heures du matin.",
      "Le four, la machine à laver et la climatisation n'y figurent que s'ils ne marchent pas comme ils en ont l'air. Si le bouton est le bouton, ne l'explique pas. Le livre s'écrit une fois, avec le nom de la maison, et on le laisse sur la table.",
    ],
  },
  "tarjeta-wifi": {
    title: "La carte du wifi, et où la laisser",
    description:
      "Une feuille à côté du livre. Le nom du réseau et le mot de passe, rien d'autre.",
    paragraphs: [
      "Le mot de passe dans le chat se perd. Le voyageur change de téléphone, la conversation est archivée et le soir suivant il redemande. La carte ne s'archive pas : elle est sur la table.",
      "Deux lignes suffisent. Le nom du réseau et le mot de passe. Le nom de la maison, petit, pour que la feuille ne parte pas dans un autre logement. staysutra imprime cela et rien d'autre.",
      "Laisse-la là où l'on pose la valise, pas dans un tiroir. À côté du livre, pas derrière la télévision. S'il y en a une deuxième, pas sur le frigo : elle se mouille et ne se lit plus.",
      "Ne mets pas le numéro d'urgence sur la même feuille si tu ne veux pas qu'on t'appelle pour le mot de passe. Le réseau est le réseau. Le reste, s'il le faut, est dans le livre.",
    ],
  },
  "reciclaje-huesped": {
    title: "Comment expliquer les déchets au voyageur en Belgique",
    description: "Jaune, gris et vert. Une phrase par conteneur. Le reste ne se lit pas.",
    paragraphs: [
      "Le voyageur ne connaît pas la commune. Il sait, au mieux, qu'il y a des couleurs. Si la feuille dit « trier selon le règlement local », il ne trie pas. Si elle dit « emballages dans le jaune, le reste dans le gris, le verre dans le vert », il trie.",
      "Ajoute une seule indication de lieu si le conteneur ne se voit pas depuis la porte. « Au bout de la rue, à gauche » vaut mieux qu'un plan.",
      "L'organique, l'huile et les meubles ne tiennent pas sur la carte. Si la maison en a besoin, cela va dans le livre, sur une ligne. La carte est ce que l'on regarde avec le sac à la main.",
      "Ne change pas le texte à chaque saison. Change-le si la commune change la couleur. En attendant, la même phrase sert pour chaque séjour.",
    ],
  },
  "hora-de-salida": {
    title: "L'heure de départ, écrite sur une ligne",
    description: "Avant 11 h. Lumières, fenêtres, clés. Sans un paragraphe d'adieu.",
    paragraphs: [
      "Le départ n'est pas un discours. C'est une heure. Si l'on quitte la maison à 11, le livre dit avant 11 h, et le message de la veille dit la même chose. Deux heures différentes ouvrent la discussion.",
      "Sous l'heure, trois gestes : lumières éteintes, fenêtres fermées, clés là où on les a trouvées. S'il y a une boîte à clés, son nom va ici, pas dans un message vocal.",
      "Un départ tardif s'accorde dans la réservation. Il ne se découvre pas dans le livre. Le livre ne négocie pas. Si un voyageur peut rester jusqu'à une heure, cette maison a une autre phrase, écrite avant qu'il n'arrive.",
    ],
  },
  "que-no-escribir-en-el-chat": {
    title: "Ce qu'il ne faut pas écrire dans le chat Airbnb",
    description: "Le chat n'est pas le livre. Trois messages courts, et le reste est sur la table.",
    paragraphs: [
      "Le chat se perd. Le voyageur change de téléphone, la conversation est archivée et le soir suivant il redemande le mot de passe. C'est pour cela que le réseau ne vit pas seulement dans le chat.",
      "Il faut trois textes, pas un manuel. Un pour entrer : les clés sont là où la réservation le disait, et le livre est sur la table. Un autre avec le nom du réseau et le mot de passe. Un autre, la veille, avec l'heure de départ.",
      "Ne colle pas les règles, le plan de la ville ni les heures du supermarché. Si cela tient dans le livre, inutile de le répéter dans cinq bulles. Le voyageur en lit une. Il ignore le reste.",
    ],
  },
  "libro-o-hoja": {
    title: "Le livre sur le téléphone et la feuille sur la table",
    description: "Le PDF s'ouvre sur le téléphone. La feuille reste quand le téléphone s'éteint.",
    paragraphs: [
      "Le livre arrive en PDF. Le voyageur l'ouvre sur le téléphone, en route, ou le premier soir si quelque chose ne s'allume pas. Inutile de tout imprimer.",
      "La feuille imprimée est autre chose. Elle est à côté de la valise, sans batterie et sans session dans l'application. Elle porte le réseau, le départ et les déchets. Trois feuilles, ou une si la maison est petite et que tout tient sans être serré.",
      "Ne choisis pas entre les deux. Le PDF évite de le retaper dans le chat. La feuille évite la question de onze heures, quand personne ne veut chercher un fichier.",
    ],
  },
  "cuantas-normas": {
    title: "Combien de règles tiennent dans la maison",
    description: "Une vraie règle. Le reste est du bruit et ne se lit pas.",
    paragraphs: [
      "Dix règles ont l'air sérieuses et ne se lisent pas. Le voyageur en retient une, si elle tient sur une ligne et si elle est vraie. Le silence à partir d'une certaine heure, ou pas de fumée à l'intérieur, ou la porte de rue qui se ferme seule.",
      "Ce que la réservation a déjà dit ne se répète pas comme une menace. Si les fêtes ne sont pas admises, une phrase suffit. Un paragraphe sur le respect n'ajoute rien.",
      "Si une règle ne se vérifie pas en partant, ce n'est pas une règle de la maison. C'est un souhait. Les souhaits ne vont pas dans le livre.",
    ],
  },
  "donde-dejar-las-llaves": {
    title: "Où laisser les clés",
    description: "Un endroit, le même dans la réservation, le message et le livre.",
    paragraphs: [
      "Les clés posent problème quand il y a deux versions. La réservation dit boîte, le message dit voisin, le livre dit table. Le voyageur arrive de nuit et appelle.",
      "Choisis un endroit et écris-le de la même façon aux trois endroits. Si c'est une boîte, le code va dans le message d'arrivée, pas seulement dans le livre, parce que le livre est à l'intérieur. Au départ, les clés reviennent à cet endroit, et le livre le dit sur la page du départ.",
      "Ne décris pas toute l'entrée. L'étage, la porte, et si la lumière du palier s'éteint seule. Avec cela, on entre.",
    ],
  },
  "mensaje-de-llegada": {
    title: "Le message d'arrivée",
    description:
      "Vous pouvez entrer. Les clés sont là où la réservation le disait. Le livre est sur la table.",
    paragraphs: [
      "Le message d'arrivée n'explique pas la maison. Il dit que l'on peut entrer, où sont les clés, et que le livre est sur la table. Si quelque chose ne marche pas, qu'ils écrivent. Bon repos.",
      "Ne mets pas le mot de passe ici. Il va dans le message suivant, pour qu'on puisse le copier seul, et sur la carte. Deux endroits, le même texte.",
      "Envoie-le quand la maison est prête, pas la veille si tu y es encore. Un message trop tôt, avec une maison à moitié prête, produit le premier avis.",
    ],
  },
  "mensaje-de-la-red": {
    title: "Le message avec le mot de passe",
    description: "Le nom du réseau et le mot de passe, dans une phrase que l'on peut copier.",
    paragraphs: [
      "Une phrase : le réseau de la maison s'appelle ainsi, le mot de passe est celui-ci, et il est aussi sur la carte, à côté du livre. Pas de captures d'écran. Une capture se copie mal et se lit mal la nuit.",
      "Écris le mot de passe comme il est sur le routeur, avec les majuscules qu'il a. Si tu changes une lettre pour que ce soit plus joli, le voyageur n'entre pas.",
      "Ne l'envoie pas dans trois messages différents au cours du séjour. Une fois, à l'arrivée. S'ils redemandent, la carte n'était pas là où tu l'avais dit.",
    ],
  },
  "mensaje-de-salida": {
    title: "Le message de la veille",
    description: "Demain, avant 11 h. Lumières, fenêtres, clés. Merci.",
    paragraphs: [
      "On l'envoie l'après-midi d'avant, pas à onze heures le matin même. Le voyageur a déjà fait sa valise ou a déjà un rendez-vous. L'heure doit arriver plus tôt.",
      "Le texte est court. Demain le départ est avant 11 h. Lumières éteintes, fenêtres fermées, clés sur la table, ou dans la boîte, si la boîte est l'endroit. Merci de la laisser comme vous l'avez trouvée.",
      "N'ajoute pas une liste de ménage. S'il faut défaire le lit ou sortir les déchets, c'est une phrase, et c'est la même que dans le livre. Le message rappelle. Il n'invente pas une tâche nouvelle.",
    ],
  },
  "la-contrasena": {
    title: "Comment écrire le mot de passe pour qu'il marche du premier coup",
    description: "Le même sur le routeur, dans le message et sur la carte. Sans décor.",
    paragraphs: [
      "Le mot de passe qui échoue est en général un mot de passe différent, pas un mot de passe difficile. Une majuscule là où elle n'allait pas, un zéro qui était un o, un espace à la fin glissé en copiant.",
      "Écris-le sur une ligne, seul, sans guillemets et sans point final. Le point se tape. Le guillemet se tape. Le voyageur accuse la maison.",
      "Si tu le changes, change-le aux trois endroits le même jour : le routeur, le message que tu gardes déjà, et la carte. Une vieille carte dans un tiroir, c'est celle qu'ils trouvent.",
    ],
  },
  "nombre-de-la-casa": {
    title: "Le nom de la maison, celui de la réservation",
    description:
      "Le voyageur cherche le nom qu'il a déjà vu. N'en mets pas un autre dans le livre.",
    paragraphs: [
      "Si sur Airbnb la maison s'appelle Casa Alto, le livre dit Casa Alto. Un nom nouveau, plus joli, n'aide pas quelqu'un qui arrive avec une réservation qui dit autre chose.",
      "Le nom va en grand, sur la première page et sur la feuille. Il sert à ne pas emporter la carte dans un autre logement, et à ce que le message et le livre parlent de la même maison.",
      "La ville va à côté, courte. Málaga, pas une description du quartier. Le quartier, s'il faut pour trouver la porte, va dans la phrase sur les clés.",
    ],
  },
  "aire-acondicionado": {
    title: "La climatisation, seulement si elle ne se comprend pas seule",
    description:
      "La télécommande, le mode, et l'éteindre au départ. Si le bouton est le bouton, ne l'explique pas.",
    paragraphs: [
      "La plupart des télécommandes se comprennent toutes seules. Elles n'ont pas besoin d'une page. Elles ont besoin d'une phrase quand le mode chaud et le mode froid sont cachés, ou quand l'appareil ne démarre pas si la porte du balcon est ouverte.",
      "Dis la température à laquelle la maison va bien, et qu'on l'éteint au départ. Un appareil toute la nuit avec la fenêtre ouverte, c'est la facture, et parfois la raison de l'avis.",
      "S'il y a deux appareils, dis lequel est celui de la chambre. Ne dessine pas la télécommande. Une phrase se lit. Un schéma, non.",
    ],
  },
  "calefaccion": {
    title: "Le chauffage en hiver",
    description: "Un chiffre sur le thermostat. Fenêtres fermées. Éteint au départ.",
    paragraphs: [
      "Dans un appartement du littoral, le sujet est la climatisation. Dans les Ardennes, ou en janvier à l'intérieur des terres, le sujet est le thermostat. Écris le chiffre, pas l'histoire de la chaudière.",
      "S'il met du temps à chauffer, dis-le. Dix minutes ne sont pas une panne, mais elles en ont l'air si personne ne l'a dit. Si le radiateur d'une chambre se ferme avec une vanne, cette vanne se mentionne.",
      "Au départ, on le baisse ou on l'éteint, comme la climatisation. La phrase va sur la page du départ, pas sur un papier collé avec du ruban adhésif.",
    ],
  },
  "agua-caliente": {
    title: "L'eau chaude",
    description: "S'il faut attendre, dis-le. S'il y a un bouton, dis lequel.",
    paragraphs: [
      "L'eau froide la première minute est normale dans beaucoup de maisons et ressemble à une panne. Une phrase règle cela : l'eau chaude met un moment, surtout le matin.",
      "S'il y a un chauffe-eau au gaz avec un bouton, ou un boiler qu'il ne faut pas éteindre, cela va dans le livre. Où il est, et ce qu'il ne faut pas toucher. Le reste du local technique n'intéresse personne.",
      "Ne demande pas d'ouvrir l'eau d'une façon précise si le robinet est un robinet. Écris seulement l'exception.",
    ],
  },
  "lavadora": {
    title: "La machine à laver, en trois lignes",
    description: "Le programme court, la lessive, et ce qui ne se mélange pas.",
    paragraphs: [
      "Si la machine est pour le voyageur, dis le programme qui n'abîme pas un petit lavage, et où est la lessive. S'il n'y a pas de lessive, dis-le, pour qu'on ne t'écrive pas.",
      "Si les serviettes de la maison ne se lavent pas dans le même lavage que les vêtements du voyageur, c'est une phrase. Si la machine n'est là que pour une urgence, aussi.",
      "N'explique pas tout le tiroir. Le voyageur a déjà utilisé une machine. Il n'a pas utilisé la tienne.",
    ],
  },
  "cafetera": {
    title: "La cafetière",
    description: "Capsules, italienne ou filtre. Une phrase, et où sont les capsules.",
    paragraphs: [
      "Dis quelle cafetière c'est. Une à capsules ne s'utilise pas comme une italienne, et le voyageur essaie quand même. Le type, et où sont les capsules ou le café.",
      "Si l'eau va dans un réservoir et pas dans la tasse, dis-le. C'est l'erreur du premier matin.",
      "La marque est inutile, comme l'éloge du café du quartier. Si tu veux recommander un endroit, c'est une autre phrase, à la fin, et seulement s'il est vraiment à côté.",
    ],
  },
  "silencio": {
    title: "Le silence, dans un immeuble",
    description: "À partir de quelle heure on entend tout. Une phrase, pas un sermon.",
    paragraphs: [
      "Dans un appartement belge, le voisin est de l'autre côté de la cloison. La phrase utile est l'heure : à partir de 22 h, ou de 23 h, on baisse la voix. La même heure dans le livre et dans la réservation.",
      "N'écris pas sur le respect du voisinage. Écris sur la télévision, les chaises sur le sol la nuit, et la porte de rue, qui claque parfois.",
      "Si l'immeuble a une règle affichée dans le hall, ne la copie pas en entier. L'heure suffit. Le reste est déjà dans le hall, et on ne le lit pas là non plus.",
    ],
  },
  "fumar": {
    title: "Où l'on peut fumer",
    description: "Pas à l'intérieur, ou oui sur le balcon. Le cendrier, s'il existe.",
    paragraphs: [
      "Si l'on ne fume pas à l'intérieur, dis-le sur une ligne. Si le balcon est permis, dis-le sur la même ligne. Le doute, c'est ce qui remplit le cendrier improvisé dans un verre.",
      "S'il y a un cendrier, dis où il est. S'il n'y en a pas, n'invite pas à fumer sur le balcon pour te plaindre ensuite du pot.",
      "Un avertissement légal ne sert à rien. C'est l'endroit qui compte. L'odeur dans l'avis arrive de toute façon, avec ou sans paragraphe.",
    ],
  },
  "fiestas": {
    title: "Les fêtes, en une phrase",
    description: "Elles ne tiennent pas. L'immeuble les entend. Un règlement ne sert à rien.",
    paragraphs: [
      "Si la maison n'admet pas les fêtes, la réservation devrait déjà le dire, et le livre le répète en une phrase. Ce n'est pas une liste d'interdits. C'est que l'immeuble les entend.",
      "Un grand groupe n'est pas une fête, mais à minuit cela y ressemble. Si la maison a un maximum de personnes, ce nombre va dans la réservation. Dans le livre, tout au plus, on le rappelle.",
      "Ne menace pas d'un supplément ni de la police. Si cela arrive, on le règle à ce moment-là. Le livre n'est pas un contrat de plus.",
    ],
  },
  "mascotas": {
    title: "Les animaux, seulement s'il y a quelque chose à dire",
    description:
      "S'ils ne sont pas admis, la réservation l'a déjà dit. S'ils le sont, dis où ils ne montent pas.",
    paragraphs: [
      "Si la maison n'admet pas les animaux, pas besoin d'un paragraphe dans le livre. La réservation a déjà filtré cela. Le répéter sonne comme de la méfiance et ne change pas qui arrive.",
      "S'ils sont admis, dis le concret : pas sur le lit, ou oui, et s'il y a un plaid pour le canapé. Le parc le plus proche seulement s'il est à côté et qu'il sert vraiment.",
      "Les poils et le sable de la plage se mentionnent s'ils sont le vrai problème de cette maison. S'ils ne le sont pas, n'invente pas une règle pour avoir l'air sérieux.",
    ],
  },
  "aparcamiento": {
    title: "Le parking, le dernier bout",
    description:
      "L'emplacement, la hauteur du garage, ou la rue où l'on ne peut pas s'arrêter. Pas un plan de la ville.",
    paragraphs: [
      "Le voyageur a déjà la carte. Ce qu'il n'a pas, c'est la hauteur du garage, le numéro de l'emplacement, ou que la rue d'en face est réservée aux riverains à partir de huit heures.",
      "Écris une de ces trois choses, celle qui est vraie chez toi. S'il n'y a pas d'emplacement, dis-le, et dis la rue où l'on peut laisser la voiture un moment pour descendre les valises.",
      "Un plan dessiné à la main se lit moins bien qu'une phrase. La phrase tient dans le livre et dans le message d'arrivée, si sans elle on n'entre pas.",
    ],
  },
  "como-llegar": {
    title: "Comment arriver, les cinquante derniers mètres",
    description: "La porte, la sonnette et l'étage. La carte fait le reste.",
    paragraphs: [
      "N'explique pas l'autoroute. Explique la porte : la couleur, la sonnette, l'étage, si l'entrée est par la cour et pas par la rue que nomme la carte.",
      "Le code de la porte va dans le message d'arrivée, avec les clés. Dans le livre aussi, au cas où le message se perd, mais le livre est à l'intérieur : le code de la rue doit arriver avant.",
      "Si le gps laisse le voyageur à la porte de derrière, dis-le. C'est la phrase qui évite l'appel depuis le trottoir.",
    ],
  },
  "que-dejar-en-la-mesa": {
    title: "Que laisser sur la table",
    description: "Le livre et la feuille du réseau. Pas une pile de dépliants.",
    paragraphs: [
      "La table de l'entrée, ou celle de la salle à manger, porte deux choses : le livre et la feuille du réseau. Si le départ et les déchets sont sur des feuilles à part, ils sont à côté, pas en dessous.",
      "Les dépliants de restaurants, l'aimant de la ville et quatre plans deviennent du bruit. Le voyageur ne sait pas quelle feuille compte. Une table pleine n'a pas l'air plus accueillante. Elle a l'air non lue.",
      "Ce que tu veux recommander, un endroit, tient sur une ligne à la fin du livre. Si cela ne tient pas sur une ligne, ce n'est pas si nécessaire.",
    ],
  },
  "toallas": {
    title: "Les serviettes et le linge de lit",
    description: "Où est le jeu de rechange. Ce qui ne se lave pas avec quoi.",
    paragraphs: [
      "Dis où est le jeu en plus, s'il y en a un. S'il n'y en a pas, ne le suggère pas. Le voyageur ouvre toutes les armoires et ensuite il écrit.",
      "Si les serviettes de plage ne vont pas avec les draps, c'est une phrase là où l'on parle de la machine, pas une affiche dans la salle de bain. Une affiche de plus ne se lit pas. Une phrase à l'endroit où l'on regarde déjà, si.",
      "Ne demande pas une sculpture de serviettes. Demande de les laisser dans la salle de bain, les utilisées à part des serviettes propres. Avec cela, on commence le ménage sans deviner.",
    ],
  },
  "primera-noche": {
    title: "Ce qui lâche le premier soir",
    description: "Le réseau, l'eau chaude et la porte. Le livre, c'est ces trois choses.",
    paragraphs: [
      "Le premier soir, ce ne sont pas le musée ni le restaurant qui lâchent. Ce sont le réseau, l'eau qui met du temps, et la porte que l'on ne comprend pas. Le livre qui sert est celui qui répond à cela avant qu'ils n'écrivent.",
      "Si la lumière du palier s'éteint, si la clé entre à l'envers, si l'eau chaude met du temps, chacune est une phrase. Ne les garde pas pour quand ils demandent. À ce moment-là il est tard, et c'est déjà un message.",
      "Le reste peut attendre le matin. Le livre n'a pas besoin d'être long pour couvrir la nuit.",
    ],
  },
  "comentarios": {
    title: "Ce que l'avis dit et que le livre n'a pas dit",
    description:
      "S'ils demandent les déchets, la feuille n'était pas là. S'ils demandent le réseau, le mot de passe ne se lisait pas.",
    paragraphs: [
      "Les avis répètent ce qui manquait par écrit. Le wifi était compliqué. Personne n'a expliqué les déchets. Le départ n'était pas clair. Chacune de ces phrases est une feuille qui n'était pas sur la table, ou qui était trop longue et n'a pas été lue.",
      "Ne réponds pas à l'avis avec un nouveau manuel. Corrige la phrase du livre. Le séjour suivant ne lit pas ta réponse. Il lit le livre, s'il est là.",
      "Si une plainte revient deux fois, elle est de la maison, pas du voyageur. Cette phrase entre. Les plaintes d'une seule fois, sur le matelas ou le quartier, ne se règlent pas avec plus de texte.",
    ],
  },
  "casa-rural-y-piso": {
    title: "Le gîte et l'appartement ne s'expliquent pas de la même façon",
    description:
      "L'appartement a besoin des voisins et des déchets. Le gîte, du chemin et de la chaudière.",
    paragraphs: [
      "Les trois pages servent aux deux : le réseau, le départ, les déchets. Ce qui change, c'est la phrase qui n'est pas la même. Dans l'appartement, le silence et le conteneur du coin. Dans le gîte, le chemin depuis la bifurcation et où est la chaudière.",
      "Ne copie pas un livre d'appartement dans un gîte. Le voyageur cherche les déchets dans une entrée qui n'existe pas. Ne copie pas non plus un livre de campagne au troisième étage : personne n'a besoin du puits.",
      "Le nom de la maison et la ville restent aussi grands. Ce qui change, c'est une phrase, pas la mise en page.",
    ],
  },
  "lo-que-el-libro-no-es": {
    title: "Ce que le livre n'est pas",
    description:
      "Ni l'enregistrement du logement, ni la déclaration des voyageurs, ni le contrôle de l'extincteur.",
    paragraphs: [
      "Le livre explique la maison au voyageur. Il n'inscrit pas le logement au registre touristique, il ne dépose pas la déclaration des voyageurs et il ne remplace pas le contrôle d'un extincteur. Cela ne s'écrit pas tout seul et cela ne s'automatise pas.",
      "Si tu mêles la démarche au réseau et aux déchets, le voyageur ne distingue pas ce qui est pour lui. La démarche est à toi. La table est à lui.",
      "staysutra fait le texte de la maison : le PDF, les feuilles et les messages. Le reste reste au propriétaire, avec qui de droit, en dehors de cette page.",
    ],
  },
};
