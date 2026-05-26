window.PG = {};

PG.chapters = [
{
    id: 1,
    title: "Les bases de graphisme 2D",
    icon: "📐",
    iconClass: "ch1",
    description: "Systemes de coordonnees, vecteurs 2D, produit scalaire et vectoriel, formes geometriques.",
    sections: [
        {
            id: "coord",
            title: "1. Les systemes de coordonnees",
            content: `
<p>Le <strong>graphisme 2D</strong> correspond a la generation par ordinateur d'images numeriques issues de modeles en deux dimensions : formes geometriques 2D, textes et images numeriques.</p>
<p>Il est largement utilise dans la <strong>typographie</strong> (mise en forme des caracteres), la <strong>cartographie</strong>, le <strong>dessin technique</strong> et la <strong>publicite</strong>.</p>

<h3>a. Le repere orthonorme</h3>
<p>En geometrie, tous les elements sont representes par un ensemble infini de points distincts. Chaque point est defini par un couple de coordonnees <strong>(x, y)</strong>.</p>
<p>Ces coordonnees permettent de localiser un point en se deplacant de <strong>x</strong> unites horizontalement et de <strong>y</strong> unites verticalement a partir d'un point de reference appele <strong>l'origine</strong>.</p>
<div class="definition-box">
    <div class="def-term">Coordonnees d'un point A</div>
    <strong>xA</strong> = l'abscisse de A (position horizontale)<br>
    <strong>yA</strong> = l'ordonnee de A (position verticale)
</div>

<h3>b. Coordonnees de la fenetre</h3>
<p>Dans un systeme de coordonnees cartesiennes applique a la fenetre :</p>
<ul>
    <li>L'origine <strong>(0,0)</strong> se situe en <strong>haut a gauche</strong> de l'ecran</li>
    <li>L'axe <strong>x augmente vers la droite</strong></li>
    <li>L'axe <strong>y augmente vers le bas</strong> (axe vertical inverse par rapport au repere mathematique classique)</li>
</ul>
<div class="warning-box">En programmation graphique 2D, l'axe Y est inverse par rapport aux mathematiques classiques ! L'origine est en haut a gauche, pas en bas a gauche.</div>
<p>Les coordonnees respectent : <span class="revision-formula">0 &le; x &le; w-1</span> et <span class="revision-formula">0 &le; y &le; h-1</span> ou w = largeur et h = hauteur de la fenetre. Une unite correspond generalement a un <strong>pixel</strong>.</p>
<p>On distingue deux systemes :</p>
<ul>
    <li><strong>Par rapport a la fenetre</strong> : coordonnees calculees a partir du coin superieur gauche de la zone visible</li>
    <li><strong>Par rapport au document</strong> : coordonnees calculees a partir du coin superieur gauche du document entier, meme si la page defile</li>
</ul>
<div class="note-box">Quand la page n'est pas defilée, les deux systemes coincident. Apres un defilement, les coordonnees fenetre changent, celles du document restent constantes.</div>

<h3>c. Coordonnees des textures</h3>
<p>Les coordonnees des textures sont definies dans un <strong>espace de texture</strong> et notees <strong>(s, t)</strong> ou <strong>(u, v)</strong>.</p>
<ul>
    <li>Elles sont <strong>normalisees entre 0.0 et 1.0</strong></li>
    <li>Le point <strong>(0,0)</strong> correspond au <strong>coin inferieur gauche</strong> de la texture</li>
    <li>Elles permettent de <strong>mapper</strong> (associer) une texture a un objet ou une surface</li>
</ul>
<div class="exam-box">Les coordonnees de texture vont de 0 a 1 (normalisees). U et V sont utilises car X, Y, Z sont deja pris pour l'espace 3D.</div>
`
        },
        {
            id: "vecteurs",
            title: "2. Vecteurs 2D",
            content: `
<h3>a. Le vecteur</h3>
<p>Un <strong>vecteur</strong> est un outil mathematique qui represente un deplacement entre deux points. Il possede une <strong>direction</strong> et une <strong>amplitude</strong> (longueur/magnitude).</p>
<div class="definition-box">
    <div class="def-term">Vecteur AB</div>
    Soient les points A(Xa, Ya) et B(Xb, Yb), le vecteur AB a pour coordonnees :<br>
    <span class="revision-formula">AB = [Xb - Xa, Yb - Ya]</span>
</div>
<p>Un vecteur peut representer une vitesse, une force, ou un rayon de lumiere avec une certaine intensite.</p>

<h3>b. Somme de deux vecteurs</h3>
<p>Le resultat de l'addition de deux vecteurs <strong>U[Xu, Yu]</strong> et <strong>V[Xv, Yv]</strong> est un vecteur :</p>
<p class="revision-formula">W[Xu + Xv, Yu + Yv]</p>
<p>L'oppose du vecteur U est un vecteur de meme longueur mais de direction opposee : <span class="revision-formula">-U[-Xu, -Yu]</span></p>

<h3>c. Systeme de coordonnees 2D vs 3D</h3>
<p>En <strong>2D</strong>, l'origine (0,0) est en haut a gauche, X va vers la droite, Y vers le bas.</p>
<p>En <strong>3D</strong>, on ajoute l'axe Z pour la profondeur. Il existe deux conventions :</p>
<ul>
    <li><strong>Repere de la main droite</strong> (right-handed) : utilise par OpenGL</li>
    <li><strong>Repere de la main gauche</strong> (left-handed) : utilise par DirectX</li>
</ul>
<div class="exam-box">Bien retenir la difference entre repere main droite (OpenGL) et main gauche (DirectX). La direction de l'axe Z est inversee entre les deux.</div>
`
        },
        {
            id: "magnitude",
            title: "3. Magnitude et operations vectorielles",
            content: `
<h3>d. Magnitude (norme)</h3>
<p>La <strong>norme</strong> d'un vecteur U est la longueur du deplacement du point A au point B. Elle se note <strong>||U||</strong>.</p>
<div class="definition-box">
    <div class="def-term">Formule de la magnitude</div>
    Decoule du theoreme de Pythagore :<br>
    En 2D : <span class="revision-formula">||U|| = &radic;(x&sup2; + y&sup2;)</span><br>
    En 3D : <span class="revision-formula">||U|| = &radic;(x&sup2; + y&sup2; + z&sup2;)</span>
</div>
<p><strong>Exemple :</strong> Pour un vecteur (12, 7, 5) : Magnitude = &radic;(144 + 49 + 25) = &radic;218 &asymp; 14.76</p>

<h3>e. Produit scalaire (dot product)</h3>
<p>Le <strong>produit scalaire</strong> est un outil mathematique pour etudier la relation entre deux vecteurs.</p>
<div class="definition-box">
    <div class="def-term">Formule du produit scalaire</div>
    Pour A(x,y,z) et B(x,y,z) :<br>
    <span class="revision-formula">A &middot; B = Ax*Bx + Ay*By + Az*Bz</span>
</div>
<p>Le produit scalaire est utilise pour calculer le travail d'une force : <span class="revision-formula">W = F &middot; d</span></p>
<div class="note-box">Si le produit scalaire est positif, les vecteurs vont dans la meme direction. S'il est negatif, ils vont en directions opposees. S'il est nul, ils sont perpendiculaires.</div>

<h3>f. Produit vectoriel (cross product)</h3>
<p>Le <strong>produit vectoriel</strong> de deux vecteurs A et B donne un nouveau vecteur C <strong>perpendiculaire</strong> aux deux premiers.</p>
<p class="revision-formula">A &and; B = C</p>
<p>Il est utilise pour calculer le <strong>couple (torque)</strong>, determiner les normales aux surfaces, et en physique des rotations.</p>
<div class="exam-box">Le produit vectoriel est anti-commutatif : A &times; B = -(B &times; A). La direction du resultat suit la regle de la main droite.</div>

<h3>g. Formes geometriques simples</h3>
<p>Une forme geometrique simple peut etre decrite par un objet de base : un ensemble de points, une ligne, une courbe, un plan, ou une figure plane (carre, cercle, etc.).</p>
`
        }
    ]
},
{
    id: 2,
    title: "Les bases de graphisme 3D",
    icon: "🧊",
    iconClass: "ch2",
    description: "Primitives 3D, vertices, maillages, graphe de scene, pipeline 3D.",
    sections: [
        {
            id: "intro3d",
            title: "1. Introduction a la 3D",
            content: `
<p>La <strong>3D</strong> est l'abreviation de &laquo; trois dimensions &raquo; : la <strong>longueur (axe X)</strong>, la <strong>largeur (axe Y)</strong> et la <strong>profondeur (axe Z)</strong>.</p>
<p>On dit &laquo; faire de la 3D &raquo; lorsqu'on utilise un <strong>logiciel de modelisation 3D</strong> permettant de creer, modifier et visualiser des objets dans un espace tridimensionnel.</p>
<p>La 3D est utilisee dans de nombreux domaines :</p>
<ul>
    <li><strong>Cinema</strong> : films d'animation, effets visuels (VFX)</li>
    <li><strong>Jeux video</strong> : environnements interactifs en temps reel</li>
    <li><strong>Architecture</strong> : visualisation de projets</li>
    <li><strong>Medecine</strong> : imagerie medicale, simulation</li>
    <li><strong>Realite virtuelle (VR)</strong> et <strong>realite augmentee (AR)</strong></li>
    <li><strong>Industrie</strong> et <strong>impression 3D</strong></li>
</ul>
`
        },
        {
            id: "primitives",
            title: "2. Representation des objets 3D",
            content: `
<h3>Les primitives geometriques</h3>
<p>Les primitives sont les <strong>elements de base</strong> utilises pour construire toute geometrie en 3D. Elles sont definies a partir de <strong>sommets (vertices)</strong>.</p>

<table class="comparison-table">
<tr><th>Primitive</th><th>Description</th><th>Usage</th></tr>
<tr><td><strong>Point (vertex)</strong></td><td>Position dans l'espace 3D (X,Y,Z). Pas de taille ni surface.</td><td>Element de base</td></tr>
<tr><td><strong>Ligne (edge)</strong></td><td>Segment reliant 2 points. Pas de surface.</td><td>Structure / maillage filaire</td></tr>
<tr><td><strong>Triangle</strong></td><td>Surface definie par 3 points.</td><td>Primitive universelle du GPU</td></tr>
<tr><td><strong>Quadrangle (quad)</strong></td><td>Surface de 4 points.</td><td>Modelisation (converti en 2 triangles au rendu)</td></tr>
<tr><td><strong>N-gone</strong></td><td>Polygone a 5+ cotes.</td><td>Modelisation (triangule avant rendu)</td></tr>
</table>

<div class="exam-box">Le triangle est LA primitive universelle en infographie 3D. Toute surface 3D affichee a l'ecran est composee uniquement de triangles. Raisons : toujours coplanaire, simple a calculer, optimal pour les performances.</div>

<h3>Affichage par les cartes graphiques</h3>
<p>Les <strong>GPU</strong> sont concus pour traiter des <strong>triangles</strong>. Les quads et n-gones sont automatiquement convertis en triangles par un processus appele <strong>triangulation</strong>.</p>
<p>Les quadrangles sont souvent preferes en modelisation car ils offrent :</p>
<ul>
    <li>Une meilleure <strong>lisibilite du maillage</strong></li>
    <li>Une <strong>edition plus intuitive</strong></li>
    <li>De meilleurs resultats pour <strong>l'animation et la deformation</strong></li>
</ul>

<h3>Vertices et maillages</h3>
<div class="definition-box">
    <div class="def-term">Vertex (sommet)</div>
    Point defini dans l'espace 3D par ses coordonnees (X, Y, Z). Brique fondamentale de toute geometrie 3D.
</div>
<div class="definition-box">
    <div class="def-term">Mesh (maillage)</div>
    Structure composee de vertices, d'edges et de faces qui definit la geometrie d'un objet 3D.
</div>
<p>Combinaison de vertices :</p>
<ul>
    <li>1 vertex &rarr; un <strong>point</strong></li>
    <li>2 vertices &rarr; une <strong>ligne (edge)</strong></li>
    <li>3 vertices &rarr; un <strong>triangle (face triangulaire)</strong></li>
    <li>4 vertices &rarr; un <strong>quadrangle (quad)</strong>, converti en 2 triangles au rendu</li>
</ul>
`
        },
        {
            id: "attributs",
            title: "3. Attributs des sommets",
            content: `
<p>Chaque vertex possede plusieurs <strong>attributs</strong> :</p>
<table class="comparison-table">
<tr><th>Attribut</th><th>Description</th></tr>
<tr><td><strong>Position</strong></td><td>Coordonnees (X, Y, Z) dans l'espace 3D</td></tr>
<tr><td><strong>Couleur</strong></td><td>Valeur RGBA (Rouge, Vert, Bleu, Alpha/opacite)</td></tr>
<tr><td><strong>Normale</strong></td><td>Vecteur indiquant la direction de la surface. Utilise pour l'eclairage, les ombres et les reflets</td></tr>
<tr><td><strong>UV (texture)</strong></td><td>Coordonnees permettant d'appliquer une image 2D (texture) sur la surface du maillage</td></tr>
</table>
<div class="exam-box">La normale est essentielle pour le calcul de l'eclairage. Elle determine comment la lumiere interagit avec chaque surface.</div>

<h3>Partage des vertices et Index Buffer</h3>
<p>Les vertices peuvent etre <strong>partages entre plusieurs primitives</strong> pour optimiser la memoire.</p>
<div class="definition-box">
    <div class="def-term">Vertex Buffer</div>
    Tableau des vertices stockes dans la memoire video du GPU.
</div>
<div class="definition-box">
    <div class="def-term">Index Buffer</div>
    Tableau d'entiers qui pointe vers le vertex buffer pour decrire comment assembler les primitives (triangles, etc.) sans dupliquer les vertices.
</div>
<p>Exemple : Vertex buffer = [V0, V1, V2, V3]. Index buffer triangle 1 = [0, 1, 2]. Index buffer triangle 2 = [2, 1, 3].</p>
<div class="note-box">L'index buffer permet de reutiliser les memes vertices pour plusieurs primitives, optimisant la memoire et les performances.</div>
`
        },
        {
            id: "graphe",
            title: "4. Graphe de scene",
            content: `
<div class="definition-box">
    <div class="def-term">Graphe de scene</div>
    Structure de donnees hierarchique (arbre) utilisee par la modelisation 3D, les moteurs de jeu et les applications graphiques temps reel pour organiser tous les objets d'une scene.
</div>
<p>Structure :</p>
<ul>
    <li>Represente sous forme d'un <strong>arbre (tree)</strong></li>
    <li>Chaque <strong>noeud (node)</strong> a un parent unique et plusieurs enfants</li>
    <li>Toute operation appliquee a un noeud se <strong>propage automatiquement</strong> a ses descendants</li>
</ul>
<p><strong>Exemple :</strong> Un personnage est un noeud parent. Ses bras, jambes et accessoires sont des noeuds enfants. Deplacer le personnage deplace automatiquement toutes ses parties.</p>
<div class="exam-box">Le graphe de scene permet la propagation automatique des transformations (translation, rotation, echelle) du parent vers les enfants.</div>
`
        },
        {
            id: "pipeline",
            title: "5. Pipeline 3D",
            content: `
<div class="definition-box">
    <div class="def-term">Pipeline 3D</div>
    Ensemble des etapes successives effectuees par le GPU pour transformer des donnees 3D (maillages, textures) en une image 2D affichable a l'ecran.
</div>
<h3>Etapes cles du pipeline 3D</h3>
<table class="comparison-table">
<tr><th>Etape</th><th>Description</th></tr>
<tr><td><strong>1. Primitives (Input)</strong></td><td>Source du pipeline : vertices construisant des triangles, points, lignes</td></tr>
<tr><td><strong>2. Traitement de sommet</strong></td><td>Transformation du modele, transformation de la vue (camera), transformation de la projection, transformation de la fenetre</td></tr>
<tr><td><strong>3. Rasterisation</strong></td><td>Conversion des primitives en fragments (pixels potentiels) alignes sur la grille de l'ecran</td></tr>
<tr><td><strong>4. Traitement de fragment</strong></td><td>Calcul de la couleur finale de chaque fragment : textures, lumieres, couleur RGBA</td></tr>
<tr><td><strong>5. Fusion de sortie</strong></td><td>Fragments transformes en pixels 2D affiches a l'ecran. Objets invisibles ignores.</td></tr>
</table>
<div class="definition-box">
    <div class="def-term">Definitions cles</div>
    <strong>Primitive</strong> : Forme 3D de base construite a partir de vertices<br>
    <strong>Fragment</strong> : Projection d'une primitive sur l'ecran, avec attributs (couleur, normale, texture)<br>
    <strong>Pixel</strong> : Point final sur la grille 2D de l'ecran avec couleur RGBA
</div>
<div class="exam-box">Le pipeline 3D est la chaine : Vertices &rarr; Primitives &rarr; Fragments &rarr; Processed Fragments &rarr; Pixels 2D</div>
<div class="mistake-box">Ne pas confondre fragment et pixel ! Un fragment est un pixel potentiel avec des attributs derives du vertex. Il ne devient pixel qu'apres la fusion de sortie.</div>
`
        }
    ]
},
{
    id: 3,
    title: "Techniques d'animations 2D et 3D",
    icon: "🎬",
    iconClass: "ch3",
    description: "Animation par trajectoire, capture de mouvement, images cles, animation procedurale.",
    sections: [
        {
            id: "defanim",
            title: "1. Definition de l'animation",
            content: `
<div class="definition-box">
    <div class="def-term">Animation</div>
    Technique qui consiste a creer une <strong>illusion de mouvement</strong> en affichant rapidement une succession d'images fixes (appelees <strong>images ou frames</strong>).
</div>
<p>L'animation ne se limite pas aux dessins : elle inclut les images, les objets 3D et les elements numeriques.</p>
<p>Domaines d'utilisation :</p>
<ul>
    <li><strong>Divertissement</strong> : films, dessins animes</li>
    <li><strong>Jeux video</strong></li>
    <li><strong>Ingenierie et architecture</strong></li>
    <li><strong>Education et medecine</strong></li>
</ul>
<p>L'animation par ordinateur a commence dans les annees <strong>1960</strong>, mais s'est popularisee a partir des annees <strong>1980-1990</strong>.</p>
`
        },
        {
            id: "trajectoire",
            title: "2. Animation par trajectoire",
            content: `
<div class="definition-box">
    <div class="def-term">Animation par trajectoire (Path Animation)</div>
    Technique qui consiste a faire deplacer un objet en suivant un <strong>chemin predefini</strong> appele trajectoire. Cette trajectoire peut etre une ligne droite ou une courbe complexe (spline).
</div>
<p>La trajectoire est definie par des <strong>points d'ancrage</strong> (points cles) relies par des segments droits ou des courbes.</p>
<p>Caracteristiques :</p>
<ul>
    <li>La <strong>vitesse</strong> peut etre controlee le long de la trajectoire</li>
    <li>L'<strong>orientation</strong> de l'objet peut s'adapter a la direction du chemin (rotation automatique)</li>
    <li>Utilisee pour : deplacements de cameras, animation de vehicules, mouvements d'objets</li>
</ul>
<p>Toutes les caracteristiques d'une scene peuvent varier au cours du temps : position/orientation de la camera, couleur/proprietes d'un objet, position/intensite d'une source lumineuse.</p>
`
        },
        {
            id: "mocap",
            title: "3. Animation par capture de mouvement",
            content: `
<div class="definition-box">
    <div class="def-term">Motion Capture (Capture de mouvement)</div>
    Technique qui consiste a <strong>enregistrer les mouvements d'un acteur reel</strong> afin de les appliquer a un personnage numerique, via des capteurs places sur le corps.
</div>
<h3>a) Systeme optique</h3>
<p>Utilise des <strong>cameras infrarouges</strong> pour suivre des <strong>marqueurs</strong> places sur le corps. Tres precis, largement utilise au cinema. Peut avoir des problemes d'<strong>occlusion</strong> (capteur non visible par les cameras).</p>

<h3>b) Systeme gyroscopique</h3>
<p>Utilise des capteurs contenant :</p>
<ul>
    <li><strong>Gyroscope</strong> &rarr; mesure la rotation</li>
    <li><strong>Accelerometre</strong> &rarr; mesure les mouvements (acceleration)</li>
    <li><strong>Magnetometre</strong> &rarr; aide a determiner l'orientation</li>
</ul>
<p>Pas de probleme d'occlusion, mais legerement moins precis que le systeme optique.</p>

<table class="comparison-table">
<tr><th>Aspect</th><th>Systeme optique</th><th>Systeme gyroscopique</th></tr>
<tr><td>Precision</td><td>Tres haute</td><td>Haute</td></tr>
<tr><td>Occlusion</td><td>Oui (problematique)</td><td>Non</td></tr>
<tr><td>Equipement</td><td>Cameras + marqueurs</td><td>Capteurs portables</td></tr>
<tr><td>Cout</td><td>Tres eleve</td><td>Eleve</td></tr>
</table>
<div class="exam-box">Avantages Motion Capture : rapidite, realisme, gain de temps. Limites : cout eleve, contraintes techniques, impossible de capturer des mouvements irrealistes.</div>
`
        },
        {
            id: "keyframe",
            title: "4. Animation par images cles",
            content: `
<div class="definition-box">
    <div class="def-term">Animation par images cles (Keyframe Animation)</div>
    Technique qui consiste a definir des <strong>valeurs precises de parametres</strong> (position, rotation, couleur, opacite) a des instants donnes appeles <strong>images cles</strong>. Le logiciel calcule les valeurs intermediaires par <strong>interpolation</strong>.
</div>
<p>Principe :</p>
<ol>
    <li>Fixer une premiere valeur a un instant donne (ex: couleur verte)</li>
    <li>Fixer une deuxieme valeur plus tard (ex: couleur bleue)</li>
    <li>Le logiciel genere automatiquement la transition</li>
</ol>
<p>Parametres animables : <strong>Position, Rotation, Echelle, Couleur, Opacite</strong></p>
<table class="comparison-table">
<tr><th>Critere</th><th>Keyframe</th><th>Motion Capture</th></tr>
<tr><td>Vitesse</td><td>Plus lente</td><td>Rapide</td></tr>
<tr><td>Flexibilite</td><td>Tres flexible et creative</td><td>Limitee aux mouvements reels</td></tr>
<tr><td>Mouvements irrealistes</td><td>Possibles (style cartoon)</td><td>Impossibles</td></tr>
<tr><td>Precision</td><td>Grande (synchronisation son)</td><td>Dependante de la capture</td></tr>
</table>
`
        },
        {
            id: "procedurale",
            title: "5. Animation procedurale",
            content: `
<div class="definition-box">
    <div class="def-term">Animation procedurale</div>
    Technique basee sur des <strong>algorithmes et modeles mathematiques</strong> plutot que des images cles ou des mouvements enregistres. On definit des regles physiques et l'ordinateur calcule automatiquement le mouvement.
</div>
<p>Parametres definis : <strong>masse, gravite, resistance, souplesse, comportement physique</strong>.</p>
<p>Exemples d'utilisation :</p>
<ul>
    <li><strong>Cheveux</strong> qui bougent avec le vent</li>
    <li><strong>Tissus et vetements</strong> qui suivent les mouvements du corps</li>
    <li><strong>Eau, feu, fumee et explosions</strong></li>
</ul>
<p>Ces elements sont difficiles a animer avec des images cles car ils n'ont pas de squelette, ont des mouvements tres complexes, et leur comportement depend de la physique.</p>
<div class="note-box">L'animation procedurale ne sert pas seulement a animer, mais aussi a generer des objets automatiquement (modelisation), creer des textures/environnements, et produire des mondes entiers dans les jeux video.</div>
<div class="exam-box">Avantages : tres realiste, gain de temps enorme, automatique et flexible. Limite principale : peut etre lourd a calculer (couteux en ressources).</div>
`
        }
    ]
},
{
    id: 4,
    title: "Simulation d'eclairage 3D",
    icon: "💡",
    iconClass: "ch4",
    description: "Sources de lumiere, reflexion diffuse et speculaire, modeles d'eclairage.",
    sections: [
        {
            id: "illumination",
            title: "1. Illumination des objets",
            content: `
<p>Les parametres qui determinent la couleur d'une surface en chaque point :</p>
<ul>
    <li><strong>Position et orientation</strong> des surfaces</li>
    <li><strong>Geometrie</strong> des objets de la scene</li>
    <li><strong>Proprietes physiques</strong> des materiaux utilises</li>
    <li><strong>Caracteristiques des sources lumineuses</strong> (couleurs, position)</li>
    <li>Presence de <strong>zones sombres</strong> : parties cachees de la source lumineuse</li>
    <li>Presence de <strong>textures</strong> sur les objets</li>
    <li>Les differents <strong>milieux</strong> de propagation de la lumiere</li>
</ul>
<div class="definition-box">
    <div class="def-term">Deviation d'un rayon lumineux</div>
    Un rayon lumineux peut etre devie de 2 facons :<br>
    a) Il peut etre <strong>reflechi</strong> (reflection)<br>
    b) Il peut etre <strong>refracte</strong> (refraction)
</div>
`
        },
        {
            id: "sources",
            title: "2. Les sources de lumiere",
            content: `
<p>Deux types de sources :</p>
<ul>
    <li><strong>Sources emettrices</strong> : soleil, ampoule...</li>
    <li><strong>Sources reflechissantes</strong> : un mur eclaire par une lampe de poche</li>
</ul>

<h3>a) Sources directionnelles</h3>
<p>Quand une source est <strong>tres eloignee</strong>, les rayons sont pratiquement <strong>paralleles</strong>. La direction de la lumiere est la meme pour tous les objets (ex: le <strong>soleil</strong>).</p>
<p>Caracteristiques : frappe tous les elements avec une <strong>egale intensite</strong>, la position de l'objet par rapport a la source n'a pas d'importance.</p>

<h3>b) Sources ponctuelles</h3>
<p>Source placee a une <strong>position precise</strong> qui eclaire dans <strong>toutes les directions</strong>. L'intensite <strong>s'attenue avec la distance</strong>. Exemples : ampoules, bougies.</p>

<h3>c) Source ambiante</h3>
<p>La lumiere ambiante fournit une <strong>lumiere douce et homogene</strong> de base. Un spot est une source placee a un endroit precis qui n'eclaire que dans une seule direction - seuls les objets dans le <strong>cone de lumiere</strong> sont eclaires.</p>

<table class="comparison-table">
<tr><th>Type</th><th>Direction</th><th>Attenuation</th><th>Exemple</th></tr>
<tr><td><strong>Directionnelle</strong></td><td>Parallele, uniforme</td><td>Non</td><td>Soleil</td></tr>
<tr><td><strong>Ponctuelle</strong></td><td>Toutes directions</td><td>Oui (avec distance)</td><td>Ampoule, bougie</td></tr>
<tr><td><strong>Ambiante</strong></td><td>Partout, uniforme</td><td>Non</td><td>Lumiere d'ambiance</td></tr>
<tr><td><strong>Spot</strong></td><td>Cone directionnel</td><td>Oui</td><td>Lampe torche</td></tr>
</table>
<div class="exam-box">Bien differencier source directionnelle (rayons paralleles, pas d'attenuation) et ponctuelle (depuis un point, attenuation avec distance).</div>
`
        },
        {
            id: "modeles",
            title: "3. Modeles de lumiere",
            content: `
<h3>a) Modele simple : lumiere ambiante</h3>
<p>La lumiere ambiante prend en compte la maniere complexe dont la lumiere atteint un objet. Limites : uniformite de l'illumination, aucun effet de profondeur.</p>

<h3>b) Lumiere ponctuelle</h3>
<p>Les rayons emanent d'un <strong>point unique</strong> dans toutes les directions. La luminosite varie selon la direction et la distance par rapport a la source.</p>
<p>Deux contributions provenant de la source :</p>

<div class="definition-box">
    <div class="def-term">Reflexion diffuse</div>
    Produite par une <strong>surface irreguliere</strong>. Le rayon incident est diffuse sous <strong>plusieurs angles</strong>. Elle <strong>ne produit pas</strong> d'image discernable de la source.
</div>

<div class="definition-box">
    <div class="def-term">Reflexion speculaire</div>
    Produite par une <strong>surface tres lisse</strong> (miroir, surface d'eau calme). Elle <strong>produit une tache lumineuse</strong> de meme couleur que la lumiere incidente et une image discernable.
</div>

<div class="exam-box">En presence de plusieurs sources lumineuses, les termes dus a la reflexion diffuse et a la reflexion speculaire S'ADDITIONNENT. C'est le principe du modele de Phong : Ambient + Diffuse + Speculaire = Couleur finale.</div>

<div class="mistake-box">Ne pas confondre reflexion diffuse (surface rugueuse, lumiere dispersee) et reflexion speculaire (surface lisse, tache brillante concentree).</div>
`
        }
    ]
},
{
    id: 5,
    title: "Visualisation 3D",
    icon: "🖥️",
    iconClass: "ch5",
    description: "Projection 3D vers 2D, textures, UV unwrapping, camera, rendu, rasterisation, ray tracing.",
    sections: [
        {
            id: "projection",
            title: "1. La projection",
            content: `
<div class="definition-box">
    <div class="def-term">Projection</div>
    Processus dans lequel on ramene un ensemble de points de l'espace <strong>3D</strong> dans l'espace <strong>2D</strong> tout en donnant un effet de perspective.
</div>
<p>L'image du point M est le point N, intersection entre la droite OM et la surface de projection. N est le <strong>projete</strong> de M.</p>
<p>L'enjeu est de projeter une scene 3D sur une image 2D, a l'aide d'une <strong>camera</strong> (comme un cineaste capturant le monde reel).</p>
`
        },
        {
            id: "textures",
            title: "2. Textures et UV Unwrapping",
            content: `
<p>Les textures servent a ajouter du <strong>realisme</strong> aux modeles 3D en superposant des details visuels.</p>
<div class="definition-box">
    <div class="def-term">Depliage UV (UV Unwrapping)</div>
    Technique qui consiste a projeter une image 2D sur la surface d'un modele 3D. On fait correspondre a chaque vertex un point sur la texture.<br>
    Les lettres <strong>U et V</strong> designent les axes de la texture 2D car X, Y, Z sont deja utilises pour l'espace 3D.
</div>
<p>Applications de la 3D : jeux video, effets speciaux/animation, simulateurs, industrie, visualisation scientifique, realite augmentee.</p>
`
        },
        {
            id: "camera",
            title: "3. Camera et View Frustum",
            content: `
<p>La camera est definie par :</p>
<ul>
    <li>Sa <strong>position</strong> dans l'espace 3D</li>
    <li>La position de sa <strong>cible</strong></li>
    <li>Son <strong>champ de vision (FOV - Field of View)</strong></li>
    <li>La distance minimale : <strong>near plane</strong></li>
    <li>La distance maximale : <strong>far plane</strong></li>
</ul>
<div class="definition-box">
    <div class="def-term">View Frustum</div>
    Pyramide tronquee definie par les parametres de la camera. Seuls les objets a l'interieur sont rendus.
</div>
<div class="definition-box">
    <div class="def-term">Frustum Culling</div>
    Technique d'optimisation qui consiste a n'afficher que les objets situes entre le near plane et le far plane.
</div>
<p>Le <strong>brouillard (fog)</strong> est utilise pour masquer l'apparition soudaine des objets (pop-in) et les limites techniques. Aujourd'hui aussi utilise pour creer une ambiance (mystere, peur).</p>
<div class="exam-box">Le FOV est un angle qui definit ce que le joueur voit a l'ecran. Un FOV eleve = vision large. Un FOV faible = effet de zoom.</div>
`
        },
        {
            id: "rendu",
            title: "4. Rendu 3D",
            content: `
<div class="definition-box">
    <div class="def-term">Rendu</div>
    Processus informatique calculant l'image 2D d'une scene 3D comportant des objets et des sources de lumiere, vue d'un point de vue precis (camera).
</div>
<p>Plus le rendu est realiste (reflexion, refraction, radiosite), plus le temps de calcul est long.</p>

<h3>a) Rasterisation</h3>
<p>Procede ou les objets sont representes sous forme de <strong>triangles</strong> auxquels la carte graphique fait subir des transformations geometriques pour les projeter a l'ecran.</p>
<p>C'est le procede <strong>le plus utilise pour les jeux video</strong> car il est suffisamment rapide pour le <strong>temps reel</strong>.</p>

<h3>b) Ray Tracing (lancer de rayons)</h3>
<p>Procede qui calcule le chemin parcouru par le rayon de lumiere correspondant a <strong>chaque pixel</strong> de l'image, en parcourant le chemin en sens inverse suivant les regles de la physique (reflexion, refraction).</p>
<p>Qualite superieure a la rasterisation mais beaucoup plus <strong>couteux en calcul</strong>. Utilise pour les images fixes et films d'animation.</p>

<table class="comparison-table">
<tr><th>Critere</th><th>Rasterisation</th><th>Ray Tracing</th></tr>
<tr><td>Qualite</td><td>Bonne</td><td>Excellente (photorealiste)</td></tr>
<tr><td>Vitesse</td><td>Tres rapide (temps reel)</td><td>Lent (offline)</td></tr>
<tr><td>Usage</td><td>Jeux video, VR</td><td>Films, images fixes</td></tr>
<tr><td>Parallelisme</td><td>Limite</td><td>Excellent (1 calcul/pixel)</td></tr>
</table>
<div class="exam-box">Rasterisation = rapide, temps reel, jeux video. Ray tracing = realiste, lent, films. Le ray tracing tire parti du parallelisme car chaque pixel est calcule independamment.</div>
<div class="mistake-box">La rasterisation n'est pas "moins bonne" que le ray tracing - elle est optimisee pour un usage different (temps reel vs qualite maximale).</div>
`
        }
    ]
}
];

PG.quizzes = {
1: [
    {q:"Ou se situe l'origine (0,0) dans le systeme de coordonnees d'une fenetre ?",o:["En haut a gauche","En bas a gauche","Au centre","En haut a droite"],a:0,e:"En programmation graphique 2D, l'origine se situe en haut a gauche de l'ecran, contrairement aux mathematiques classiques."},
    {q:"Dans quel sens augmente l'axe Y en coordonnees de fenetre ?",o:["Vers le haut","Vers le bas","Vers la droite","Il n'augmente pas"],a:1,e:"L'axe Y est inverse : il augmente vers le bas en coordonnees ecran."},
    {q:"Quelle est la plage des coordonnees de texture (UV) ?",o:["0 a 1 (normalisees)","0 a 255","0 a la taille de l'image","-1 a 1"],a:0,e:"Les coordonnees de texture sont normalisees entre 0.0 et 1.0."},
    {q:"Pourquoi utilise-t-on U et V pour les coordonnees de texture ?",o:["Parce que X, Y, Z sont deja utilises pour l'espace 3D","Par convention historique","Parce que U = Up et V = Vertical","Pour des raisons de performance"],a:0,e:"U et V designent les axes de la texture 2D car X, Y, Z sont reserves pour les coordonnees spatiales 3D."},
    {q:"Qu'est-ce qu'un vecteur ?",o:["Un deplacement avec direction et amplitude","Un point dans l'espace","Une coordonnee","Un angle"],a:0,e:"Un vecteur represente un deplacement entre deux points avec une direction et une amplitude (longueur)."},
    {q:"Comment calcule-t-on les coordonnees du vecteur AB ?",o:["[Xb-Xa, Yb-Ya]","[Xa+Xb, Ya+Yb]","[Xa-Xb, Ya-Yb]","[Xb*Xa, Yb*Ya]"],a:0,e:"Le vecteur AB = [Xb - Xa, Yb - Ya], on soustrait les coordonnees du point de depart."},
    {q:"Quelle est la formule de la magnitude d'un vecteur en 2D ?",o:["sqrt(x^2 + y^2)","x + y","x * y","sqrt(x + y)"],a:0,e:"La magnitude decoule du theoreme de Pythagore : racine carree de la somme des carres des composantes."},
    {q:"Que donne le produit scalaire de deux vecteurs perpendiculaires ?",o:["0","1","-1","Infini"],a:0,e:"Le produit scalaire de deux vecteurs perpendiculaires (a 90 degres) est toujours egal a 0."},
    {q:"Que produit le produit vectoriel de A et B ?",o:["Un vecteur perpendiculaire a A et B","Un scalaire","Un vecteur parallele a A","Un angle"],a:0,e:"Le produit vectoriel donne un nouveau vecteur C perpendiculaire aux deux vecteurs A et B."},
    {q:"Le produit vectoriel est-il commutatif ?",o:["Non, A x B = -(B x A)","Oui, A x B = B x A","Oui, sauf en 2D","Non, il n'est pas defini"],a:0,e:"Le produit vectoriel est anti-commutatif : A x B = -(B x A). L'ordre des operandes change le signe."},
    {q:"Quel systeme utilise DirectX pour les coordonnees 3D ?",o:["Repere main gauche (left-handed)","Repere main droite (right-handed)","Repere polaire","Aucun repere specifique"],a:0,e:"DirectX utilise le repere de la main gauche, tandis qu'OpenGL utilise le repere de la main droite."},
    {q:"Que represente la magnitude d'un vecteur ?",o:["Sa longueur","Sa direction","Son angle","Sa position"],a:0,e:"La magnitude (norme) represente la longueur du deplacement, c'est-a-dire la distance entre les deux points."},
    {q:"Dans le systeme de coordonnees fenetre, que vaut x maximum ?",o:["w - 1","w","w + 1","Infini"],a:0,e:"Les coordonnees respectent 0 <= x <= w-1, ou w est la largeur de la fenetre."},
    {q:"Quelle est la difference entre coordonnees fenetre et document ?",o:["Les coordonnees fenetre changent au scroll, pas celles du document","Elles sont toujours identiques","Les coordonnees document changent au scroll","Il n'y a pas de difference"],a:0,e:"Apres un defilement, les coordonnees fenetre changent, tandis que celles par rapport au document restent constantes."},
    {q:"Que represente le produit scalaire W = F . d ?",o:["Le travail d'une force","La vitesse","L'acceleration","La masse"],a:0,e:"Le produit scalaire d'une force F par un deplacement d donne le travail W."},
    {q:"Ou se trouve le point (0,0) en coordonnees de texture ?",o:["Au coin inferieur gauche","Au coin superieur gauche","Au centre","Au coin superieur droit"],a:0,e:"Par convention graphique, le point (0,0) correspond au coin inferieur gauche de la texture."},
    {q:"Quel est l'oppose du vecteur U[Xu, Yu] ?",o:["-U[-Xu, -Yu]","U[Yu, Xu]","U[Xu, -Yu]","U[-Xu, Yu]"],a:0,e:"L'oppose d'un vecteur a la meme longueur mais une direction opposee : on inverse les deux composantes."},
    {q:"Une unite en coordonnees de fenetre correspond generalement a :",o:["Un pixel","Un centimetre","Un point","Un pouce"],a:0,e:"En coordonnees de fenetre, une unite correspond generalement a un pixel de l'ecran."},
    {q:"Quelle est la magnitude du vecteur (3, 4) ?",o:["5","7","12","25"],a:0,e:"Magnitude = sqrt(9 + 16) = sqrt(25) = 5. C'est le triangle rectangle classique 3-4-5."},
    {q:"Le produit scalaire sert principalement a :",o:["Etudier la relation entre deux vecteurs","Trouver un vecteur perpendiculaire","Calculer l'aire d'un triangle","Normaliser un vecteur"],a:0,e:"Le produit scalaire permet d'etudier la relation angulaire entre deux vecteurs (meme direction, opposes, perpendiculaires)."}
],
2: [
    {q:"Que signifie '3D' ?",o:["Trois dimensions (longueur, largeur, profondeur)","Trois directions","Triple definition","Design tridimensionnel"],a:0,e:"3D = trois dimensions : longueur (X), largeur (Y), profondeur (Z)."},
    {q:"Quelle est la primitive universelle en infographie 3D ?",o:["Le triangle","Le quadrangle","Le cercle","Le polygone"],a:0,e:"Le triangle est LA primitive universelle car il est toujours coplanaire, simple a calculer, et optimal pour le GPU."},
    {q:"Pourquoi le triangle est-il la primitive de base du GPU ?",o:["Il est toujours coplanaire (3 points = 1 plan)","Il est le plus beau","Il utilise moins de memoire","Il est plus realiste"],a:0,e:"3 points definissent toujours un plan unique, ce qui garantit que le triangle est toujours plat (coplanaire)."},
    {q:"Qu'est-ce qu'un mesh (maillage) ?",o:["Structure de vertices, edges et faces definissant un objet 3D","Un type de texture","Un algorithme de rendu","Un format de fichier"],a:0,e:"Un maillage (mesh) est compose de vertices (sommets), edges (aretes) et faces qui definissent la geometrie d'un objet 3D."},
    {q:"Combien de vertices definissent un quadrangle ?",o:["4","3","5","6"],a:0,e:"Un quadrangle (quad) est une surface composee de 4 points/vertices."},
    {q:"Qu'est-ce que la triangulation ?",o:["Conversion automatique des polygones en triangles","Mesure d'angles","Calcul de distances","Type de texture"],a:0,e:"La triangulation est le processus qui convertit automatiquement les quads et n-gones en triangles avant le rendu GPU."},
    {q:"Qu'est-ce qu'un vertex buffer ?",o:["Tableau des vertices stockes dans la memoire du GPU","Buffer de textures","Cache de pixels","Tampon d'affichage"],a:0,e:"Le vertex buffer est un tableau contenant tous les vertices de l'objet, stocke dans la memoire video du GPU."},
    {q:"A quoi sert l'index buffer ?",o:["Reutiliser les memes vertices pour plusieurs primitives","Stocker les textures","Calculer l'eclairage","Definir les couleurs"],a:0,e:"L'index buffer permet de referencer les memes vertices plusieurs fois sans les dupliquer, optimisant la memoire."},
    {q:"Quel attribut d'un vertex est utilise pour le calcul de l'eclairage ?",o:["La normale","La couleur","La position","Les coordonnees UV"],a:0,e:"La normale est un vecteur indiquant la direction de la surface, essentiel pour calculer comment la lumiere interagit avec la surface."},
    {q:"Qu'est-ce qu'un graphe de scene ?",o:["Structure hierarchique (arbre) organisant les objets d'une scene 3D","Un diagramme de flux","Un type de texture","Un algorithme de tri"],a:0,e:"Le graphe de scene est un arbre hierarchique ou chaque noeud peut avoir un parent unique et plusieurs enfants."},
    {q:"Dans un graphe de scene, que se passe-t-il si on deplace le noeud parent ?",o:["Tous les enfants se deplacent aussi","Seul le parent bouge","Les enfants sont supprimes","Rien ne se passe"],a:0,e:"La transformation appliquee a un noeud se propage automatiquement a tous ses descendants."},
    {q:"Qu'est-ce que le pipeline 3D ?",o:["Chaine d'operations du GPU : donnees 3D vers image 2D","Un cable de connexion","Un type de modele 3D","Un format de fichier"],a:0,e:"Le pipeline 3D est l'ensemble des etapes successives pour transformer les donnees 3D en pixels 2D affichables."},
    {q:"Quelle est la premiere etape du pipeline 3D ?",o:["Traitement de sommet (vertex processing)","Rasterisation","Traitement de fragment","Fusion de sortie"],a:0,e:"La premiere etape est le traitement de sommet : transformation du modele, de la vue, de la projection, et de la fenetre."},
    {q:"Qu'est-ce qu'un fragment dans le pipeline 3D ?",o:["Un pixel potentiel avec des attributs derives du vertex","Un morceau de texture","Un type de primitive","Une erreur de rendu"],a:0,e:"Un fragment est la projection d'une primitive sur l'ecran, avec des attributs comme la couleur, la normale et la texture."},
    {q:"Quelle est la difference entre un fragment et un pixel ?",o:["Le fragment est un pixel potentiel avec des attributs supplementaires","Aucune difference","Le pixel est plus precis","Le fragment est plus petit"],a:0,e:"Le fragment devient pixel seulement apres la fusion de sortie. Il contient des attributs supplementaires (couleur, normale, texture)."},
    {q:"Qu'est-ce que RGBA ?",o:["Rouge, Vert, Bleu, Alpha (opacite)","Resolution, Geometrie, Bruit, Antialiasing","Un format de fichier","Un type de shader"],a:0,e:"RGBA = Rouge, Vert, Bleu, Alpha. Alpha represente l'opacite (transparence) du pixel."},
    {q:"Pourquoi les quads sont preferes en modelisation ?",o:["Meilleure lisibilite, edition intuitive, meilleurs resultats pour l'animation","Ils sont plus rapides a rendre","Ils utilisent moins de memoire","Le GPU les prefere"],a:0,e:"Les quads offrent une meilleure lisibilite du maillage, une edition plus intuitive, et de meilleurs resultats pour l'animation et la deformation."},
    {q:"Qu'est-ce que la rasterisation dans le pipeline ?",o:["Conversion des primitives en fragments","Calcul des ombres","Application des textures","Traitement des vertices"],a:0,e:"La rasterisation convertit les primitives (triangles) en un ensemble de fragments alignes sur la grille de pixels de l'ecran."},
    {q:"Qu'est-ce que la fusion de sortie ?",o:["Transformation des fragments en pixels 2D finaux","Melange de couleurs","Compression de donnees","Type de filtre"],a:0,e:"Lors de la fusion de sortie, les fragments sont transformes en pixels 2D sur la grille de l'ecran, et les objets non visibles sont ignores."},
    {q:"Quelles sont les 4 etapes du traitement de sommet ?",o:["Transformation modele, vue, projection, fenetre","Input, output, calcul, affichage","Lecture, ecriture, rendu, sortie","Position, couleur, normale, UV"],a:0,e:"Les 4 etapes sont : transformation du modele, de la vue (camera), de la projection (perspective), et de la fenetre."}
],
3: [
    {q:"Qu'est-ce que l'animation ?",o:["Illusion de mouvement par succession rapide d'images fixes","Dessin en mouvement","Type de modelisation 3D","Technique de rendu"],a:0,e:"L'animation cree une illusion de mouvement en affichant rapidement une succession d'images fixes (frames)."},
    {q:"Quand l'animation par ordinateur s'est-elle popularisee ?",o:["Annees 1980-1990","Annees 1950","Annees 2000","Annees 1970"],a:0,e:"L'animation par ordinateur a commence dans les annees 1960 mais s'est popularisee dans les annees 1980-1990."},
    {q:"Qu'est-ce que l'animation par trajectoire (Path Animation) ?",o:["Deplacement d'un objet le long d'un chemin predefini","Animation image par image","Capture de mouvements reels","Animation basee sur la physique"],a:0,e:"L'animation par trajectoire fait deplacer un objet en suivant un chemin predefini (ligne droite ou courbe/spline)."},
    {q:"Comment est definie une trajectoire ?",o:["Par des points d'ancrage relies par des segments ou des courbes","Par un seul point","Par une equation","Par un angle fixe"],a:0,e:"Une trajectoire est definie par des points d'ancrage (points cles) relies par des segments droits ou des courbes (splines)."},
    {q:"Qu'est-ce que la Motion Capture ?",o:["Enregistrement des mouvements d'un acteur reel pour un personnage numerique","Animation manuelle","Type de camera","Logiciel de montage"],a:0,e:"La Motion Capture enregistre les mouvements d'un acteur reel via des capteurs pour les appliquer a un personnage numerique."},
    {q:"Quel probleme est specifique au systeme optique de capture ?",o:["L'occlusion (capteur non visible par les cameras)","Le bruit audio","La latence reseau","La resolution d'ecran"],a:0,e:"L'occlusion survient quand un marqueur n'est plus visible par les cameras, ce qui perturbe le suivi."},
    {q:"Que contient un capteur gyroscopique ?",o:["Gyroscope, accelerometre, parfois magnetometre","Camera et microphone","GPS et boussole","Laser et detecteur"],a:0,e:"Chaque capteur contient un gyroscope (rotation), un accelerometre (mouvement) et parfois un magnetometre (orientation)."},
    {q:"Qu'est-ce que l'interpolation dans l'animation par images cles ?",o:["Calcul automatique des valeurs intermediaires entre deux images cles","Type de compression","Methode de rendu","Format d'image"],a:0,e:"L'interpolation est le processus par lequel le logiciel calcule automatiquement les transitions entre les images cles."},
    {q:"Quel parametre NE peut PAS etre anime par images cles ?",o:["Le poids de l'objet dans le monde reel","La position","La rotation","La couleur"],a:0,e:"L'animation par images cles peut animer position, rotation, echelle, couleur, opacite - mais pas les proprietes physiques reelles."},
    {q:"Quel avantage a le keyframe sur la motion capture ?",o:["Permet de creer des mouvements impossibles/exageres","Plus rapide","Moins cher","Plus realiste"],a:0,e:"Le keyframe permet une grande flexibilite creative : mouvements impossibles, style cartoon, synchronisation precise."},
    {q:"Qu'est-ce que l'animation procedurale ?",o:["Animation basee sur des algorithmes et modeles mathematiques","Animation image par image","Capture de mouvement","Dessin anime traditionnel"],a:0,e:"L'animation procedurale utilise des regles physiques et algorithmes pour que l'ordinateur calcule automatiquement le mouvement."},
    {q:"Quel element est particulierement adapte a l'animation procedurale ?",o:["Cheveux, tissus, eau, feu, fumee","Personnages humains","Texte","Interfaces utilisateur"],a:0,e:"Ces elements n'ont pas de squelette et ont des mouvements complexes dependant de la physique."},
    {q:"Pourquoi l'eau est-elle difficile a animer avec des images cles ?",o:["Elle n'a pas de squelette et son comportement depend de la physique","Elle est transparente","Elle est bleue","Elle coule"],a:0,e:"L'eau a des mouvements tres complexes, pas de squelette, et son comportement depend entierement de la physique."},
    {q:"Quel est le principal inconvenient de l'animation procedurale ?",o:["Peut etre lourd a calculer","Pas realiste","Trop simple","Incompatible avec les jeux video"],a:0,e:"Les calculs physiques complexes peuvent etre tres couteux en ressources de calcul."},
    {q:"L'animation procedurale peut aussi servir a :",o:["Generer des objets, textures et mondes automatiquement","Uniquement animer des personnages","Compresser des videos","Editer du texte"],a:0,e:"Elle ne sert pas seulement a animer mais aussi a generer des objets (modelisation), creer des textures/environnements, et produire des mondes entiers."},
    {q:"Quelle technique d'animation est la plus rapide a realiser ?",o:["Motion Capture","Keyframe Animation","Animation procedurale","Animation traditionnelle"],a:0,e:"La Motion Capture est la plus rapide car elle enregistre directement les mouvements reels d'un acteur."},
    {q:"Qu'est-ce qu'un spline dans le contexte de l'animation par trajectoire ?",o:["Une courbe mathematique definie par des points de controle","Un type de capteur","Un format de fichier","Un outil de dessin"],a:0,e:"Un spline est une courbe lisse passant par ou pres de points de controle, utilisee pour definir des trajectoires fluides."},
    {q:"Quelle technique permet la synchronisation precise avec un son ?",o:["Animation par images cles","Motion Capture","Animation procedurale","Animation par trajectoire"],a:0,e:"Le keyframe offre une grande precision temporelle, ideal pour synchroniser avec un son ou un evenement."},
    {q:"Quel systeme de capture de mouvement n'a PAS de probleme d'occlusion ?",o:["Systeme gyroscopique","Systeme optique","Les deux en ont","Aucun des deux"],a:0,e:"Le systeme gyroscopique ne depend pas de cameras, donc il n'y a pas de probleme d'occlusion."},
    {q:"L'animation par trajectoire est souvent utilisee pour :",o:["Deplacements de cameras et vehicules","Expressions faciales","Simulation de fluides","Eclairage dynamique"],a:0,e:"Elle est couramment utilisee pour les deplacements de cameras, l'animation de vehicules et les mouvements d'objets dans les scenes."}
],
4: [
    {q:"De combien de facons un rayon lumineux peut-il etre devie ?",o:["2 : reflexion et refraction","1 : reflexion","3 : reflexion, refraction, diffraction","4"],a:0,e:"Un rayon lumineux peut etre reflechi ou refracte."},
    {q:"Qu'est-ce qu'une source directionnelle ?",o:["Source tres eloignee avec rayons paralleles","Source placee a un point precis","Lumiere de fond homogene","Spot directionnel"],a:0,e:"Quand une source est tres eloignee (ex: soleil), les rayons arrivent tous dans la meme direction, comme des paralleles."},
    {q:"Quel est un exemple typique de source directionnelle ?",o:["Le soleil","Une ampoule","Une bougie","Un ecran"],a:0,e:"Le soleil est l'exemple classique : il est si eloigne que ses rayons sont consideres comme paralleles."},
    {q:"Comment s'attenue la lumiere d'une source ponctuelle ?",o:["Avec la distance a la source","Avec le temps","Elle ne s'attenue pas","Avec l'angle"],a:0,e:"L'intensite des rayons d'une source ponctuelle diminue avec la distance a la source."},
    {q:"Qu'est-ce que la reflexion diffuse ?",o:["Reflexion sur surface irreguliere, diffusee sous plusieurs angles","Reflexion sur miroir","Reflexion totale","Absence de reflexion"],a:0,e:"La reflexion diffuse est produite par une surface irreguliere qui diffuse la lumiere sous plusieurs angles."},
    {q:"Qu'est-ce que la reflexion speculaire ?",o:["Reflexion sur surface lisse produisant une tache lumineuse","Reflexion sur surface rugueuse","Absorption de lumiere","Diffusion complete"],a:0,e:"La reflexion speculaire est produite par une surface tres lisse (miroir) et cree une tache brillante de la couleur de la lumiere incidente."},
    {q:"Que se passe-t-il avec plusieurs sources lumineuses ?",o:["Les reflexions diffuse et speculaire s'additionnent","Seule la plus forte compte","Elles s'annulent","La scene devient noire"],a:0,e:"En presence de plusieurs sources, les contributions diffuse et speculaire de chaque source s'additionnent."},
    {q:"Quel modele combine ambiante + diffuse + speculaire ?",o:["Le modele de Phong","Le modele de Lambert","Le modele de Newton","Le modele de Fresnel"],a:0,e:"Le modele de Phong combine les trois composantes : ambiante + diffuse + speculaire pour calculer la couleur finale."},
    {q:"La lumiere ambiante produit-elle des effets de profondeur ?",o:["Non, elle est uniforme","Oui, toujours","Seulement en 3D","Selon la distance"],a:0,e:"La lumiere ambiante est uniforme, elle ne produit aucun effet de profondeur ou de relief."},
    {q:"Qu'est-ce qu'un spot lumineux ?",o:["Source a position precise eclairant dans un cone directionnel","Source omnidirectionnelle","Lumiere ambiante","Reflexion de lumiere"],a:0,e:"Un spot est une source placee a un endroit precis qui n'eclaire que dans une seule direction, dans un cone de lumiere."},
    {q:"La reflexion diffuse produit-elle une image discernable ?",o:["Non","Oui","Parfois","Seulement en couleur"],a:0,e:"La reflexion diffuse ne produit PAS d'image discernable car la lumiere est dispersee sous plusieurs angles."},
    {q:"La reflexion speculaire produit une tache de quelle couleur ?",o:["De la meme couleur que la lumiere incidente","De la couleur de l'objet","Toujours blanche","Toujours noire"],a:0,e:"La reflexion speculaire produit une tache lumineuse de la meme couleur que la lumiere incidente."},
    {q:"Quel type de surface produit une reflexion speculaire ?",o:["Surface tres lisse (miroir, eau calme)","Surface rugueuse","Surface mate","Toute surface"],a:0,e:"La reflexion speculaire est produite par des surfaces tres lisses comme un miroir ou une surface d'eau calme."},
    {q:"Qu'est-ce qui N'influence PAS la couleur d'une surface ?",o:["Le nom de l'objet dans le logiciel","La position des surfaces","Les proprietes des materiaux","Les sources lumineuses"],a:0,e:"Le nom de l'objet est juste un identifiant, il n'a aucune influence sur l'eclairage ou la couleur."},
    {q:"Une source ponctuelle eclaire dans :",o:["Toutes les directions","Une seule direction","Deux directions","De facon alternee"],a:0,e:"Une source ponctuelle emet de la lumiere dans toutes les directions depuis un point precis."},
    {q:"L'intensite d'une source directionnelle varie-t-elle avec la position de l'objet ?",o:["Non, elle est constante pour tous les objets","Oui, elle diminue","Oui, elle augmente","Seulement en 3D"],a:0,e:"Puisque les rayons sont paralleles, la direction et l'intensite sont les memes pour tous les objets de la scene."},
    {q:"Qu'est-ce que la refraction ?",o:["Deviation d'un rayon en changeant de milieu","Reflexion sur un miroir","Absorption de lumiere","Diffusion de lumiere"],a:0,e:"La refraction est la deviation d'un rayon lumineux lorsqu'il passe d'un milieu a un autre (ex: air vers eau)."},
    {q:"Les proprietes physiques des materiaux influencent-elles l'eclairage ?",o:["Oui","Non","Seulement la couleur","Seulement en 2D"],a:0,e:"Les proprietes physiques des materiaux (rugosite, brillance, transparence) sont essentielles pour le calcul de l'eclairage."},
    {q:"La lumiere ambiante est souvent combinee avec :",o:["Tous les autres types de lumieres","Aucune autre lumiere","Seulement la diffuse","Seulement la speculaire"],a:0,e:"La lumiere ambiante sert de base et peut etre completee par tous les autres types de lumieres."},
    {q:"Qu'est-ce qui differencie principalement la reflexion diffuse de la speculaire ?",o:["La rugosite de la surface","La couleur de la lumiere","La distance de la source","La taille de l'objet"],a:0,e:"La rugosite de la surface determine le type de reflexion : surface irreguliere = diffuse, surface lisse = speculaire."}
],
5: [
    {q:"Qu'est-ce que la projection en 3D ?",o:["Ramener des points 3D dans l'espace 2D","Agrandir un objet","Tourner un objet","Deplacer un objet"],a:0,e:"La projection est le processus de transformation des coordonnees 3D en coordonnees 2D pour l'affichage a l'ecran."},
    {q:"Qu'est-ce que l'UV Unwrapping ?",o:["Depliage d'un modele 3D pour appliquer une texture 2D","Type d'animation","Format de fichier","Technique d'eclairage"],a:0,e:"L'UV Unwrapping fait correspondre a chaque vertex un point sur la texture 2D en 'depliant' le modele 3D."},
    {q:"Que definit le FOV (Field of View) ?",o:["L'angle de ce que le joueur peut voir a l'ecran","La resolution de l'ecran","La distance de rendu","Le nombre de polygones"],a:0,e:"Le FOV est un angle qui determine la zone visible par le joueur. Un grand FOV = vision large, petit FOV = effet de zoom."},
    {q:"Qu'est-ce que le View Frustum ?",o:["La pyramide tronquee definissant le volume visible par la camera","Un type de texture","Un format de rendu","Un algorithme de tri"],a:0,e:"Le View Frustum est la pyramide tronquee entre le near plane et le far plane, definissant ce que la camera peut voir."},
    {q:"A quoi sert le Frustum Culling ?",o:["N'afficher que les objets dans le View Frustum (optimisation)","Ameliorer les textures","Calculer l'eclairage","Compresser les images"],a:0,e:"Le Frustum Culling optimise les performances en n'affichant que les objets situes entre le near plane et le far plane."},
    {q:"Pourquoi utilise-t-on du brouillard (fog) dans les jeux video ?",o:["Masquer le pop-in et creer une ambiance","Ameliorer la resolution","Augmenter le nombre de polygones","Reduire la taille du jeu"],a:0,e:"Le fog masque l'apparition soudaine des objets (pop-in) au loin et cree des ambiances (mystere, profondeur)."},
    {q:"Qu'est-ce que le rendu ?",o:["Calcul de l'image 2D d'une scene 3D","Un type de texture","Le processus de modelisation","L'enregistrement d'une animation"],a:0,e:"Le rendu est le processus informatique calculant l'image 2D finale d'une scene 3D avec objets et lumieres."},
    {q:"Quelle methode de rendu est la plus utilisee pour les jeux video ?",o:["La rasterisation","Le ray tracing","La radiosity","Le path tracing"],a:0,e:"La rasterisation est le procede le plus utilise car suffisamment rapide pour le temps reel des jeux video."},
    {q:"Qu'est-ce que le ray tracing ?",o:["Calcul du chemin lumineux pour chaque pixel en sens inverse","Type de texture","Format d'image","Algorithme de compression"],a:0,e:"Le ray tracing calcule le chemin parcouru par le rayon de lumiere correspondant a chaque pixel, en suivant les lois de la physique."},
    {q:"La rasterisation represente les objets sous forme de :",o:["Triangles","Cercles","Points","Voxels"],a:0,e:"La rasterisation represente les objets sous forme de triangles auxquels la carte graphique fait subir des transformations geometriques."},
    {q:"Le ray tracing tire parti de :",o:["Le parallelisme (un calcul independant par pixel)","Le traitement sequentiel","Un seul coeur CPU","La memoire cache"],a:0,e:"Comme chaque pixel est calcule independamment, le ray tracing beneficie grandement du parallelisme."},
    {q:"Qu'est-ce que le near plane ?",o:["La distance minimale de la camera","La distance maximale de la camera","Le plan de l'ecran","Le fond de la scene"],a:0,e:"Le near plane definit la distance minimale a partir de laquelle les objets sont visibles par la camera."},
    {q:"Qu'est-ce que le pop-in ?",o:["Apparition soudaine d'objets au loin","Un type de texture","Un bug graphique permanent","Un effet special"],a:0,e:"Le pop-in est l'apparition soudaine d'un objet qui entre dans le view frustum (etait au-dela du far plane)."},
    {q:"Un moteur 3D cree des images a partir de :",o:["Coordonnees tridimensionnelles","Photos reelles","Texte","Audio"],a:0,e:"Un moteur 3D est un composant logiciel qui cree des images matricielles a partir de coordonnees 3D."},
    {q:"Quelle methode de rendu produit les images les plus realistes ?",o:["Le ray tracing","La rasterisation","Le rendu filaire","Le flat shading"],a:0,e:"Le ray tracing produit des images de qualite superieure (photorealisme) car il suit les lois physiques de la lumiere."},
    {q:"Quel est l'inconvenient principal du ray tracing ?",o:["Tres couteux en temps de calcul","Mauvaise qualite","Incompatible avec les GPU","Ne supporte pas les textures"],a:0,e:"Les calculs complexes du ray tracing necessitent beaucoup de temps et de puissance, rendant le temps reel difficile."},
    {q:"La camera 3D a combien de parametres principaux ?",o:["5 (position, cible, FOV, near plane, far plane)","3","2","7"],a:0,e:"La camera est definie par sa position, la position de sa cible, le FOV, le near plane et le far plane."},
    {q:"Le fog est aujourd'hui aussi utilise pour :",o:["Creer une ambiance et simuler des effets realistes","Uniquement cacher les limites techniques","Ameliorer les performances du CPU","Reduire la resolution"],a:0,e:"Le fog est aussi utilise pour creer des ambiances (mystere, peur), simuler brume/poussiere/fumee, et ameliorer la profondeur."},
    {q:"Qu'est-ce que la rasterisation convertit ?",o:["Des triangles 3D en pixels 2D","Des pixels en triangles","Des textures en couleurs","Du son en image"],a:0,e:"La rasterisation convertit les triangles 3D en ensembles de pixels 2D sur l'ecran."},
    {q:"Que fait le ray tracing en sens inverse ?",o:["Il part de la camera vers la scene (au lieu de la lumiere vers l'oeil)","Il inverse les couleurs","Il retourne l'image","Il supprime les textures"],a:0,e:"Au lieu de simuler la lumiere depuis sa source, le ray tracing trace les rayons en sens inverse, de la camera vers la scene."}
]
};

PG.flashcards = [
    {ch:1,front:"Repere orthonorme",back:"Systeme de coordonnees avec deux axes perpendiculaires (X horizontal, Y vertical) et une origine (0,0)."},
    {ch:1,front:"Coordonnees de fenetre",back:"Origine en haut a gauche. X augmente vers la droite, Y augmente vers le BAS. Plage : 0 a w-1, 0 a h-1."},
    {ch:1,front:"Coordonnees de texture (UV)",back:"Normalisees entre 0 et 1. U et V (au lieu de X,Y) car X,Y,Z sont reserves pour l'espace 3D."},
    {ch:1,front:"Vecteur",back:"Deplacement entre deux points avec direction et amplitude. AB = [Xb-Xa, Yb-Ya]."},
    {ch:1,front:"Magnitude (norme)",back:"Longueur d'un vecteur. En 2D : ||U|| = sqrt(x^2 + y^2). Decoule du theoreme de Pythagore."},
    {ch:1,front:"Produit scalaire (dot product)",back:"A.B = Ax*Bx + Ay*By + Az*Bz. Resultat = 0 si perpendiculaires, > 0 si meme direction, < 0 si opposes."},
    {ch:1,front:"Produit vectoriel (cross product)",back:"A x B = C, perpendiculaire a A et B. Anti-commutatif : A x B = -(B x A). Regle de la main droite."},
    {ch:2,front:"Primitive 3D",back:"Element de base pour construire la geometrie 3D : point, ligne, triangle, quad, n-gone."},
    {ch:2,front:"Triangle en infographie",back:"Primitive UNIVERSELLE du GPU. Toujours coplanaire (3 points = 1 plan), simple a calculer, optimal pour le temps reel."},
    {ch:2,front:"Mesh (maillage)",back:"Structure composee de vertices (sommets), edges (aretes) et faces qui definit la geometrie d'un objet 3D."},
    {ch:2,front:"Vertex (sommet)",back:"Point dans l'espace 3D (X,Y,Z). Attributs : position, couleur RGBA, normale, coordonnees UV."},
    {ch:2,front:"Normale",back:"Vecteur indiquant la direction de la surface. Essentiel pour le calcul de l'eclairage, des ombres et des reflets."},
    {ch:2,front:"Index Buffer",back:"Tableau d'indices pointant vers le vertex buffer pour reutiliser les memes vertices dans plusieurs primitives. Optimise la memoire."},
    {ch:2,front:"Graphe de scene",back:"Arbre hierarchique organisant les objets 3D. Transformations du parent propagees automatiquement aux enfants."},
    {ch:2,front:"Pipeline 3D",back:"Vertices -> Primitives -> Fragments -> Processed Fragments -> Pixels 2D. Chaine d'operations du GPU."},
    {ch:2,front:"Fragment vs Pixel",back:"Fragment = pixel POTENTIEL avec attributs (couleur, normale, texture). Devient pixel apres la fusion de sortie."},
    {ch:3,front:"Animation",back:"Illusion de mouvement par succession rapide d'images fixes (frames). Popularisee dans les annees 1980-1990."},
    {ch:3,front:"Path Animation (trajectoire)",back:"Objet se deplace le long d'un chemin predefini (spline). Vitesse et orientation controlables."},
    {ch:3,front:"Motion Capture",back:"Enregistrement de mouvements reels d'un acteur via capteurs. Rapide et realiste mais cout eleve."},
    {ch:3,front:"Systeme optique vs gyroscopique",back:"Optique : cameras IR + marqueurs, tres precis, probleme d'occlusion. Gyroscopique : capteurs portables, pas d'occlusion, moins precis."},
    {ch:3,front:"Keyframe Animation",back:"Definition de valeurs (position, rotation, couleur...) a des instants cles. Le logiciel interpole entre les cles."},
    {ch:3,front:"Interpolation",back:"Calcul automatique des valeurs intermediaires entre deux images cles pour creer une transition fluide."},
    {ch:3,front:"Animation procedurale",back:"Basee sur algorithmes/physique (masse, gravite, resistance). Ideale pour cheveux, eau, feu, tissus."},
    {ch:4,front:"Reflexion vs Refraction",back:"Reflexion : rayon renvoye par la surface. Refraction : rayon devie en changeant de milieu."},
    {ch:4,front:"Source directionnelle",back:"Source tres eloignee, rayons paralleles, intensite egale partout. Exemple : soleil."},
    {ch:4,front:"Source ponctuelle",back:"Source a position precise, eclaire dans toutes les directions, intensite diminue avec la distance. Ex : ampoule."},
    {ch:4,front:"Reflexion diffuse",back:"Surface irreguliere, lumiere dispersee sous plusieurs angles. Pas d'image discernable de la source."},
    {ch:4,front:"Reflexion speculaire",back:"Surface tres lisse, produit une tache brillante de la couleur de la lumiere incidente. Image discernable."},
    {ch:4,front:"Modele de Phong",back:"Couleur finale = Ambiante + Diffuse + Speculaire. Les contributions s'additionnent pour chaque source."},
    {ch:5,front:"Projection 3D->2D",back:"Processus ramenant les points 3D dans l'espace 2D avec effet de perspective, via une camera."},
    {ch:5,front:"UV Unwrapping",back:"Depliage d'un modele 3D pour appliquer une texture 2D. U,V = axes de la texture (X,Y,Z deja pris)."},
    {ch:5,front:"FOV (Field of View)",back:"Angle definissant ce que le joueur voit. Grand FOV = vision large. Petit FOV = zoom."},
    {ch:5,front:"View Frustum",back:"Pyramide tronquee entre near plane et far plane. Seuls les objets a l'interieur sont rendus (frustum culling)."},
    {ch:5,front:"Rasterisation",back:"Objets en triangles -> transformations geometriques -> projection -> pixels. Rapide, temps reel, jeux video."},
    {ch:5,front:"Ray Tracing",back:"Calcul du chemin lumineux par pixel en sens inverse. Photorealiste mais tres couteux en calcul. Films et images fixes."}
];

PG.exercises = {
1: [
    {title:"Coordonnees d'un vecteur",difficulty:"easy",statement:"Soient les points A(3, 7) et B(10, 2). Calculez les coordonnees du vecteur AB, puis calculez sa magnitude.",solution:"Vecteur AB = [Xb-Xa, Yb-Ya] = [10-3, 2-7] = [7, -5]\n\nMagnitude = sqrt(7^2 + (-5)^2) = sqrt(49 + 25) = sqrt(74) ≈ 8.60"},
    {title:"Somme de vecteurs",difficulty:"easy",statement:"Soient U[4, 3] et V[-2, 5]. Calculez W = U + V et la magnitude de W.",solution:"W = [4+(-2), 3+5] = [2, 8]\n\nMagnitude = sqrt(2^2 + 8^2) = sqrt(4+64) = sqrt(68) ≈ 8.25"},
    {title:"Produit scalaire",difficulty:"medium",statement:"Calculez le produit scalaire de A(2, 3, 1) et B(4, -1, 2). Les vecteurs sont-ils perpendiculaires ?",solution:"A.B = 2*4 + 3*(-1) + 1*2 = 8 - 3 + 2 = 7\n\nLe produit scalaire vaut 7 (≠ 0), donc les vecteurs ne sont PAS perpendiculaires.\nIls vont globalement dans la meme direction (produit > 0)."},
    {title:"Coordonnees de texture",difficulty:"medium",statement:"Une texture de 512x512 pixels. Un point de la texture est au pixel (256, 128). Quelles sont ses coordonnees UV normalisees ?",solution:"U = 256 / 512 = 0.5\nV = 128 / 512 = 0.25\n\nCoordonnes UV = (0.5, 0.25)"},
    {title:"Conversion de reperes",difficulty:"hard",statement:"Un point P se trouve a la position (150, 300) en coordonnees de fenetre. La page a ete scrollee de 200px vers le bas. Quelles sont les coordonnees du point par rapport au document ?",solution:"Coordonnees document = coordonnees fenetre + scroll\nX_doc = 150 (le scroll est vertical, X ne change pas)\nY_doc = 300 + 200 = 500\n\nCoordonnees document : (150, 500)"},
    {title:"Magnitude en 3D",difficulty:"medium",statement:"Calculez la magnitude du vecteur V(6, 8, 0) puis du vecteur W(1, 2, 2).",solution:"||V|| = sqrt(36 + 64 + 0) = sqrt(100) = 10\n||W|| = sqrt(1 + 4 + 4) = sqrt(9) = 3"}
],
2: [
    {title:"Decomposition en triangles",difficulty:"easy",statement:"Un cube a 6 faces carrees. Combien de triangles faut-il pour representer un cube en rendu 3D ?",solution:"Chaque face carree (quad) est decomposee en 2 triangles.\n6 faces × 2 triangles = 12 triangles au total."},
    {title:"Vertex et Index Buffer",difficulty:"medium",statement:"Un carre est defini par 4 vertices : V0(0,0), V1(1,0), V2(1,1), V3(0,1). Ecrivez le vertex buffer et les index buffers pour 2 triangles couvrant le carre.",solution:"Vertex buffer : [V0(0,0), V1(1,0), V2(1,1), V3(0,1)]\n\nTriangle 1 : indices [0, 1, 2] (V0-V1-V2)\nTriangle 2 : indices [0, 2, 3] (V0-V2-V3)\n\nOn reutilise V0 et V2 grace a l'index buffer !"},
    {title:"Graphe de scene",difficulty:"medium",statement:"Dessinez un graphe de scene pour une voiture avec : chassis, 4 roues, 2 phares. Si on deplace le chassis de (10, 0, 0), que se passe-t-il ?",solution:"Racine -> Chassis\n  Chassis -> Roue_AV_G, Roue_AV_D, Roue_AR_G, Roue_AR_D\n  Chassis -> Phare_G, Phare_D\n\nSi on deplace le chassis de (10,0,0), TOUS les enfants (roues + phares) se deplacent aussi de (10,0,0) car les transformations se propagent du parent vers les enfants."},
    {title:"Pipeline 3D - Ordonner",difficulty:"hard",statement:"Remettez dans l'ordre les etapes du pipeline 3D : Fusion de sortie, Rasterisation, Traitement de fragment, Traitement de sommet, Input (primitives).",solution:"1. Input (primitives/vertices)\n2. Traitement de sommet (vertex processing)\n3. Rasterisation\n4. Traitement de fragment (fragment processing)\n5. Fusion de sortie (output merging)\n\nVertices → Primitives → Fragments → Processed Fragments → Pixels 2D"},
    {title:"Attributs de vertex",difficulty:"easy",statement:"Listez les 4 attributs principaux d'un vertex en 3D et expliquez brievement leur role.",solution:"1. Position (X,Y,Z) : situe le sommet dans l'espace 3D\n2. Couleur (RGBA) : Rouge, Vert, Bleu, Alpha (opacite)\n3. Normale : vecteur de direction de la surface, pour l'eclairage\n4. Coordonnees UV : permet d'appliquer une texture 2D sur la surface"}
],
3: [
    {title:"Comparer les techniques d'animation",difficulty:"easy",statement:"Completez un tableau comparant : Animation par trajectoire, Motion Capture, Keyframe, Animation procedurale. Criteres : vitesse de creation, realisme, flexibilite.",solution:"Trajectoire : Vitesse = moyenne, Realisme = bon, Flexibilite = bonne\nMotion Capture : Vitesse = rapide, Realisme = tres eleve, Flexibilite = limitee\nKeyframe : Vitesse = lente, Realisme = variable, Flexibilite = tres elevee\nProcedurale : Vitesse = rapide (une fois les regles definies), Realisme = tres eleve, Flexibilite = bonne mais limitee par les regles"},
    {title:"Capteurs de mouvement",difficulty:"medium",statement:"Un capteur gyroscopique contient 3 types de capteurs. Lesquels ? Et que mesure chacun ?",solution:"1. Gyroscope → mesure la ROTATION du corps\n2. Accelerometre → mesure les MOUVEMENTS (acceleration lineaire)\n3. Magnetometre → aide a determiner l'ORIENTATION (comme une boussole)"},
    {title:"Interpolation de keyframes",difficulty:"hard",statement:"Un objet a la position (0, 0) au frame 0 et (100, 50) au frame 30. Par interpolation lineaire, quelle est sa position au frame 10 ?",solution:"Interpolation lineaire : position = debut + (fin - debut) × (t / duree)\nt = 10, duree = 30\n\nX = 0 + (100 - 0) × (10/30) = 100 × 0.333 = 33.33\nY = 0 + (50 - 0) × (10/30) = 50 × 0.333 = 16.67\n\nPosition au frame 10 : (33.33, 16.67)"}
],
4: [
    {title:"Types de sources lumineuses",difficulty:"easy",statement:"Classez ces sources : soleil, lampe de bureau, lumiere d'une piece, lampe torche. Indiquez leur type (directionnelle, ponctuelle, ambiante, spot).",solution:"Soleil → Directionnelle (tres loin, rayons paralleles)\nLampe de bureau → Ponctuelle (position precise, toutes directions)\nLumiere d'une piece → Ambiante (lumiere douce, uniforme)\nLampe torche → Spot (position precise, cone directionnel)"},
    {title:"Diffuse vs Speculaire",difficulty:"medium",statement:"Un mur en beton et un miroir recoivent le meme rayon lumineux. Decrivez le type de reflexion pour chacun et le resultat visuel.",solution:"Mur en beton : REFLEXION DIFFUSE\n- Surface irreguliere/rugueuse\n- Lumiere dispersee sous plusieurs angles\n- Pas d'image visible de la source, eclairage uniforme\n\nMiroir : REFLEXION SPECULAIRE\n- Surface tres lisse\n- Tache lumineuse brillante de la couleur de la lumiere\n- Image discernable de la source"},
    {title:"Modele de Phong",difficulty:"hard",statement:"Expliquez les 3 composantes du modele de Phong. Si une scene a 2 sources ponctuelles et une lumiere ambiante, comment calcule-t-on la couleur finale ?",solution:"3 composantes :\n1. Ambiante : lumiere de fond uniforme (Ia × Ka)\n2. Diffuse : lumiere dispersee par la surface (Id × Kd × cos θ)\n3. Speculaire : tache brillante (Is × Ks × cos^n α)\n\nAvec 2 sources + ambiante :\nCouleur = Ambiante + (Diffuse1 + Speculaire1) + (Diffuse2 + Speculaire2)\n\nLes contributions de chaque source s'ADDITIONNENT."}
],
5: [
    {title:"Parametres de camera",difficulty:"easy",statement:"Listez les 5 parametres principaux d'une camera 3D.",solution:"1. Position dans l'espace 3D\n2. Position de la cible (ce qu'elle regarde)\n3. Champ de vision (FOV - Field of View)\n4. Distance minimale (near plane)\n5. Distance maximale (far plane)"},
    {title:"Rasterisation vs Ray Tracing",difficulty:"medium",statement:"Un studio doit produire : (A) un jeu video en temps reel, (B) un film d'animation photorealiste. Quelle methode de rendu recommandez-vous pour chacun ? Justifiez.",solution:"(A) Jeu video → RASTERISATION\n- Suffisamment rapide pour le temps reel (60+ FPS)\n- Les triangles sont projetes et rasterises rapidement par le GPU\n- Qualite acceptable pour l'interactivite\n\n(B) Film → RAY TRACING\n- Qualite photorealiste (reflexions, refractions, caustiques)\n- Le temps de calcul n'est pas une contrainte (rendu offline)\n- Chaque pixel est calcule en suivant les lois de la physique"},
    {title:"Frustum Culling",difficulty:"hard",statement:"Une scene contient 1000 objets. Le view frustum n'en contient que 200. Combien d'objets seront rendus avec et sans frustum culling ? Quel est le gain en performance ?",solution:"Sans frustum culling : 1000 objets rendus (tout est calcule)\nAvec frustum culling : 200 objets rendus (seuls les visibles)\n\nGain = (1000 - 200) / 1000 = 80% d'objets en moins a calculer\n\nLe frustum culling permet de ne traiter que les objets visibles, ce qui est une optimisation majeure pour les performances."}
]
};
