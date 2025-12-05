export interface GameCategory {
  id: string
  name: string
  icon: string
  difficulty: 'facile' | 'moyen' | 'difficile'
  words: GameWord[]
}

export interface GameWord {
  id: string
  text: string
  hints: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  imageUrl?: string  // URL pour l'image (Unsplash ou locale)
}

export interface GamePlayer {
  id: string
  name: string
  score: number
  isLeader: boolean
}

export interface GameConfig {
  playerCount: number
  roundTime: number
  roundCount: number
  category: string
  difficulty?: 'facile' | 'moyen' | 'difficile'  // Optionnel pour compatibilité
}

export interface GameState {
  id: string
  players: GamePlayer[]
  currentRound: number
  currentLeaderIndex: number
  currentWord: GameWord | null
  timeRemaining: number
  isGameActive: boolean
  questions: GameQuestion[]
  config: GameConfig
}

export interface GameQuestion {
  id: string
  playerId: string
  question: string
  answer: 'yes' | 'no' | 'invalid'
  timestamp: number
}

// ========== STATISTIQUES ==========

export interface PlayerStats {
  totalGames: number
  totalWins: number
  totalGuesses: number  // Mots devinés
  totalAsLeader: number  // Fois en tant que leader
  averageScore: number
  bestScore: number
  favoriteCategory: string
  lastPlayed: Date
}

export interface GameHistory {
  id: string
  date: Date
  players: string[]  // Noms des joueurs
  winner: string
  winnerScore: number
  category: string
  difficulty: 'facile' | 'moyen' | 'difficile'
  duration: number  // en secondes
  totalRounds: number
}

export interface GameStats {
  // Stats par joueur (clé = nom du joueur)
  playerStats: Record<string, PlayerStats>
  // Historique des parties
  gameHistory: GameHistory[]
  // Stats globales
  totalGamesPlayed: number
  totalPlayTime: number  // en secondes
}

export const gameCategories: GameCategory[] = [
  // ========== CATÉGORIES FACILES ==========
  {
    id: 'fruits',
    name: 'Fruits & Légumes',
    icon: '🍎',
    difficulty: 'facile',
    words: [
      { id: 'fru1', text: 'Pomme', hints: ['Fruit', 'Rouge ou verte', 'Croquante'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?apple' },
      { id: 'fru2', text: 'Banane', hints: ['Fruit', 'Jaune', 'Courbée'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?banana' },
      { id: 'fru3', text: 'Carotte', hints: ['Légume', 'Orange', 'Lapin'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?carrot' },
      { id: 'fru4', text: 'Tomate', hints: ['Fruit/Légume', 'Rouge', 'Salade'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?tomato' },
      { id: 'fru5', text: 'Fraise', hints: ['Fruit', 'Rouge', 'Petite'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?strawberry' },
      { id: 'fru6', text: 'Raisin', hints: ['Fruit', 'Grappe', 'Vin'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?grapes' },
      { id: 'fru7', text: 'Orange', hints: ['Fruit', 'Agrume', 'Vitamine C'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?orange' },
      { id: 'fru8', text: 'Citron', hints: ['Agrume', 'Jaune', 'Acide'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?lemon' },
      { id: 'fru9', text: 'Pastèque', hints: ['Fruit', 'Gros', 'Vert et rouge'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?watermelon' },
      { id: 'fru10', text: 'Ananas', hints: ['Fruit', 'Exotique', 'Épineux'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?pineapple' },
      { id: 'fru11', text: 'Poire', hints: ['Fruit', 'Verte', 'Sucrée'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?pear' },
      { id: 'fru12', text: 'Cerise', hints: ['Fruit', 'Rouge', 'Noyau'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?cherry' },
      { id: 'fru13', text: 'Pêche', hints: ['Fruit', 'Été', 'Duveteuse'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?peach' },
      { id: 'fru14', text: 'Concombre', hints: ['Légume', 'Vert', 'Salade'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?cucumber' },
      { id: 'fru15', text: 'Salade', hints: ['Légume', 'Verte', 'Feuilles'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?lettuce' },
    ]
  },
  {
    id: 'animals',
    name: 'Animaux',
    icon: '🐶',
    difficulty: 'facile',
    words: [
      { id: 'ani1', text: 'Chien', hints: ['Animal', 'Domestique', 'Aboie'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?dog' },
      { id: 'ani2', text: 'Chat', hints: ['Animal', 'Domestique', 'Miaule'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?cat' },
      { id: 'ani3', text: 'Éléphant', hints: ['Animal', 'Gros', 'Trompe'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?elephant' },
      { id: 'ani4', text: 'Lion', hints: ['Animal', 'Sauvage', 'Roi'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?lion' },
      { id: 'ani5', text: 'Tigre', hints: ['Félin', 'Rayé', 'Orange'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?tiger' },
      { id: 'ani6', text: 'Ours', hints: ['Animal', 'Grosse', 'Miel'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?bear' },
      { id: 'ani7', text: 'Lapin', hints: ['Animal', 'Oreilles', 'Saute'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?rabbit' },
      { id: 'ani8', text: 'Poisson', hints: ['Animal', 'Nage', 'Eau'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?fish' },
      { id: 'ani9', text: 'Oiseau', hints: ['Animal', 'Vole', 'Plumes'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?bird' },
      { id: 'ani10', text: 'Vache', hints: ['Animal', 'Ferme', 'Lait'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?cow' },
      { id: 'ani11', text: 'Cheval', hints: ['Animal', 'Galope', 'Crinière'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?horse' },
      { id: 'ani12', text: 'Mouton', hints: ['Animal', 'Laine', 'Bêle'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?sheep' },
      { id: 'ani13', text: 'Cochon', hints: ['Animal', 'Rose', 'Grogne'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?pig' },
      { id: 'ani14', text: 'Singe', hints: ['Animal', 'Arbre', 'Banane'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?monkey' },
      { id: 'ani15', text: 'Girafe', hints: ['Animal', 'Cou long', 'Afrique'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?giraffe' },
    ]
  },
  {
    id: 'objects',
    name: 'Objets Quotidiens',
    icon: '🏠',
    difficulty: 'facile',
    words: [
      { id: 'obj1', text: 'Table', hints: ['Meuble', 'Manger', 'Plateau'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?table' },
      { id: 'obj2', text: 'Chaise', hints: ['Meuble', 'Assis', 'Quatre pieds'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?chair' },
      { id: 'obj3', text: 'Lit', hints: ['Meuble', 'Dormir', 'Matelas'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?bed' },
      { id: 'obj4', text: 'Voiture', hints: ['Transport', 'Roues', 'Moteur'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?car' },
      { id: 'obj5', text: 'Téléphone', hints: ['Appareil', 'Appeler', 'Portable'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?phone' },
      { id: 'obj6', text: 'Ordinateur', hints: ['Électronique', 'Clavier', 'Écran'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?computer' },
      { id: 'obj7', text: 'Livre', hints: ['Papier', 'Lire', 'Pages'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?book' },
      { id: 'obj8', text: 'Stylo', hints: ['Écrire', 'Encre', 'Main'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?pen' },
      { id: 'obj9', text: 'Lunettes', hints: ['Voir', 'Nez', 'Deux verres'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?glasses' },
      { id: 'obj10', text: 'Montre', hints: ['Temps', 'Poignet', 'Heure'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?watch' },
      { id: 'obj11', text: 'Couteau', hints: ['Ustensile', 'Couper', 'Lame'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?knife' },
      { id: 'obj12', text: 'Fourchette', hints: ['Ustensile', 'Manger', 'Dents'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?fork' },
      { id: 'obj13', text: 'Cuillère', hints: ['Ustensile', 'Soupe', 'Rond'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?spoon' },
      { id: 'obj14', text: 'Assiette', hints: ['Vaisselle', 'Manger', 'Ronde'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?plate' },
      { id: 'obj15', text: 'Verre', hints: ['Boire', 'Transparent', 'Fragile'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?glass' },
    ]
  },

  // ========== CATÉGORIES MOYENNES ==========
  {
    id: 'movies',
    name: 'Films & Séries',
    icon: '🎬',
    difficulty: 'moyen',
    words: [
      { id: 'mov1', text: 'Harry Potter', hints: ['Sorcier', 'Poudlard', 'Voldemort'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?harry+potter' },
      { id: 'mov2', text: 'Iron Man', hints: ['Super-héros', 'Marvel', 'Tony Stark'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?iron+man' },
      { id: 'mov3', text: 'Darth Vader', hints: ['Star Wars', 'Sith', 'Dark Side'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?darth+vader' },
      { id: 'mov4', text: 'Indiana Jones', hints: ['Archéologue', 'Chasseur de trésors', 'Fouet'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?indiana+jones' },
      { id: 'mov5', text: 'James Bond', hints: ['Agent secret', '007', 'MI6'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?james+bond' },
      { id: 'mov6', text: 'Forrest Gump', hints: ['Courir', 'Boîte de chocolats', 'Vietnam'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?forrest+gump' },
      { id: 'mov7', text: 'Walter White', hints: ['Breaking Bad', 'Meth', 'Heisenberg'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?breaking+bad' },
      { id: 'mov8', text: 'Jon Snow', hints: ['Game of Thrones', 'Winterfell', 'Night Watch'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?game+of+thrones' },
      { id: 'mov9', text: 'Titanic', hints: ['Film', 'Bateau', 'Leonardo DiCaprio'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?titanic' },
      { id: 'mov10', text: 'Avengers', hints: ['Super-héros', 'Marvel', 'Équipe'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?avengers' },
      { id: 'mov11', text: 'Batman', hints: ['Super-héros', 'Gotham', 'Chauve-souris'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?batman' },
      { id: 'mov12', text: 'Superman', hints: ['Super-héros', 'Cape', 'Kryptonite'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?superman' },
      { id: 'mov13', text: 'Spider-Man', hints: ['Super-héros', 'Araignée', 'Toiles'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?spider+man' },
      { id: 'mov14', text: 'The Matrix', hints: ['Film', 'Neo', 'Pilule'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?matrix' },
      { id: 'mov15', text: 'Jurassic Park', hints: ['Film', 'Dinosaures', 'Île'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?jurassic+park' },
    ]
  },
  {
    id: 'sports',
    name: 'Sportifs',
    icon: '⚽',
    difficulty: 'moyen',
    words: [
      { id: 'spo1', text: 'Lionel Messi', hints: ['Footballeur', 'Argentin', 'Barça'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?messi' },
      { id: 'spo2', text: 'Serena Williams', hints: ['Tennis', 'Américaine', 'Grand Slam'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?serena+williams' },
      { id: 'spo3', text: 'Michael Jordan', hints: ['Basketball', 'Bulls', 'NBA'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?michael+jordan' },
      { id: 'spo4', text: 'Usain Bolt', hints: ['Athlétisme', 'Jamaïcain', '100m'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?usain+bolt' },
      { id: 'spo5', text: 'Roger Federer', hints: ['Tennis', 'Suisse', 'Wimbledon'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?federer' },
      { id: 'spo6', text: 'LeBron James', hints: ['Basketball', 'Lakers', 'NBA'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?lebron+james' },
      { id: 'spo7', text: 'Simone Biles', hints: ['Gymnastique', 'Américaine', 'Olympiques'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?simone+biles' },
      { id: 'spo8', text: 'Tom Brady', hints: ['Football américain', 'Patriots', 'NFL'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?tom+brady' },
      { id: 'spo9', text: 'Muhammad Ali', hints: ['Boxe', 'The Greatest', 'Papillon'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?muhammad+ali' },
      { id: 'spo10', text: 'Mike Tyson', hints: ['Boxe', 'Iron Mike', 'KO'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?mike+tyson' },
      { id: 'spo11', text: 'Zinédine Zidane', hints: ['Football', 'Français', 'Coup de tête'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?zidane' },
      { id: 'spo12', text: 'Rafael Nadal', hints: ['Tennis', 'Espagnol', 'Roland Garros'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?nadal' },
      { id: 'spo13', text: 'Tiger Woods', hints: ['Golf', 'Américain', 'Masters'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?tiger+woods' },
      { id: 'spo14', text: 'Kylian Mbappé', hints: ['Football', 'Français', 'Rapide'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?mbappe' },
      { id: 'spo15', text: 'Neymar', hints: ['Football', 'Brésilien', 'PSG'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?neymar' },
    ]
  },
  {
    id: 'countries',
    name: 'Pays & Villes',
    icon: '🌍',
    difficulty: 'moyen',
    words: [
      { id: 'cou1', text: 'Paris', hints: ['Ville', 'France', 'Tour Eiffel'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?paris' },
      { id: 'cou2', text: 'Londres', hints: ['Ville', 'Angleterre', 'Big Ben'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?london' },
      { id: 'cou3', text: 'New York', hints: ['Ville', 'USA', 'Statue de la Liberté'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?new+york' },
      { id: 'cou4', text: 'Tokyo', hints: ['Ville', 'Japon', 'Asie'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?tokyo' },
      { id: 'cou5', text: 'Italie', hints: ['Pays', 'Europe', 'Pizza'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?italy' },
      { id: 'cou6', text: 'Espagne', hints: ['Pays', 'Europe', 'Corrida'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?spain' },
      { id: 'cou7', text: 'Allemagne', hints: ['Pays', 'Europe', 'Berlin'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?germany' },
      { id: 'cou8', text: 'Brésil', hints: ['Pays', 'Amérique du Sud', 'Football'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?brazil' },
      { id: 'cou9', text: 'Chine', hints: ['Pays', 'Asie', 'Grande Muraille'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?china' },
      { id: 'cou10', text: 'Australie', hints: ['Pays', 'Océanie', 'Kangourou'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?australia' },
      { id: 'cou11', text: 'Égypte', hints: ['Pays', 'Afrique', 'Pyramides'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?egypt' },
      { id: 'cou12', text: 'Canada', hints: ['Pays', 'Amérique du Nord', 'Froid'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?canada' },
      { id: 'cou13', text: 'Mexique', hints: ['Pays', 'Amérique', 'Tacos'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?mexico' },
      { id: 'cou14', text: 'Russie', hints: ['Pays', 'Grand', 'Moscou'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?russia' },
      { id: 'cou15', text: 'Grèce', hints: ['Pays', 'Europe', 'Mythologie'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?greece' },
    ]
  },

  // ========== CATÉGORIES DIFFICILES ==========
  {
    id: 'celebrities',
    name: 'Célébrités',
    icon: '⭐',
    difficulty: 'difficile',
    words: [
      { id: 'cel1', text: 'Taylor Swift', hints: ['Chanteuse', 'Américaine', 'Pop'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?taylor+swift' },
      { id: 'cel2', text: 'Cristiano Ronaldo', hints: ['Footballeur', 'Portugais', 'Attaquant'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?cristiano+ronaldo' },
      { id: 'cel3', text: 'Oprah Winfrey', hints: ['Animatrice TV', 'Américaine', 'Milliardaire'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?oprah' },
      { id: 'cel4', text: 'Elon Musk', hints: ['Entrepreneur', 'CEO', 'Tesla/SpaceX'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?elon+musk' },
      { id: 'cel5', text: 'Beyoncé', hints: ['Chanteuse', 'R&B', 'Destiny\'s Child'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?beyonce' },
      { id: 'cel6', text: 'Leonardo DiCaprio', hints: ['Acteur', 'Oscar', 'Titanic'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?dicaprio' },
      { id: 'cel7', text: 'Rihanna', hints: ['Chanteuse', 'Barbadienne', 'Fenty Beauty'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?rihanna' },
      { id: 'cel8', text: 'Dwayne Johnson', hints: ['Acteur', 'Catcheur', 'The Rock'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?dwayne+johnson' },
      { id: 'cel9', text: 'Ariana Grande', hints: ['Chanteuse', 'Américaine', 'Pop/R&B'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?ariana+grande' },
      { id: 'cel10', text: 'Tom Cruise', hints: ['Acteur', 'Mission Impossible', 'Top Gun'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?tom+cruise' },
      { id: 'cel11', text: 'Shakira', hints: ['Chanteuse', 'Colombienne', 'Waka Waka'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?shakira' },
      { id: 'cel12', text: 'Will Smith', hints: ['Acteur', 'Prince de Bel-Air', 'Men in Black'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?will+smith' },
      { id: 'cel13', text: 'Lady Gaga', hints: ['Chanteuse', 'Poker Face', 'Excentrique'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?lady+gaga' },
      { id: 'cel14', text: 'Brad Pitt', hints: ['Acteur', 'Américain', 'Fight Club'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?brad+pitt' },
      { id: 'cel15', text: 'Kim Kardashian', hints: ['Téléréalité', 'Influenceuse', 'Américaine'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?kim+kardashian' }
    ]
  },
  {
    id: 'anime',
    name: 'Personnages d\'Anime',
    icon: '🎌',
    difficulty: 'difficile',
    words: [
      { id: 'ani1', text: 'Naruto Uzumaki', hints: ['Ninja', 'Hokage', 'Konoha'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?naruto' },
      { id: 'ani2', text: 'Goku', hints: ['Saiyan', 'Dragon Ball', 'Kamehameha'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?goku' },
      { id: 'ani3', text: 'Luffy', hints: ['Pirate', 'One Piece', 'Chapeau de paille'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?luffy' },
      { id: 'ani4', text: 'Sailor Moon', hints: ['Magical girl', 'Sailor Scout', 'Usagi'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?sailor+moon' },
      { id: 'ani5', text: 'Light Yagami', hints: ['Death Note', 'Kira', 'Carnet'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?death+note' },
      { id: 'ani6', text: 'Eren Yeager', hints: ['Attack on Titan', 'Titan', 'Survey Corps'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?attack+on+titan' },
      { id: 'ani7', text: 'Edward Elric', hints: ['Fullmetal Alchemist', 'Alchimiste', 'Automail'], difficulty: 'hard', imageUrl: 'https://source.unsplash.com/400x300/?fullmetal+alchemist' },
      { id: 'ani8', text: 'Spike Spiegel', hints: ['Cowboy Bebop', 'Bounty hunter', 'Swordfish II'], difficulty: 'hard', imageUrl: 'https://source.unsplash.com/400x300/?cowboy+bebop' },
      { id: 'ani9', text: 'Tanjiro Kamado', hints: ['Demon Slayer', 'Épée', 'Respiration eau'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?demon+slayer' },
      { id: 'ani10', text: 'All Might', hints: ['My Hero Academia', 'Symbol de paix', 'Héros'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?my+hero+academia' },
      { id: 'ani11', text: 'Saitama', hints: ['One Punch Man', 'Chauve', 'Invincible'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?one+punch+man' },
      { id: 'ani12', text: 'Levi Ackerman', hints: ['Attack on Titan', 'Capitaine', 'Ménage'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?levi' },
      { id: 'ani13', text: 'Kakashi Hatake', hints: ['Naruto', 'Sharingan', 'Masque'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?kakashi' },
      { id: 'ani14', text: 'Vegeta', hints: ['Dragon Ball', 'Prince Saiyan', 'Rival Goku'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?vegeta' },
      { id: 'ani15', text: 'Zoro', hints: ['One Piece', '3 sabres', 'Pirate'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?zoro' }
    ]
  },
  {
    id: 'videogames',
    name: 'Jeux Vidéo',
    icon: '🎮',
    difficulty: 'difficile',
    words: [
      { id: 'gam1', text: 'Mario', hints: ['Plombier', 'Nintendo', 'Princesse Peach'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?mario' },
      { id: 'gam2', text: 'Master Chief', hints: ['Halo', 'Spartan', 'Cortana'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?halo' },
      { id: 'gam3', text: 'Kratos', hints: ['God of War', 'Guerrier', 'Mythologie grecque'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?god+of+war' },
      { id: 'gam4', text: 'Link', hints: ['Zelda', 'Triforce', 'Épée légendaire'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?zelda' },
      { id: 'gam5', text: 'Lara Croft', hints: ['Tomb Raider', 'Archéologue', 'Aventurière'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?lara+croft' },
      { id: 'gam6', text: 'Solid Snake', hints: ['Metal Gear Solid', 'Espion', 'Stealth'], difficulty: 'hard', imageUrl: 'https://source.unsplash.com/400x300/?metal+gear' },
      { id: 'gam7', text: 'Pikachu', hints: ['Pokémon', 'Souris', 'Électricité'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?pikachu' },
      { id: 'gam8', text: 'Cloud Strife', hints: ['Final Fantasy VII', 'Buster Sword', 'SOLDAT'], difficulty: 'hard', imageUrl: 'https://source.unsplash.com/400x300/?final+fantasy' },
      { id: 'gam9', text: 'Sonic', hints: ['Hérisson', 'Bleu', 'Rapide'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?sonic' },
      { id: 'gam10', text: 'Pac-Man', hints: ['Jaune', 'Fantômes', 'Arcade'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?pacman' },
      { id: 'gam11', text: 'Steve', hints: ['Minecraft', 'Blocs', 'Creeper'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?minecraft' },
      { id: 'gam12', text: 'Geralt de Riv', hints: ['The Witcher', 'Sorceleur', 'Épée d\'argent'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?witcher' },
      { id: 'gam13', text: 'Ryu', hints: ['Street Fighter', 'Karaté', 'Hadouken'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?street+fighter' },
      { id: 'gam14', text: 'Donkey Kong', hints: ['Singe', 'Nintendo', 'Bananes'], difficulty: 'easy', imageUrl: 'https://source.unsplash.com/400x300/?donkey+kong' },
      { id: 'gam15', text: 'Crash Bandicoot', hints: ['Bandicoot', 'PlayStation', 'Caisses'], difficulty: 'medium', imageUrl: 'https://source.unsplash.com/400x300/?crash+bandicoot' }
    ]
  },
]

export function getRandomWord(categoryId: string): GameWord {
  const category = gameCategories.find(cat => cat.id === categoryId)
  if (!category) {
    throw new Error(`Category ${categoryId} not found`)
  }
  const randomIndex = Math.floor(Math.random() * category.words.length)
  return category.words[randomIndex]
}

export function getCategoryById(categoryId: string): GameCategory | undefined {
  return gameCategories.find(cat => cat.id === categoryId)
}

export function getCategoriesByDifficulty(difficulty: 'facile' | 'moyen' | 'difficile'): GameCategory[] {
  return gameCategories.filter(cat => cat.difficulty === difficulty)
}