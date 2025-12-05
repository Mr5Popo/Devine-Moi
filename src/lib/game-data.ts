export interface GameCategory {
  id: string
  name: string
  icon: string
  words: GameWord[]
}

export interface GameWord {
  id: string
  text: string
  hints: string[]
  difficulty: 'easy' | 'medium' | 'hard'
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

export const gameCategories: GameCategory[] = [
  {
    id: 'celebrities',
    name: 'Célébrités',
    icon: '⭐',
    words: [
      { id: 'cel1', text: 'Taylor Swift', hints: ['Chanteuse', 'Américaine', 'Pop'], difficulty: 'easy' },
      { id: 'cel2', text: 'Cristiano Ronaldo', hints: ['Footballeur', 'Portugais', 'Attaquant'], difficulty: 'easy' },
      { id: 'cel3', text: 'Oprah Winfrey', hints: ['Animatrice TV', 'Américaine', 'Milliardaire'], difficulty: 'medium' },
      { id: 'cel4', text: 'Elon Musk', hints: ['Entrepreneur', 'CEO', 'Tesla/SpaceX'], difficulty: 'easy' },
      { id: 'cel5', text: 'Beyoncé', hints: ['Chanteuse', 'R&B', 'Destiny\'s Child'], difficulty: 'easy' },
      { id: 'cel6', text: 'Leonardo DiCaprio', hints: ['Acteur', 'Oscar', 'Titanic'], difficulty: 'easy' },
      { id: 'cel7', text: 'Rihanna', hints: ['Chanteuse', 'Barbadienne', 'Fenty Beauty'], difficulty: 'medium' },
      { id: 'cel8', text: 'Dwayne Johnson', hints: ['Acteur', 'Catcheur', 'The Rock'], difficulty: 'easy' },
      { id: 'cel9', text: 'Ariana Grande', hints: ['Chanteuse', 'Américaine', 'Pop/R&B'], difficulty: 'easy' },
      { id: 'cel10', text: 'Tom Cruise', hints: ['Acteur', 'Mission Impossible', 'Top Gun'], difficulty: 'easy' },
      { id: 'cel11', text: 'Shakira', hints: ['Chanteuse', 'Colombienne', 'Waka Waka'], difficulty: 'easy' },
      { id: 'cel12', text: 'Will Smith', hints: ['Acteur', 'Prince de Bel-Air', 'Men in Black'], difficulty: 'easy' },
      { id: 'cel13', text: 'Lady Gaga', hints: ['Chanteuse', 'Poker Face', 'Excentrique'], difficulty: 'easy' },
      { id: 'cel14', text: 'Brad Pitt', hints: ['Acteur', 'Américain', 'Fight Club'], difficulty: 'easy' },
      { id: 'cel15', text: 'Kim Kardashian', hints: ['Téléréalité', 'Influenceuse', 'Américaine'], difficulty: 'easy' }
    ]
  },
  {
    id: 'anime',
    name: 'Personnages d\'Anime',
    icon: '🎌',
    words: [
      { id: 'ani1', text: 'Naruto Uzumaki', hints: ['Ninja', 'Hokage', 'Konoha'], difficulty: 'easy' },
      { id: 'ani2', text: 'Goku', hints: ['Saiyan', 'Dragon Ball', 'Kamehameha'], difficulty: 'easy' },
      { id: 'ani3', text: 'Luffy', hints: ['Pirate', 'One Piece', 'Chapeau de paille'], difficulty: 'easy' },
      { id: 'ani4', text: 'Sailor Moon', hints: ['Magical girl', 'Sailor Scout', 'Usagi'], difficulty: 'medium' },
      { id: 'ani5', text: 'Light Yagami', hints: ['Death Note', 'Kira', 'Carnet'], difficulty: 'medium' },
      { id: 'ani6', text: 'Eren Yeager', hints: ['Attack on Titan', 'Titan', 'Survey Corps'], difficulty: 'medium' },
      { id: 'ani7', text: 'Edward Elric', hints: ['Fullmetal Alchemist', 'Alchimiste', 'Automail'], difficulty: 'hard' },
      { id: 'ani8', text: 'Spike Spiegel', hints: ['Cowboy Bebop', 'Bounty hunter', 'Swordfish II'], difficulty: 'hard' },
      { id: 'ani9', text: 'Tanjiro Kamado', hints: ['Demon Slayer', 'Épée', 'Respiration eau'], difficulty: 'easy' },
      { id: 'ani10', text: 'All Might', hints: ['My Hero Academia', 'Symbol de paix', 'Héros'], difficulty: 'medium' },
      { id: 'ani11', text: 'Saitama', hints: ['One Punch Man', 'Chauve', 'Invincible'], difficulty: 'easy' },
      { id: 'ani12', text: 'Levi Ackerman', hints: ['Attack on Titan', 'Capitaine', 'Ménage'], difficulty: 'medium' },
      { id: 'ani13', text: 'Kakashi Hatake', hints: ['Naruto', 'Sharingan', 'Masque'], difficulty: 'medium' },
      { id: 'ani14', text: 'Vegeta', hints: ['Dragon Ball', 'Prince Saiyan', 'Rival Goku'], difficulty: 'easy' },
      { id: 'ani15', text: 'Zoro', hints: ['One Piece', '3 sabres', 'Pirate'], difficulty: 'easy' }
    ]
  },
  {
    id: 'movies',
    name: 'Films & Séries',
    icon: '🎬',
    words: [
      { id: 'mov1', text: 'Harry Potter', hints: ['Sorcier', 'Poudlard', 'Voldemort'], difficulty: 'easy' },
      { id: 'mov2', text: 'Iron Man', hints: ['Super-héros', 'Marvel', 'Tony Stark'], difficulty: 'easy' },
      { id: 'mov3', text: 'Darth Vader', hints: ['Star Wars', 'Sith', 'Dark Side'], difficulty: 'easy' },
      { id: 'mov4', text: 'Indiana Jones', hints: ['Archéologue', 'Chasseur de trésors', 'Fouet'], difficulty: 'easy' },
      { id: 'mov5', text: 'James Bond', hints: ['Agent secret', '007', 'MI6'], difficulty: 'easy' },
      { id: 'mov6', text: 'Forrest Gump', hints: ['Courir', 'Boxe de chocolats', 'Vietnam'], difficulty: 'medium' },
      { id: 'mov7', text: 'Walter White', hints: ['Breaking Bad', 'Meth', 'Heisenberg'], difficulty: 'medium' },
      { id: 'mov8', text: 'Jon Snow', hints: ['Game of Thrones', 'Winterfell', 'Night Watch'], difficulty: 'medium' },
    ]
  },
  {
    id: 'sports',
    name: 'Sportifs',
    icon: '⚽',
    words: [
      { id: 'spo1', text: 'Lionel Messi', hints: ['Footballeur', 'Argentin', 'Barça'], difficulty: 'easy' },
      { id: 'spo2', text: 'Serena Williams', hints: ['Tennis', 'Américaine', 'Grand Slam'], difficulty: 'easy' },
      { id: 'spo3', text: 'Michael Jordan', hints: ['Basketball', 'Bulls', 'NBA'], difficulty: 'easy' },
      { id: 'spo4', text: 'Usain Bolt', hints: ['Athlétisme', 'Jamaïcain', '100m'], difficulty: 'easy' },
      { id: 'spo5', text: 'Roger Federer', hints: ['Tennis', 'Suisse', 'Wimbledon'], difficulty: 'medium' },
      { id: 'spo6', text: 'LeBron James', hints: ['Basketball', 'Lakers', 'NBA'], difficulty: 'easy' },
      { id: 'spo7', text: 'Simone Biles', hints: ['Gymnastique', 'Américaine', 'Olympiques'], difficulty: 'medium' },
      { id: 'spo8', text: 'Tom Brady', hints: ['Football américain', 'Patriots', 'NFL'], difficulty: 'medium' },
    ]
  },
  {
    id: 'history',
    name: 'Personnages Historiques',
    icon: '📚',
    words: [
      { id: 'his1', text: 'Napoléon Bonaparte', hints: ['Empereur', 'France', 'XIXe siècle'], difficulty: 'medium' },
      { id: 'his2', text: 'Marie Curie', hints: ['Scientifique', 'Pologne', 'Radioactivité'], difficulty: 'medium' },
      { id: 'his3', text: 'Albert Einstein', hints: ['Physicien', 'Allemagne', 'Relativité'], difficulty: 'easy' },
      { id: 'his4', text: 'Cleopâtre', hints: ['Reine', 'Égypte', 'Antiquité'], difficulty: 'medium' },
      { id: 'his5', text: 'Jules César', hints: ['Empereur', 'Rome', 'Conquérant'], difficulty: 'medium' },
      { id: 'his6', text: 'Leonard de Vinci', hints: ['Artiste', 'Inventeur', 'Mona Lisa'], difficulty: 'medium' },
      { id: 'his7', text: 'Martin Luther King', hints: ['Droits civiques', 'USA', 'Rêve'], difficulty: 'easy' },
      { id: 'his8', text: 'Jeanne d\'Arc', hints: ['Héroïne', 'France', 'Guerre de Cent Ans'], difficulty: 'medium' },
    ]
  },
  {
    id: 'videogames',
    name: 'Jeux Vidéo',
    icon: '🎮',
    words: [
      { id: 'gam1', text: 'Mario', hints: ['Plombier', 'Nintendo', 'Princesse Peach'], difficulty: 'easy' },
      { id: 'gam2', text: 'Master Chief', hints: ['Halo', 'Spartan', 'Cortana'], difficulty: 'medium' },
      { id: 'gam3', text: 'Kratos', hints: ['God of War', 'Kratos', 'Mythologie grecque'], difficulty: 'medium' },
      { id: 'gam4', text: 'Link', hints: ['Zelda', 'Triforce', 'Épée légendaire'], difficulty: 'easy' },
      { id: 'gam5', text: 'Lara Croft', hints: ['Tomb Raider', 'Archéologue', 'Aventurière'], difficulty: 'medium' },
      { id: 'gam6', text: 'Solid Snake', hints: ['Metal Gear Solid', 'Espion', 'Stealth'], difficulty: 'hard' },
      { id: 'gam7', text: 'Pikachu', hints: ['Pokémon', 'Souris', 'Électricité'], difficulty: 'easy' },
      { id: 'gam8', text: 'Cloud Strife', hints: ['Final Fantasy VII', 'Buster Sword', 'SOLDAT'], difficulty: 'hard' },
    ]
  }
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