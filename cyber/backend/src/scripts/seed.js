require('dotenv').config();
const mongoose = require('mongoose');
const Module = require('../models/Module');
const SOSCard = require('../models/SOSCard');

const modules = [
  // --- MODULE 1 : LES BASES (DÉBUTANT) ---
  {
    title: 'Introduction à la Cybersécurité',
    slug: 'bases-cybersecurite',
    description: 'Comprendre pourquoi vous êtes une cible et les réflexes essentiels de survie numérique.',
    content: `# Les Fondamentaux

## 1. Pourquoi moi ?
"Je suis une petite entreprise, je n'intéresse personne." **FAUX.**
Les pirates utilisent des robots qui scannent tout internet au hasard. Si votre porte est ouverte, ils rentrent, peu importe qui vous êtes. 43% des cyberattaques visent les PME.

## 2. Le Triangle de la Sécurité (CIA)
En sécurité, on cherche à protéger 3 choses :
- **Confidentialité :** Seules les bonnes personnes accèdent aux données.
- **Intégrité :** Les données ne sont pas modifiées par erreur ou malveillance.
- **Disponibilité :** Les données sont accessibles quand on en a besoin (pas bloquées par un virus).

## 3. L'ordinateur n'est pas à vous
Sur un ordinateur professionnel, tout ce que vous faites engage la responsabilité de l'entreprise.
Ne stockez pas de photos personnelles, n'installez pas de jeux crackés.`,
    icon: '🛡️',
    duration: 10,
    difficulty: 'débutant',
    points: 50,
    order: 1,
    quiz: [
      {
        question: 'Qui est ciblé par les cybercriminels ?',
        options: ['Uniquement les banques', 'Seulement les multinationales', 'Tout le monde, y compris les PME et les particuliers', 'Les gouvernements'],
        correctAnswer: 2,
        explanation: 'Les attaques sont souvent automatisées. Tout appareil connecté est une cible potentielle.'
      },
      {
        question: 'Je dois m\'absenter de mon bureau pour aller chercher un café (2 minutes). Que faire ?',
        options: ['Je laisse mon PC ouvert', 'Je verrouille ma session (Windows + L)', 'J\'éteins l\'écran mais pas le PC', 'Je demande à mon collègue de surveiller'],
        correctAnswer: 1,
        explanation: 'Verrouiller sa session doit être un réflexe immédiat. 2 minutes suffisent pour voler des données ou installer un espion.'
      },
      {
        question: 'Puis-je installer un logiciel "cracké" (piraté) sur mon PC pro pour travailler ?',
        options: ['Oui, ça fait économiser de l\'argent à la boîte', 'Non, jamais. C\'est illégal et contient souvent des virus', 'Oui, si l\'antivirus ne dit rien', 'Seulement s\'il est connu'],
        correctAnswer: 1,
        explanation: 'Les logiciels crackés sont le vecteur n°1 d\'infection dans les entreprises.'
      },
      {
        question: 'Qu\'est-ce que l\'intégrité d\'une donnée ?',
        options: ['Le fait qu\'elle soit secrète', 'Le fait qu\'elle n\'ait pas été modifiée ou altérée', 'Le fait qu\'elle soit disponible', 'Le fait qu\'elle soit chère'],
        correctAnswer: 1,
        explanation: 'L\'intégrité garantit que le document que vous lisez est bien l\'original et n\'a pas été trafiqué.'
      },
      {
        question: 'Un collègue a oublié son mot de passe et vous demande le vôtre "juste pour 5 minutes".',
        options: ['Je lui donne', 'Je lui tape moi-même sans qu\'il regarde', 'Je refuse catégoriquement', 'Je lui envoie par SMS'],
        correctAnswer: 2,
        explanation: 'Un identifiant est strictement personnel. Si votre collègue fait une erreur (ou une fraude) avec votre compte, c\'est VOUS le responsable.'
      }
    ]
  },

  // --- MODULE 2 : HYGIÈNE NUMÉRIQUE (DÉBUTANT) ---
  {
    title: 'Hygiène Numérique au Quotidien',
    slug: 'hygiene-numerique',
    description: 'Mises à jour, bureau propre et gestion des emails : les bons réflexes.',
    content: `# Nettoyer ses habitudes

## 1. Les Mises à jour (Updates)
"Windows va redémarrer pour une mise à jour". C'est agaçant ? Oui. C'est vital ? **OUI.**
Les mises à jour corrigent des failles de sécurité déjà connues des pirates. Repousser une mise à jour, c'est laisser la porte ouverte.

## 2. Politique du Bureau Propre (Clean Desk)
Ne laissez pas trainer de post-it avec des mots de passe, ni de dossiers confidentiels ("Contrats 2024") sur votre bureau le soir. Le personnel de ménage ou des visiteurs peuvent les voir.

## 3. Séparation Pro / Perso
N'utilisez pas votre adresse email pro (\`@entreprise.com\`) pour vous inscrire sur des sites personnels (Vinted, Facebook, sites de rencontre).
Si ces sites se font pirater, votre adresse pro se retrouve dans la nature.`,
    icon: '🧹',
    duration: 12,
    difficulty: 'débutant',
    points: 80,
    order: 2,
    quiz: [
      {
        question: 'Pourquoi faut-il faire les mises à jour logicielles rapidement ?',
        options: ['Pour avoir de nouvelles couleurs', 'Elles corrigent des failles de sécurité exploitables par les pirates', 'Pour ralentir l\'ordinateur', 'C\'est facultatif'],
        correctAnswer: 1,
        explanation: 'Les délais entre la découverte d\'une faille et son exploitation sont de plus en plus courts.'
      },
      {
        question: 'Je reçois un email personnel sur ma boite pro. Que faire ?',
        options: ['Je le transfère sur ma boite perso et je préviens l\'expéditeur de ne plus écrire ici', 'Je réponds depuis ma boite pro', 'Je le supprime sans lire', 'Je le garde'],
        correctAnswer: 0,
        explanation: 'Il faut maintenir une étanchéité stricte entre vie pro et perso pour éviter les fuites de données.'
      },
      {
        question: 'Sur mon bureau physique, je peux laisser :',
        options: ['Mes mots de passe sur un post-it sous le clavier', 'Des dossiers clients confidentiels', 'Rien de sensible quand je pars le soir', 'Les clés du serveur'],
        correctAnswer: 2,
        explanation: 'La sécurité n\'est pas que numérique. Le vol d\'informations papier est très courant.'
      },
      {
        question: 'Puis-je brancher mon téléphone perso sur le port USB de mon PC pro pour le charger ?',
        options: ['Oui, pas de problème', 'Non, cela crée un pont entre les deux appareils (risque de virus)', 'Oui, si je suis en mode avion', 'Seulement 5 minutes'],
        correctAnswer: 1,
        explanation: 'Un téléphone infecté peut contaminer le réseau de l\'entreprise via le câble USB. Utilisez un chargeur secteur.'
      },
      {
        question: 'Quel est le meilleur endroit pour noter ses mots de passe ?',
        options: ['Un post-it', 'Un fichier Excel sur le bureau', 'Un carnet dans le tiroir', 'Un gestionnaire de mots de passe sécurisé'],
        correctAnswer: 3,
        explanation: 'Seul le gestionnaire offre un stockage chiffré et sécurisé.'
      }
    ]
  },

  // --- MODULE 3 : MOTS DE PASSE (INTERMÉDIAIRE) ---
  {
    title: 'Sécurité des mots de passe',
    slug: 'mots-de-passe',
    description: 'Entropie, 2FA et gestionnaires : passez au niveau supérieur.',
    content: `# Sécurité Avancée des Accès

## 1. Force Brute & Dictionnaire
Les pirates testent des millions de combinaisons.
- "Soleil123" = Craqué en 0.1 seconde.
- "J'aime-La-Pizza-4-Fromages!" = Craqué en 300 siècles.
La longueur est plus importante que la complexité.

## 2. Le Gestionnaire de mots de passe
Arrêtez de tout retenir. Utilisez un coffre-fort numérique (Bitwarden, KeePass, Dashlane). Il génère des mots de passe uniques pour chaque site.

## 3. MFA (Multi-Factor Authentication)
C'est le "ceinture et bretelles".
1. Ce que je sais (Mot de passe)
2. Ce que je possède (Mon téléphone pour recevoir le code)`,
    icon: '🔐',
    duration: 15,
    difficulty: 'intermédiaire',
    points: 150,
    order: 3,
    quiz: [
      {
        question: 'Quelle méthode d\'attaque teste tous les mots du dictionnaire ?',
        options: ['Attaque par Dictionnaire', 'Phishing', 'Ransomware', 'DDOS'],
        correctAnswer: 0,
        explanation: 'D\'où l\'importance de ne pas utiliser de mots courants, même avec des chiffres à la fin.'
      },
      {
        question: 'Quelle est la longueur minimale recommandée par l\'ANSSI ?',
        options: ['8 caractères', '10 caractères', '12 caractères (et idéalement +)', '20 caractères'],
        correctAnswer: 2,
        explanation: 'En dessous de 12 caractères, la résistance aux attaques par force brute est trop faible aujourd\'hui.'
      },
      {
        question: 'Le Credential Stuffing, c\'est quoi ?',
        options: ['Bourrer une dinde', 'Tester des mots de passe volés sur un site A pour entrer sur un site B', 'Créer des faux comptes', 'Bloquer un site'],
        correctAnswer: 1,
        explanation: 'Si vous mettez le même mot de passe sur LinkedIn et votre Email Pro, vous êtes vulnérable.'
      },
      {
        question: 'Quel est l\'avantage n°1 du gestionnaire de mots de passe ?',
        options: ['Il est gratuit', 'Il permet d\'avoir un mot de passe UNIQUE et COMPLEXE par site', 'Il ne sert à rien', 'Il est joli'],
        correctAnswer: 1,
        explanation: 'L\'unicité des mots de passe empêche l\'effet domino en cas de piratage.'
      },
      {
        question: 'La Double Authentification (2FA) par SMS est-elle infaillible ?',
        options: ['Oui, totalement', 'Non, elle est vulnérable au "SIM Swapping", mais reste mieux que rien', 'Non, c\'est nul', 'Oui, si on a un iPhone'],
        correctAnswer: 1,
        explanation: 'Le SMS est le moins sûr des 2FA, mais il bloque quand même 99% des attaques de masse.'
      },
      {
        question: 'Mon mot de passe est "P@ssword123!". Est-il sécurisé ?',
        options: ['Oui, il y a des majuscules/minuscules', 'Oui, il fait plus de 10 caractères', 'Non, structure trop prévisible pour les pirates', 'Non, il manque des chiffres'],
        correctAnswer: 2,
        explanation: 'La structure Mot+Chiffre+Symbole est la première testée par les algorithmes.'
      },
      {
        question: 'Qu\'est-ce que le "Salage" (Salting) d\'un mot de passe ?',
        options: ['Ajouter des caractères aléatoires avant chiffrage', 'Mettre du sel sur son clavier', 'Changer son mot de passe tous les mois', 'Utiliser uniquement des caractères spéciaux'],
        correctAnswer: 0,
        explanation: 'Le salage empêche les pirates d\'utiliser des tables pré-calculées.'
      },
      {
        question: 'Une alerte de connexion depuis un pays étranger apparaît. Que faire ?',
        options: ['Ignorer', 'Changer immédiatement le mot de passe et tuer les sessions', 'Attendre', 'Répondre à l\'email'],
        correctAnswer: 1,
        explanation: 'C\'est le signe que vos identifiants sont compromis.'
      }
    ]
  },

  // --- MODULE 4 : RGPD (AVANCÉ) ---
  {
    title: 'RGPD & Protection des Données',
    slug: 'rgpd-expert',
    description: 'Privacy by Design, sous-traitants et gestion de crise.',
    content: `# RGPD : Niveau Avancé

## 1. Données Sensibles (Article 9)
Santé, religion, politique... Interdit de collecter sauf exception stricte.

## 2. Sous-traitants
Vous êtes responsable de ce que vos prestataires font de vos données. Vérifiez leurs contrats.

## 3. Droits des personnes
Accès, Rectification, Oubli. Délai de réponse : 1 mois.`,
    icon: '⚖️',
    duration: 20,
    difficulty: 'avancé',
    points: 200,
    order: 4,
    quiz: [
      {
        question: 'Quelle est une donnée "Sensible" ?',
        options: ['Email pro', 'Numéro de sécu', 'Opinion politique', 'Adresse postale'],
        correctAnswer: 2,
        explanation: 'Les opinions, la santé, l\'orientation sexuelle sont protégées très strictement.'
      },
      {
        question: 'Délai pour notifier la CNIL en cas de fuite à risque ?',
        options: ['24h', '48h', '72h maximum', '1 semaine'],
        correctAnswer: 2,
        explanation: '72 heures, week-end compris.'
      },
      {
        question: 'Le "Privacy by Design", c\'est :',
        options: ['Penser à la sécurité dès la conception du projet', 'Faire un joli design', 'Cacher les données', 'Ne rien faire'],
        correctAnswer: 0,
        explanation: 'La sécurité ne doit pas être une option qu\'on ajoute à la fin.'
      },
      {
        question: 'Un client demande la suppression de ses données (Droit à l\'oubli).',
        options: ['Je supprime tout', 'Je garde les factures (obligation légale)', 'Je refuse', 'Je demande pourquoi'],
        correctAnswer: 1,
        explanation: 'Les obligations légales (fisc) sont supérieures au droit à l\'oubli.'
      },
      {
        question: 'Héberger des données clients aux USA est-il simple ?',
        options: ['Oui', 'Non, c\'est complexe et très encadré (transfert hors UE)', 'Interdit', 'Indifférent'],
        correctAnswer: 1,
        explanation: 'Le transfert hors UE nécessite des garanties juridiques fortes.'
      },
      {
        question: 'Qui est responsable en cas de faute du sous-traitant ?',
        options: ['Le sous-traitant uniquement', 'Vous (le responsable de traitement)', 'Personne', 'La CNIL'],
        correctAnswer: 1,
        explanation: 'Vous êtes responsable du choix de vos prestataires.'
      },
      {
        question: 'Qu\'est-ce que le Privacy by Default ?',
        options: ['Mettre une politique de confidentialité', 'Le niveau de protection max est activé par défaut', 'Chiffrer toutes les données', 'Demander le consentement'],
        correctAnswer: 1,
        explanation: 'L\'utilisateur ne doit pas avoir à chercher dans les réglages pour être protégé.'
      },
      {
        question: 'Le registre des traitements est-il obligatoire pour une PME ?',
        options: ['Non', 'Oui, pour les traitements non occasionnels (RH, Clients)', 'Oui pour tous', 'Seulement si site web'],
        correctAnswer: 1,
        explanation: 'Presque toutes les entreprises ont des traitements "non occasionnels".'
      }
    ]
  },

  // --- MODULE 5 : PHISHING (AVANCÉ) ---
  {
    title: 'Ingénierie Sociale & Phishing',
    slug: 'phishing-expert',
    description: 'Déjouez les manipulations, le Spear Phishing et la fraude au président.',
    content: `# L'Humain est la faille

## 1. Typosquatting
\`support@microsoft.com\` vs \`support@micros0ft.com\`.
Ouvrez l'œil !

## 2. Spear Phishing
Attaque ciblée. Le pirate connait votre nom, votre chef, vos dossiers en cours. Méfiance absolue.

## 3. Analyse de liens
Survolez les liens avant de cliquer.`,
    icon: '🎭',
    duration: 18,
    difficulty: 'avancé',
    points: 180,
    order: 5,
    quiz: [
      {
        question: 'Que faire en cas de demande de virement urgent du PDG par mail ?',
        options: ['Payer', 'Contre-appel téléphonique impératif', 'Répondre par mail', 'Attendre'],
        correctAnswer: 1,
        explanation: 'C\'est la "Fraude au Président". La voix est le meilleur moyen de vérifier.'
      },
      {
        question: 'Comment voir la vraie destination d\'un lien ?',
        options: ['Cliquer dessus', 'Le survoler avec la souris', 'Impossible', 'Demander à l\'IT'],
        correctAnswer: 1,
        explanation: 'Le survol affiche l\'URL réelle en bas du navigateur.'
      },
      {
        question: 'Fichier "Facture.pdf.exe". Verdict ?',
        options: ['C\'est un PDF', 'C\'est un virus (exécutable)', 'C\'est une image', 'C\'est sain'],
        correctAnswer: 1,
        explanation: 'Double extension = Piège à 100%.'
      },
      {
        question: 'L\'émotion préférée des pirates pour vous piéger ?',
        options: ['Joie', 'Tristesse', 'Urgence / Peur', 'Colère'],
        correctAnswer: 2,
        explanation: 'L\'urgence ("Vite, cliquez !") désactive votre cerveau rationnel.'
      },
      {
        question: 'Qu\'est-ce que le Vishing ?',
        options: ['Phishing par SMS', 'Phishing par la Voix (téléphone)', 'Vol de données', 'Virus'],
        correctAnswer: 1,
        explanation: 'Les pirates vous appellent en se faisant passer pour la banque.'
      },
      {
        question: 'Qu\'est-ce que le Typosquatting ?',
        options: ['Faire des fautes', 'Imiter un nom de domaine (ex: amazom.com)', 'Hacker un clavier', 'Squatter un bureau'],
        correctAnswer: 1,
        explanation: 'Tromper la vigilance visuelle avec une URL qui semble correcte à 99%.'
      },
      {
        question: 'Un recruteur inconnu envoie "Job.docx" sur LinkedIn. Que faire ?',
        options: ['J\'ouvre', 'J\'ouvre sur téléphone', 'Je n\'ouvre jamais de PJ d\'inconnus', 'Je transfère'],
        correctAnswer: 2,
        explanation: 'Les fichiers Office peuvent contenir des macros malveillantes.'
      },
      {
        question: 'Pourquoi le Spear Phishing est-il dangereux ?',
        options: ['Plus fréquent', 'Personnalisé et très crédible', 'Bloque le PC', 'Vise tout le monde'],
        correctAnswer: 1,
        explanation: 'Le pirate utilise vos vraies infos (OSINT) pour crédibiliser l\'attaque.'
      }
    ]
  },

  // --- MODULE 6 : MOBILITÉ (INTERMÉDIAIRE) ---
  {
    title: 'Mobilité & Télétravail',
    slug: 'mobilite-expert',
    description: 'Wi-Fi public, VPN et protection physique.',
    content: `# En déplacement

## 1. Wi-Fi Public = Danger
N'importe qui peut écouter. Utilisez la 4G ou un VPN.

## 2. Juice Jacking
Ne branchez pas votre téléphone sur les prises USB des gares/aéroports.

## 3. Écran
Filtre de confidentialité obligatoire dans le train.`,
    icon: '🚆',
    duration: 15,
    difficulty: 'intermédiaire',
    points: 130,
    order: 6,
    quiz: [
      {
        question: 'Le Wi-Fi de l\'hôtel est-il sûr ?',
        options: ['Oui', 'Non, c\'est un réseau public, on peut m\'espionner', 'Oui s\'il y a un code', 'Oui la nuit'],
        correctAnswer: 1,
        explanation: 'Préférez toujours le partage de connexion 4G de votre téléphone.'
      },
      {
        question: 'Qu\'est-ce qui protège mes données si on vole mon PC éteint ?',
        options: ['Mon mot de passe session', 'Le chiffrement du disque (BitLocker)', 'Rien', 'Le sticker sur le capot'],
        correctAnswer: 1,
        explanation: 'Sans chiffrement, le disque est lisible en le branchant ailleurs.'
      },
      {
        question: 'Le Juice Jacking passe par :',
        options: ['Le Wi-Fi', 'Le câble USB de recharge public', 'Le Bluetooth', 'La 4G'],
        correctAnswer: 1,
        explanation: 'Les bornes USB peuvent aspirer vos données.'
      },
      {
        question: 'Dans le train, je dois :',
        options: ['Parler fort', 'Mettre un filtre écran de confidentialité', 'Montrer mon écran', 'Travailler sur des données sensibles'],
        correctAnswer: 1,
        explanation: 'Attention aux regards indiscrets.'
      },
      {
        question: 'A quoi sert le VPN ?',
        options: ['Chiffrer ma connexion vers l\'entreprise', 'Aller sur Facebook', 'Rien', 'Avoir la télé'],
        correctAnswer: 0,
        explanation: 'Il crée un tunnel sécurisé indispensable sur les réseaux non sûrs.'
      },
      {
        question: 'Clé USB trouvée par terre : que faire ?',
        options: ['La formater', 'Ne jamais la brancher (piège)', 'Chercher le propriétaire', 'Utiliser un Mac'],
        correctAnswer: 1,
        explanation: 'Technique classique pour introduire un malware dans l\'entreprise.'
      },
      {
        question: 'Bluetooth activé en permanence ?',
        options: ['Oui', 'Non, failles de sécurité et traçage', 'Indifférent', 'Oui pour batterie'],
        correctAnswer: 1,
        explanation: 'Désactiver les connexions inutiles réduit la surface d\'attaque.'
      },
      {
        question: 'Connexion la plus sûre en déplacement ?',
        options: ['Wi-Fi hôtel', 'Wi-Fi McDo', 'Partage de connexion 4G/5G', 'Wi-Fi ouvert'],
        correctAnswer: 2,
        explanation: 'La 4G est chiffrée et vous êtes seul dessus.'
      }
    ]
  },

  // --- MODULE 7 : SAUVEGARDES (EXPERT) ---
  {
    title: 'Sauvegardes & Ransomwares',
    slug: 'sauvegardes-ransomware',
    description: 'La règle 3-2-1 et la survie de l\'entreprise.',
    content: `# Backups

## Règle 3-2-1
3 copies, 2 supports, 1 hors site.
La copie hors ligne est la seule qui survit à un ransomware total.

## Testez !
Une sauvegarde non testée n'existe pas.`,
    icon: '💾',
    duration: 20,
    difficulty: 'expert',
    points: 220,
    order: 7,
    quiz: [
      {
        question: 'La règle 3-2-1, c\'est :',
        options: ['3 copies, 2 supports, 1 hors ligne', '3 disques durs', '1 copie cloud', 'Rien'],
        correctAnswer: 0,
        explanation: 'Le standard mondial de la sauvegarde.'
      },
      {
        question: 'Pourquoi une sauvegarde "Hors Ligne" ?',
        options: ['Pour la poussière', 'Car les ransomwares chiffrent tout ce qui est branché', 'C\'est moins cher', 'Pour voyager'],
        correctAnswer: 1,
        explanation: 'Si le disque de backup est branché pendant l\'attaque, il meurt avec le reste.'
      },
      {
        question: 'Faut-il payer la rançon ?',
        options: ['Oui', 'Non, jamais', 'Parfois', 'Si c\'est pas cher'],
        correctAnswer: 1,
        explanation: 'On ne finance pas le terrorisme numérique.'
      },
      {
        question: 'La synchro Google Drive est-elle une sauvegarde ?',
        options: ['Oui', 'Non, car elle propage les modifications (et les virus) instantanément', 'Oui c\'est super', 'Pareil'],
        correctAnswer: 1,
        explanation: 'Une vraie sauvegarde permet de revenir en arrière (versioning) et est isolée.'
      },
      {
        question: 'Fréquence idéale de sauvegarde ?',
        options: ['1 an', '1 mois', 'Quotidienne', 'Jamais'],
        correctAnswer: 2,
        explanation: 'Perdre une journée est gérable. Perdre un mois est fatal.'
      },
      {
        question: 'Une sauvegarde n\'est valide que si...',
        options: ['Elle est faite sur un disque cher', 'Elle a été TESTÉE (tentative de restauration réussie)', 'Le logiciel dit "OK"', 'Elle est dans le cloud'],
        correctAnswer: 1,
        explanation: 'Une sauvegarde peut être corrompue silencieusement. Il faut tester la restauration régulièrement.'
      },
      {
        question: 'Quel est le premier réflexe en cas d\'infection d\'un PC ?',
        options: ['L\'éteindre', 'Le déconnecter du réseau (Câble/Wi-Fi)', 'Appeler l\'avocat', 'Payer'],
        correctAnswer: 1,
        explanation: 'Il faut isoler la machine pour empêcher le virus de se propager.'
      },
      {
        question: 'Qu\'est-ce qu\'une "sauvegarde incrémentielle" ?',
        options: ['On sauvegarde tout à chaque fois', 'On ne sauvegarde que ce qui a changé depuis la dernière fois', 'On sauvegarde sur papier', 'Une sauvegarde lente'],
        correctAnswer: 1,
        explanation: 'Cela économise de l\'espace et du temps.'
      }
    ]
  },

  // --- MODULE 8 : FINANCES (EXPERT) ---
  {
    title: 'Sécurité Financière',
    slug: 'securite-paiements',
    description: 'Faux IBAN et validation des paiements.',
    content: `# Trésorerie

## Faux Fournisseur (FOVI)
Changement de RIB par mail = Alerte Rouge.
Contre-appel obligatoire.

## Shadow IT
N'utilisez pas de convertisseurs PDF gratuits pour vos relevés bancaires.`,
    icon: '💳',
    duration: 18,
    difficulty: 'expert',
    points: 200,
    order: 8,
    quiz: [
      {
        question: 'Nouveau RIB reçu par email d\'un fournisseur connu. Action ?',
        options: ['Je paie', 'Je fais un contre-appel au numéro habituel', 'Je réponds au mail', 'Je panique'],
        correctAnswer: 1,
        explanation: 'Vérification orale obligatoire pour déjouer le piratage de mail.'
      },
      {
        question: 'Le HTTPS (cadenas) garantit-il l\'honnêteté du site ?',
        options: ['Oui', 'Non, juste le chiffrement (les pirates l\'utilisent aussi)', 'Oui toujours', 'Oui si vert'],
        correctAnswer: 1,
        explanation: 'Un site de phishing peut être en HTTPS.'
      },
      {
        question: 'Convertir un relevé bancaire sur un site "PDF to Excel" gratuit ?',
        options: ['Bonne idée', 'Mauvaise idée (Shadow IT, fuite de données)', 'Pourquoi pas', 'Si rapide'],
        correctAnswer: 1,
        explanation: 'Vous donnez vos données confidentielles à un inconnu.'
      },
      {
        question: 'Envoi de photo de CB par mail à l\'hôtel ?',
        options: ['Oui', 'Non jamais', 'Oui si urgent', 'En deux mails'],
        correctAnswer: 1,
        explanation: 'L\'email n\'est pas sécurisé pour les données bancaires.'
      },
      {
        question: 'Virement instantané : est-il annulable ?',
        options: ['Oui', 'Non, quasiment irrévocable', 'Pendant 1h', 'Si on demande gentiment'],
        correctAnswer: 1,
        explanation: 'Attention, l\'argent part tout de suite. Idéal pour les escrocs.'
      },
      {
        question: 'Pourquoi utiliser la double validation (3D Secure) ?',
        options: ['C\'est obligatoire', 'Pour ralentir', 'Pour s\'assurer que c\'est bien vous qui ordonnez le virement', 'Pour payer moins de frais'],
        correctAnswer: 2,
        explanation: 'Le pirate ne pourra pas valider le virement sans votre téléphone.'
      },
      {
        question: 'Qui est la cible de la Fraude au Président ?',
        options: ['Le stagiaire', 'Le comptable / financier', 'Le gardien', 'Le client'],
        correctAnswer: 1,
        explanation: 'Les pirates visent ceux qui ont le pouvoir de payer.'
      },
      {
        question: 'Un "fournisseur" appelle et exige un paiement immédiat sous menace de coupure.',
        options: ['Je donne le numéro de CB', 'Je raccroche et rappelle le numéro officiel', 'Je paie', 'Je panique'],
        correctAnswer: 1,
        explanation: 'L\'urgence est le levier n°1 des escrocs.'
      }
    ]
  }
];

// --- 2. LES FICHES SOS ---
const sosCards = [
  // 🚨 URGENCE ABSOLUE
  {
    title: 'Attaque par Ransomware',
    slug: 'ransomware',
    category: 'incident',
    description: 'Fichiers chiffrés, demande de rançon à l\'écran.',
    priority: 'critique',
    icon: '🚨',
    order: 1,
    steps: [
      { title: 'DÉBRANCHER TOUT', description: 'Arrachez le câble réseau et coupez le Wi-Fi immédiatement.', order: 1 },
      { title: 'LAISSER ALLUMÉ', description: 'Ne redémarrez pas ! La mémoire vive contient peut-être la clé de déchiffrement.', order: 2 },
      { title: 'NE PAS PAYER', description: 'Aucune garantie de récupération. Payer finance les futures attaques.', order: 3 },
      { title: 'PHOTO', description: 'Photographiez l\'écran (message de rançon) pour la plainte.', order: 4 }
    ],
    contacts: [{ name: 'ANSSI', phone: '01 71 75 84 68', role: 'Secours Cyber' }]
  },
  
  // 💸 FRAUDE FINANCIÈRE
  {
    title: 'Virement Frauduleux (FOVI)',
    slug: 'fraude-virement',
    category: 'incident',
    description: 'Vous venez de réaliser que vous avez fait un virement à un escroc.',
    priority: 'critique',
    icon: '💸',
    order: 2,
    steps: [
      { title: 'APPELER LA BANQUE', description: 'Immédiatement ! Demandez un "RECALL" de virement. Chaque minute compte.', order: 1 },
      { title: 'PREVENIR LA BANQUE DESTINATAIRE', description: 'Si vous connaissez la banque de l\'escroc, prévenez-les pour geler le compte.', order: 2 },
      { title: 'PLAINTE', description: 'Déposez plainte (Police/Gendarmerie) avec les preuves (emails, RIB).', order: 3 }
    ],
    contacts: [{ name: 'Votre Banque', role: 'Service Fraude (Numéro au dos de votre CB)' }]
  },

  // 🎣 J'AI CLIQUÉ
  {
    title: 'J\'ai cliqué sur un lien louche',
    slug: 'clic-phishing',
    category: 'incident',
    description: 'Vous avez cliqué sur un lien suspect ou donné votre mot de passe.',
    priority: 'haute',
    icon: '🎣',
    order: 3,
    steps: [
      { title: 'COUPER INTERNET', description: 'Déconnectez l\'appareil (Wi-Fi / Câble) pour stopper un téléchargement de virus.', order: 1 },
      { title: 'CHANGER MOT DE PASSE', description: 'Depuis un AUTRE appareil (téléphone), changez le mot de passe du compte compromis.', order: 2 },
      { title: 'SCANNER', description: 'Lancez un scan antivirus complet de votre ordinateur.', order: 3 },
      { title: 'ALERTER', description: 'Prévenez le responsable informatique.', order: 4 }
    ],
    contacts: [{ name: 'Support IT Interne', role: 'DSI / Prestataire' }]
  },

  // 🔐 COMPTE PIRATÉ
  {
    title: 'Compte Piraté / Inaccessible',
    slug: 'compte-pirate',
    category: 'incident',
    description: 'Impossible de se connecter à votre email, LinkedIn ou logiciel pro.',
    priority: 'haute',
    icon: '🔓',
    order: 4,
    steps: [
      { title: 'MOT DE PASSE OUBLIÉ', description: 'Tentez immédiatement la procédure "Mot de passe oublié" pour reprendre la main.', order: 1 },
      { title: 'VÉRIFIER LES SESSIONS', description: 'Si vous récupérez l\'accès, allez dans les réglages et "Déconnecter toutes les autres sessions".', order: 2 },
      { title: 'ACTIVER 2FA', description: 'Activez la double authentification immédiatement.', order: 3 },
      { title: 'VÉRIFIER LES MAILS', description: 'Vérifiez si le pirate a envoyé des mails à vos contacts à votre place.', order: 4 }
    ],
    contacts: [{ name: 'Support du Service', role: 'Microsoft / Google / LinkedIn' }]
  },

  // 💼 VOL DE MATÉRIEL
  {
    title: 'Vol ou Perte de matériel',
    slug: 'vol-materiel',
    category: 'incident',
    description: 'PC portable ou Téléphone pro perdu/volé.',
    priority: 'haute',
    icon: '💼',
    order: 5,
    steps: [
      { title: 'RÉVOQUER LES ACCÈS', description: 'Demandez à l\'IT de couper les accès VPN, Cloud et Email de cet appareil.', order: 1 },
      { title: 'EFFACEMENT À DISTANCE', description: 'Utilisez "Localiser" (Apple) ou "Find My Device" (Android/Windows) pour effacer les données.', order: 2 },
      { title: 'CHANGER MOTS DE PASSE', description: 'Changez les mots de passe de tout ce qui était enregistré sur l\'appareil.', order: 3 }
    ],
    contacts: [{ name: 'Commissariat', phone: '17', role: 'Dépôt de plainte (nécessaire pour assurance)' }]
  },

  // 📧 ERREUR DESTINATAIRE
  {
    title: 'Erreur de Destinataire (Fuite)',
    slug: 'erreur-mail',
    category: 'incident',
    description: 'Envoi d\'un fichier confidentiel à la mauvaise personne.',
    priority: 'moyenne',
    icon: '📧',
    order: 6,
    steps: [
      { title: 'RAPPELER LE MESSAGE', description: 'Sur Outlook : Actions > Rappeler ce message (ne marche que si non lu).', order: 1 },
      { title: 'MAIL D\'ERREUR', description: 'Envoyez un mail demandant formellement au destinataire de supprimer le fichier sans le lire.', order: 2 },
      { title: 'QUALIFIER LA FUITE', description: 'Quelles données ? (Santé ? Bancaire ?). Si risque élevé => Notification CNIL.', order: 3 },
      { title: 'NOTER', description: 'Inscrire l\'incident au registre RGPD interne.', order: 4 }
    ],
    contacts: [{ name: 'DPO', role: 'Délégué Protection Données' }]
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    await Module.deleteMany({});
    console.log('🗑️  Modules existants supprimés');
    await SOSCard.deleteMany({});
    console.log('🗑️  Fiches SOS existantes supprimées');

    const createdModules = await Module.insertMany(modules);
    console.log(`✅ ${createdModules.length} modules créés (5 à 8 questions/quiz)`);

    const createdCards = await SOSCard.insertMany(sosCards);
    console.log(`✅ ${createdCards.length} fiches SOS créées`);

    console.log('\n✨ Base de données mise à jour avec SUCCÈS !');

    await mongoose.connection.close();
    console.log('👋 Déconnexion');
  } catch (error) {
    console.error('❌ Erreur seed:', error);
    process.exit(1);
  }
}

seedDatabase();