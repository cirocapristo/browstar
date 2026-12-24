type Vector = {
  x: number;
  y: number;
};

type Fighter = {
  id: number;
  teamId: number;
  name: CharacterName;
  position: Vector;
  velocity: Vector;
  radius: number;
  speed: number;
  health: number;
  maxHealth: number;
  aim: Vector;
  cooldown: number;
  color: string;
  bulletDamage: number;
  bulletSpeed: number;
  bulletLife: number;
  bulletRadius: number;
  attackCooldown: number;
  bulletCount: number;
  spread: number;
  poisonTime: number;
  poisonDamagePerSecond: number;
  searchTarget: Vector | undefined;
  stuckTimer: number;
  avoidDirection: Vector;
  avoidTimer: number;
  contactDamageCooldown: number;
  level: number;
  ammo: number;
  reloadProgress: number;
  respawnTimer: number;
  ultimateCharge: number;
};

type Bullet = {
  owner: "player" | "bot";
  ownerId: number;
  breaksWalls: boolean;
  position: Vector;
  velocity: Vector;
  radius: number;
  damage: number;
  life: number;
  color: string;
  poisonDuration: number;
  poisonDamagePerSecond: number;
  explosionRadius: number;
  explosionDamage: number;
  splitOnEnd: boolean;
  isShard: boolean;
  bouncesLeft: number;
  homing: boolean;
  lobTime?: number;
  lobDuration?: number;
  fuseTime?: number;
  fuseDuration?: number;
};

type RectZone = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Obstacle = RectZone & {
  health: number;
  maxHealth: number;
};

type HeistBox = {
  teamId: number;
  position: Vector;
  width: number;
  height: number;
  health: number;
  maxHealth: number;
};

type BrowballGoal = RectZone & {
  teamId: number;
};

type BrowballBall = {
  position: Vector;
  velocity: Vector;
  radius: number;
  ownerId: number | undefined;
};

type BotTarget = Fighter | HeistBox | BrowballBall;

type Spark = {
  position: Vector;
  velocity: Vector;
  life: number;
  color: string;
};

type Slash = {
  position: Vector;
  angle: number;
  life: number;
  color: string;
};

type Medkit = {
  position: Vector;
  radius: number;
  heal: number;
};

type DifficultyName = "Facil" | "Medio" | "Dificil" | "Infierno";
type GameModeName = "Solo" | "Duo" | "Atraco" | "Noqueo" | "Browball";

type CharacterName =
  | "Blitz"
  | "Muro"
  | "Voltio"
  | "Poseidon"
  | "Inferno"
  | "Glacial"
  | "Nox"
  | "Curix"
  | "Mira"
  | "Boomer"
  | "Aguijon"
  | "Titan"
  | "Vortex"
  | "Luma"
  | "Raptor"
  | "Kobra"
  | "Orion"
  | "Pixel"
  | "Bala"
  | "Duna"
  | "Nebula"
  | "Fang"
  | "Prisma"
  | "Turbo"
  | "Rune"
  | "Nautic"
  | "Cactus"
  | "Magnet"
  | "Phantom"
  | "Nova"
  | "Solar"
  | "Kraken"
  | "Echo"
  | "Jade"
  | "Cometa"
  | "Onix"
  | "Draco"
  | "Bunker"
  | "Chispa"
  | "Zenit"
  | "Astra"
  | "Ferro"
  | "Magma"
  | "Toxic"
  | "Boreal"
  | "Sable"
  | "Quasar"
  | "Mantis"
  | "Golem"
  | "Sprite"
  | "Lobo"
  | "Escorpion"
  | "Tortuga"
  | "Tiburon"
  | "Cuervo"
  | "Fenix"
  | "Samurai"
  | "Centella"
  | "Ninja"
  | "Vampiro"
  | "Martillo"
  | "Arquero"
  | "Medusa"
  | "Trueno"
  | "Hielo"
  | "Lanza"
  | "Flor"
  | "Tormenta"
  | "Robot"
  | "Minero"
  | "Bruja"
  | "Paladin"
  | "Dinamita"
  | "Cristal"
  | "Mercurio"
  | "Obsidiana"
  | "Relampago"
  | "Guardian"
  | "Sombra"
  | "Aqua"
  | "Hada"
  | "Rayo"
  | "Terra"
  | "Venus"
  | "Meteorito"
  | "Granito"
  | "Plasma"
  | "Espectro"
  | "Soldado"
  | "Medico"
  | "Ingeniera"
  | "Piloto"
  | "Vaquero"
  | "Pirata"
  | "Gladiador"
  | "Boxeador"
  | "Cazador"
  | "Alquimista"
  | "Artillero"
  | "Centurion";

type CharacterRarity = "Especial" | "Superespecial" | "Epico" | "Mitico" | "Legendario";
type SkinName = "Basica" | "Oscura" | "Dorada" | "Neon";

type Skin = {
  name: SkinName;
  suffix: string;
  price: number;
};

type Pet = {
  characterName: CharacterName;
  name: string;
  color: string;
  price: number;
};

type PetEntity = {
  pet: Pet;
  position: Vector;
  velocity: Vector;
  radius: number;
  health: number;
  maxHealth: number;
  damageCooldown: number;
};

type Character = {
  name: CharacterName;
  color: string;
  maxHealth: number;
  speed: number;
  bulletDamage: number;
  bulletSpeed: number;
  bulletLife: number;
  bulletRadius: number;
  attackCooldown: number;
  bulletCount: number;
  spread: number;
  description: string;
};

type Difficulty = {
  name: DifficultyName;
  botHealth: number;
  botSpeed: number;
  botDamage: number;
  botCooldown: number;
};

type MenuButton = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type MissionType = "play" | "win" | "eliminate" | "heal";

type Mission = {
  title: string;
  type: MissionType;
  target: number;
  progress: number;
  rewardCoins: number;
  claimed: boolean;
};

type MissionTemplate = Omit<Mission, "progress" | "claimed">;

type BuffieName =
  | "Vida extra"
  | "Municion"
  | "Velocidad"
  | "Ulti"
  | "Mega vida"
  | "Botas"
  | "Super recarga"
  | "Dano"
  | "Escudo"
  | "Critico"
  | "Robo vida"
  | "Municion inicial"
  | "Ulti inicial"
  | "Curacion"
  | "Bala grande"
  | "Alcance"
  | "Rompe muros"
  | "Explosivo"
  | "Veneno"
  | "Rebote"
  | "Rapidez"
  | "Tanque"
  | "Furia"
  | "Precision"
  | "Suerte";

type BuffiePrize = {
  name: BuffieName;
  description: string;
  color: string;
  lane: number;
};

const canvas = getCanvas();
const context = getRenderingContext(canvas);

const world = {
  width: 4200,
  height: 2800,
};

const playerStartPosition = {
  x: world.width / 2 - 160,
  y: world.height / 2,
};

const totalPlayers = 10;
const heistPlayersPerTeam = 3;
const knockoutPlayersPerTeam = 3;
const knockoutRoundsToWin = 2;
const browballPlayersPerTeam = 3;
const browballGoalsToWin = 2;
const duoRespawnSeconds = 15;
const heistRespawnSeconds = 5;
const browballRespawnSeconds = 5;
const heistBoxHealth = 1800;
const bushVisionRadius = 260;
const maxCharacterLevel = 11;
const characterPrestigeTrophies = 1000;
const maxAmmo = 3;
const reloadSecondsPerAmmo = 1;
const ultimateChargePerKill = 1;
const ultimateRequiredCharge = 1;
const storm = {
  center: { x: world.width / 2, y: world.height / 2 },
  startRadius: 2500,
  endRadius: 320,
  delay: 12,
  duration: 140,
  damagePerSecond: 10,
};

const difficulties: Difficulty[] = [
  { name: "Facil", botHealth: 55, botSpeed: 160, botDamage: 9, botCooldown: 1.35 },
  { name: "Medio", botHealth: 70, botSpeed: 198, botDamage: 14, botCooldown: 1 },
  { name: "Dificil", botHealth: 90, botSpeed: 235, botDamage: 19, botCooldown: 0.78 },
  { name: "Infierno", botHealth: 120, botSpeed: 275, botDamage: 26, botCooldown: 0.55 },
];

const skins: Skin[] = [
  { name: "Basica", suffix: "", price: 0 },
  { name: "Oscura", suffix: " oscuro", price: 250 },
  { name: "Dorada", suffix: " dorado", price: 600 },
  { name: "Neon", suffix: " neon", price: 900 },
];

const characters: Character[] = [
  {
    name: "Blitz",
    color: "#ffd166",
    maxHealth: 120,
    speed: 360,
    bulletDamage: 28,
    bulletSpeed: 760,
    bulletLife: 0.85,
    bulletRadius: 8,
    attackCooldown: 0.28,
    bulletCount: 1,
    spread: 0,
    description: "Equilibrado",
  },
  {
    name: "Muro",
    color: "#74c0fc",
    maxHealth: 175,
    speed: 285,
    bulletDamage: 42,
    bulletSpeed: 650,
    bulletLife: 0.95,
    bulletRadius: 10,
    attackCooldown: 0.48,
    bulletCount: 1,
    spread: 0,
    description: "Golpe de muro",
  },
  {
    name: "Voltio",
    color: "#ff8fab",
    maxHealth: 90,
    speed: 455,
    bulletDamage: 18,
    bulletSpeed: 900,
    bulletLife: 0.72,
    bulletRadius: 6,
    attackCooldown: 0.18,
    bulletCount: 1,
    spread: 0,
    description: "Muy rapido",
  },
  {
    name: "Poseidon",
    color: "#b8f25d",
    maxHealth: 110,
    speed: 335,
    bulletDamage: 16,
    bulletSpeed: 700,
    bulletLife: 0.62,
    bulletRadius: 7,
    attackCooldown: 0.5,
    bulletCount: 3,
    spread: 0.22,
    description: "Triple disparo",
  },
  {
    name: "Inferno",
    color: "#ff6b35",
    maxHealth: 105,
    speed: 345,
    bulletDamage: 35,
    bulletSpeed: 680,
    bulletLife: 0.78,
    bulletRadius: 11,
    attackCooldown: 0.38,
    bulletCount: 1,
    spread: 0,
    description: "Golpe fuerte",
  },
  {
    name: "Glacial",
    color: "#90e0ef",
    maxHealth: 130,
    speed: 315,
    bulletDamage: 24,
    bulletSpeed: 620,
    bulletLife: 1.25,
    bulletRadius: 9,
    attackCooldown: 0.34,
    bulletCount: 1,
    spread: 0,
    description: "Largo alcance",
  },
  {
    name: "Nox",
    color: "#a78bfa",
    maxHealth: 82,
    speed: 500,
    bulletDamage: 22,
    bulletSpeed: 820,
    bulletLife: 0.66,
    bulletRadius: 6,
    attackCooldown: 0.24,
    bulletCount: 1,
    spread: 0,
    description: "Muy veloz",
  },
  {
    name: "Curix",
    color: "#80ed99",
    maxHealth: 145,
    speed: 330,
    bulletDamage: 20,
    bulletSpeed: 700,
    bulletLife: 0.82,
    bulletRadius: 8,
    attackCooldown: 0.3,
    bulletCount: 1,
    spread: 0,
    description: "Vida alta",
  },
  {
    name: "Mira",
    color: "#f8f9fa",
    maxHealth: 86,
    speed: 320,
    bulletDamage: 56,
    bulletSpeed: 1080,
    bulletLife: 1.05,
    bulletRadius: 5,
    attackCooldown: 0.68,
    bulletCount: 1,
    spread: 0,
    description: "Mucho dano",
  },
  {
    name: "Boomer",
    color: "#f4a261",
    maxHealth: 155,
    speed: 260,
    bulletDamage: 30,
    bulletSpeed: 540,
    bulletLife: 0.9,
    bulletRadius: 14,
    attackCooldown: 0.55,
    bulletCount: 2,
    spread: 0.18,
    description: "Doble pesado",
  },
  {
    name: "Aguijon",
    color: "#ffe45e",
    maxHealth: 75,
    speed: 430,
    bulletDamage: 12,
    bulletSpeed: 980,
    bulletLife: 0.58,
    bulletRadius: 5,
    attackCooldown: 0.12,
    bulletCount: 1,
    spread: 0,
    description: "Rafaga rapida",
  },
  {
    name: "Titan",
    color: "#adb5bd",
    maxHealth: 210,
    speed: 235,
    bulletDamage: 24,
    bulletSpeed: 600,
    bulletLife: 0.9,
    bulletRadius: 9,
    attackCooldown: 0.42,
    bulletCount: 1,
    spread: 0,
    description: "Pisoton titan",
  },
  {
    name: "Vortex",
    color: "#5e60ce",
    maxHealth: 115,
    speed: 350,
    bulletDamage: 19,
    bulletSpeed: 760,
    bulletLife: 0.92,
    bulletRadius: 7,
    attackCooldown: 0.42,
    bulletCount: 4,
    spread: 0.18,
    description: "Pulso circular",
  },
  {
    name: "Luma",
    color: "#fff3b0",
    maxHealth: 100,
    speed: 390,
    bulletDamage: 26,
    bulletSpeed: 860,
    bulletLife: 0.8,
    bulletRadius: 7,
    attackCooldown: 0.26,
    bulletCount: 1,
    spread: 0,
    description: "Ligera",
  },
  {
    name: "Raptor",
    color: "#06d6a0",
    maxHealth: 118,
    speed: 410,
    bulletDamage: 21,
    bulletSpeed: 820,
    bulletLife: 0.7,
    bulletRadius: 6,
    attackCooldown: 0.2,
    bulletCount: 2,
    spread: 0.12,
    description: "Zarpazo rapido",
  },
  {
    name: "Kobra",
    color: "#2ecc71",
    maxHealth: 92,
    speed: 375,
    bulletDamage: 15,
    bulletSpeed: 740,
    bulletLife: 1.35,
    bulletRadius: 6,
    attackCooldown: 0.16,
    bulletCount: 1,
    spread: 0,
    description: "Veneno veloz",
  },
  {
    name: "Orion",
    color: "#c77dff",
    maxHealth: 125,
    speed: 300,
    bulletDamage: 48,
    bulletSpeed: 920,
    bulletLife: 0.92,
    bulletRadius: 9,
    attackCooldown: 0.62,
    bulletCount: 1,
    spread: 0,
    description: "Estelar",
  },
  {
    name: "Pixel",
    color: "#4cc9f0",
    maxHealth: 108,
    speed: 365,
    bulletDamage: 11,
    bulletSpeed: 940,
    bulletLife: 0.55,
    bulletRadius: 4,
    attackCooldown: 0.11,
    bulletCount: 2,
    spread: 0.08,
    description: "Micro rafaga",
  },
  {
    name: "Bala",
    color: "#e9c46a",
    maxHealth: 96,
    speed: 340,
    bulletDamage: 64,
    bulletSpeed: 1180,
    bulletLife: 0.78,
    bulletRadius: 5,
    attackCooldown: 0.82,
    bulletCount: 1,
    spread: 0,
    description: "Un disparo",
  },
  {
    name: "Duna",
    color: "#d6a86c",
    maxHealth: 150,
    speed: 305,
    bulletDamage: 18,
    bulletSpeed: 610,
    bulletLife: 1.1,
    bulletRadius: 8,
    attackCooldown: 0.36,
    bulletCount: 3,
    spread: 0.16,
    description: "Arena triple",
  },
  {
    name: "Nebula",
    color: "#9d4edd",
    maxHealth: 112,
    speed: 360,
    bulletDamage: 24,
    bulletSpeed: 790,
    bulletLife: 1.05,
    bulletRadius: 8,
    attackCooldown: 0.31,
    bulletCount: 2,
    spread: 0.28,
    description: "Cosmico",
  },
  {
    name: "Fang",
    color: "#ffafcc",
    maxHealth: 128,
    speed: 390,
    bulletDamage: 34,
    bulletSpeed: 640,
    bulletLife: 0.5,
    bulletRadius: 12,
    attackCooldown: 0.34,
    bulletCount: 1,
    spread: 0,
    description: "Mordida fuerte",
  },
  {
    name: "Prisma",
    color: "#bde0fe",
    maxHealth: 98,
    speed: 350,
    bulletDamage: 14,
    bulletSpeed: 880,
    bulletLife: 0.82,
    bulletRadius: 5,
    attackCooldown: 0.36,
    bulletCount: 5,
    spread: 0.14,
    description: "Cinco rayos",
  },
  {
    name: "Turbo",
    color: "#fb8500",
    maxHealth: 100,
    speed: 540,
    bulletDamage: 16,
    bulletSpeed: 780,
    bulletLife: 0.58,
    bulletRadius: 6,
    attackCooldown: 0.2,
    bulletCount: 1,
    spread: 0,
    description: "Carga turbo",
  },
  {
    name: "Rune",
    color: "#8ecae6",
    maxHealth: 136,
    speed: 305,
    bulletDamage: 31,
    bulletSpeed: 690,
    bulletLife: 1.18,
    bulletRadius: 10,
    attackCooldown: 0.44,
    bulletCount: 1,
    spread: 0,
    description: "Magico",
  },
  {
    name: "Nautic",
    color: "#00b4d8",
    maxHealth: 142,
    speed: 320,
    bulletDamage: 20,
    bulletSpeed: 700,
    bulletLife: 0.94,
    bulletRadius: 8,
    attackCooldown: 0.29,
    bulletCount: 3,
    spread: 0.11,
    description: "Olas",
  },
  {
    name: "Cactus",
    color: "#52b788",
    maxHealth: 165,
    speed: 275,
    bulletDamage: 17,
    bulletSpeed: 760,
    bulletLife: 0.75,
    bulletRadius: 6,
    attackCooldown: 0.24,
    bulletCount: 1,
    spread: 0.2,
    description: "Espinas",
  },
  {
    name: "Magnet",
    color: "#ef476f",
    maxHealth: 118,
    speed: 335,
    bulletDamage: 27,
    bulletSpeed: 720,
    bulletLife: 0.9,
    bulletRadius: 9,
    attackCooldown: 0.33,
    bulletCount: 1,
    spread: 0,
    description: "Atrae y dana",
  },
  {
    name: "Phantom",
    color: "#6c757d",
    maxHealth: 80,
    speed: 470,
    bulletDamage: 38,
    bulletSpeed: 860,
    bulletLife: 0.64,
    bulletRadius: 6,
    attackCooldown: 0.42,
    bulletCount: 1,
    spread: 0,
    description: "Fantasma",
  },
  {
    name: "Nova",
    color: "#ffdd00",
    maxHealth: 122,
    speed: 345,
    bulletDamage: 22,
    bulletSpeed: 820,
    bulletLife: 0.86,
    bulletRadius: 7,
    attackCooldown: 0.5,
    bulletCount: 6,
    spread: 0.16,
    description: "Explosion",
  },
  {
    name: "Solar",
    color: "#ffb703",
    maxHealth: 118,
    speed: 355,
    bulletDamage: 30,
    bulletSpeed: 840,
    bulletLife: 0.92,
    bulletRadius: 9,
    attackCooldown: 0.36,
    bulletCount: 1,
    spread: 0,
    description: "Calor",
  },
  {
    name: "Kraken",
    color: "#3a86ff",
    maxHealth: 170,
    speed: 270,
    bulletDamage: 19,
    bulletSpeed: 640,
    bulletLife: 1.2,
    bulletRadius: 8,
    attackCooldown: 0.46,
    bulletCount: 4,
    spread: 0.2,
    description: "Tentaculos",
  },
  {
    name: "Echo",
    color: "#b8c0ff",
    maxHealth: 104,
    speed: 380,
    bulletDamage: 20,
    bulletSpeed: 760,
    bulletLife: 0.75,
    bulletRadius: 7,
    attackCooldown: 0.22,
    bulletCount: 2,
    spread: 0.32,
    description: "Rebote doble",
  },
  {
    name: "Jade",
    color: "#2a9d8f",
    maxHealth: 130,
    speed: 340,
    bulletDamage: 8,
    bulletSpeed: 800,
    bulletLife: 1.15,
    bulletRadius: 8,
    attackCooldown: 0.24,
    bulletCount: 1,
    spread: 0,
    description: "Preciso",
  },
  {
    name: "Cometa",
    color: "#f72585",
    maxHealth: 88,
    speed: 515,
    bulletDamage: 29,
    bulletSpeed: 1020,
    bulletLife: 0.6,
    bulletRadius: 6,
    attackCooldown: 0.32,
    bulletCount: 1,
    spread: 0,
    description: "Embestida cometa",
  },
  {
    name: "Onix",
    color: "#495057",
    maxHealth: 190,
    speed: 250,
    bulletDamage: 36,
    bulletSpeed: 560,
    bulletLife: 1.05,
    bulletRadius: 13,
    attackCooldown: 0.58,
    bulletCount: 1,
    spread: 0,
    description: "Golpe pesado",
  },
  {
    name: "Draco",
    color: "#d00000",
    maxHealth: 135,
    speed: 330,
    bulletDamage: 18,
    bulletSpeed: 700,
    bulletLife: 0.72,
    bulletRadius: 7,
    attackCooldown: 0.44,
    bulletCount: 5,
    spread: 0.18,
    description: "Aliento",
  },
  {
    name: "Bunker",
    color: "#6c584c",
    maxHealth: 240,
    speed: 210,
    bulletDamage: 20,
    bulletSpeed: 580,
    bulletLife: 0.9,
    bulletRadius: 10,
    attackCooldown: 0.5,
    bulletCount: 1,
    spread: 0,
    description: "Onda defensiva",
  },
  {
    name: "Chispa",
    color: "#ffd60a",
    maxHealth: 94,
    speed: 430,
    bulletDamage: 10,
    bulletSpeed: 980,
    bulletLife: 0.52,
    bulletRadius: 4,
    attackCooldown: 0.09,
    bulletCount: 1,
    spread: 0,
    description: "Ultra rafaga",
  },
  {
    name: "Zenit",
    color: "#ffffff",
    maxHealth: 115,
    speed: 360,
    bulletDamage: 40,
    bulletSpeed: 900,
    bulletLife: 0.86,
    bulletRadius: 8,
    attackCooldown: 0.52,
    bulletCount: 3,
    spread: 0.1,
    description: "Elite",
  },
  {
    name: "Astra",
    color: "#7209b7",
    maxHealth: 102,
    speed: 395,
    bulletDamage: 27,
    bulletSpeed: 870,
    bulletLife: 0.9,
    bulletRadius: 7,
    attackCooldown: 0.27,
    bulletCount: 2,
    spread: 0.18,
    description: "Galaxia",
  },
  {
    name: "Ferro",
    color: "#8d99ae",
    maxHealth: 185,
    speed: 255,
    bulletDamage: 44,
    bulletSpeed: 620,
    bulletLife: 0.96,
    bulletRadius: 12,
    attackCooldown: 0.54,
    bulletCount: 1,
    spread: 0,
    description: "Hierro",
  },
  {
    name: "Magma",
    color: "#e85d04",
    maxHealth: 140,
    speed: 300,
    bulletDamage: 29,
    bulletSpeed: 650,
    bulletLife: 0.9,
    bulletRadius: 12,
    attackCooldown: 0.4,
    bulletCount: 2,
    spread: 0.14,
    description: "Lava",
  },
  {
    name: "Toxic",
    color: "#70e000",
    maxHealth: 98,
    speed: 365,
    bulletDamage: 13,
    bulletSpeed: 760,
    bulletLife: 1.15,
    bulletRadius: 6,
    attackCooldown: 0.18,
    bulletCount: 2,
    spread: 0.1,
    description: "Toxico",
  },
  {
    name: "Boreal",
    color: "#a2d2ff",
    maxHealth: 126,
    speed: 335,
    bulletDamage: 23,
    bulletSpeed: 720,
    bulletLife: 1.3,
    bulletRadius: 8,
    attackCooldown: 0.33,
    bulletCount: 3,
    spread: 0.12,
    description: "Aurora",
  },
  {
    name: "Sable",
    color: "#2b2d42",
    maxHealth: 84,
    speed: 490,
    bulletDamage: 45,
    bulletSpeed: 940,
    bulletLife: 0.55,
    bulletRadius: 5,
    attackCooldown: 0.5,
    bulletCount: 1,
    spread: 0,
    description: "Sigilo",
  },
  {
    name: "Quasar",
    color: "#f15bb5",
    maxHealth: 116,
    speed: 350,
    bulletDamage: 18,
    bulletSpeed: 830,
    bulletLife: 0.82,
    bulletRadius: 6,
    attackCooldown: 0.42,
    bulletCount: 5,
    spread: 0.2,
    description: "Pulso de energia",
  },
  {
    name: "Mantis",
    color: "#95d5b2",
    maxHealth: 105,
    speed: 445,
    bulletDamage: 36,
    bulletSpeed: 520,
    bulletLife: 0.28,
    bulletRadius: 10,
    attackCooldown: 0.24,
    bulletCount: 2,
    spread: 0.34,
    description: "Cuchillas cuerpo a cuerpo",
  },
  {
    name: "Golem",
    color: "#7f5539",
    maxHealth: 260,
    speed: 195,
    bulletDamage: 34,
    bulletSpeed: 500,
    bulletLife: 1,
    bulletRadius: 15,
    attackCooldown: 0.7,
    bulletCount: 1,
    spread: 0,
    description: "Terremoto de roca",
  },
  {
    name: "Sprite",
    color: "#caffbf",
    maxHealth: 72,
    speed: 560,
    bulletDamage: 9,
    bulletSpeed: 990,
    bulletLife: 0.5,
    bulletRadius: 4,
    attackCooldown: 0.08,
    bulletCount: 1,
    spread: 0,
    description: "Mini",
  },
  {
    name: "Lobo",
    color: "#9aa0a6",
    maxHealth: 126,
    speed: 455,
    bulletDamage: 33,
    bulletSpeed: 760,
    bulletLife: 0.48,
    bulletRadius: 10,
    attackCooldown: 0.34,
    bulletCount: 1,
    spread: 0,
    description: "Mordisco cercano",
  },
  {
    name: "Escorpion",
    color: "#c77d42",
    maxHealth: 138,
    speed: 335,
    bulletDamage: 14,
    bulletSpeed: 720,
    bulletLife: 1.1,
    bulletRadius: 7,
    attackCooldown: 0.22,
    bulletCount: 2,
    spread: 0.1,
    description: "Aguijon venenoso",
  },
  {
    name: "Tortuga",
    color: "#588157",
    maxHealth: 230,
    speed: 205,
    bulletDamage: 31,
    bulletSpeed: 560,
    bulletLife: 0.98,
    bulletRadius: 12,
    attackCooldown: 0.58,
    bulletCount: 1,
    spread: 0,
    description: "Caparazon",
  },
  {
    name: "Tiburon",
    color: "#4cc9f0",
    maxHealth: 150,
    speed: 390,
    bulletDamage: 42,
    bulletSpeed: 820,
    bulletLife: 0.58,
    bulletRadius: 9,
    attackCooldown: 0.46,
    bulletCount: 1,
    spread: 0,
    description: "Mordida de tiburon",
  },
  {
    name: "Cuervo",
    color: "#22223b",
    maxHealth: 82,
    speed: 520,
    bulletDamage: 18,
    bulletSpeed: 940,
    bulletLife: 0.64,
    bulletRadius: 5,
    attackCooldown: 0.18,
    bulletCount: 2,
    spread: 0.22,
    description: "Plumas",
  },
  {
    name: "Fenix",
    color: "#ff7b00",
    maxHealth: 112,
    speed: 405,
    bulletDamage: 26,
    bulletSpeed: 850,
    bulletLife: 0.86,
    bulletRadius: 8,
    attackCooldown: 0.32,
    bulletCount: 3,
    spread: 0.18,
    description: "Fuego alado",
  },
  {
    name: "Samurai",
    color: "#d90429",
    maxHealth: 118,
    speed: 380,
    bulletDamage: 48,
    bulletSpeed: 680,
    bulletLife: 0.45,
    bulletRadius: 11,
    attackCooldown: 0.52,
    bulletCount: 1,
    spread: 0,
    description: "Tajo de katana",
  },
  {
    name: "Centella",
    color: "#f9dc5c",
    maxHealth: 86,
    speed: 575,
    bulletDamage: 13,
    bulletSpeed: 1020,
    bulletLife: 0.5,
    bulletRadius: 5,
    attackCooldown: 0.1,
    bulletCount: 1,
    spread: 0,
    description: "Carga relampago",
  },
  {
    name: "Ninja",
    color: "#1f2937",
    maxHealth: 82,
    speed: 535,
    bulletDamage: 34,
    bulletSpeed: 900,
    bulletLife: 0.5,
    bulletRadius: 6,
    attackCooldown: 0.32,
    bulletCount: 1,
    spread: 0,
    description: "Corte veloz",
  },
  {
    name: "Vampiro",
    color: "#7f1d1d",
    maxHealth: 116,
    speed: 380,
    bulletDamage: 28,
    bulletSpeed: 720,
    bulletLife: 0.72,
    bulletRadius: 8,
    attackCooldown: 0.34,
    bulletCount: 1,
    spread: 0,
    description: "Drenaje vital",
  },
  {
    name: "Martillo",
    color: "#64748b",
    maxHealth: 178,
    speed: 255,
    bulletDamage: 46,
    bulletSpeed: 560,
    bulletLife: 0.7,
    bulletRadius: 12,
    attackCooldown: 0.62,
    bulletCount: 1,
    spread: 0,
    description: "Martillazo",
  },
  {
    name: "Arquero",
    color: "#84cc16",
    maxHealth: 92,
    speed: 355,
    bulletDamage: 52,
    bulletSpeed: 1160,
    bulletLife: 1.05,
    bulletRadius: 5,
    attackCooldown: 0.66,
    bulletCount: 1,
    spread: 0,
    description: "Flecha precisa",
  },
  {
    name: "Medusa",
    color: "#22c55e",
    maxHealth: 104,
    speed: 330,
    bulletDamage: 15,
    bulletSpeed: 740,
    bulletLife: 1.2,
    bulletRadius: 7,
    attackCooldown: 0.24,
    bulletCount: 3,
    spread: 0.14,
    description: "Veneno triple",
  },
  {
    name: "Trueno",
    color: "#fde047",
    maxHealth: 112,
    speed: 405,
    bulletDamage: 24,
    bulletSpeed: 980,
    bulletLife: 0.74,
    bulletRadius: 7,
    attackCooldown: 0.26,
    bulletCount: 2,
    spread: 0.12,
    description: "Descarga doble",
  },
  {
    name: "Hielo",
    color: "#bae6fd",
    maxHealth: 130,
    speed: 300,
    bulletDamage: 27,
    bulletSpeed: 640,
    bulletLife: 1.35,
    bulletRadius: 10,
    attackCooldown: 0.4,
    bulletCount: 1,
    spread: 0,
    description: "Cristal lento",
  },
  {
    name: "Lanza",
    color: "#facc15",
    maxHealth: 122,
    speed: 370,
    bulletDamage: 40,
    bulletSpeed: 760,
    bulletLife: 0.5,
    bulletRadius: 8,
    attackCooldown: 0.42,
    bulletCount: 1,
    spread: 0,
    description: "Estocada larga",
  },
  {
    name: "Flor",
    color: "#f9a8d4",
    maxHealth: 98,
    speed: 360,
    bulletDamage: 13,
    bulletSpeed: 730,
    bulletLife: 1.05,
    bulletRadius: 6,
    attackCooldown: 0.18,
    bulletCount: 4,
    spread: 0.16,
    description: "Polen venenoso",
  },
  {
    name: "Tormenta",
    color: "#60a5fa",
    maxHealth: 118,
    speed: 390,
    bulletDamage: 18,
    bulletSpeed: 820,
    bulletLife: 0.86,
    bulletRadius: 7,
    attackCooldown: 0.36,
    bulletCount: 5,
    spread: 0.2,
    description: "Rafaga circular",
  },
  {
    name: "Robot",
    color: "#94a3b8",
    maxHealth: 168,
    speed: 285,
    bulletDamage: 22,
    bulletSpeed: 860,
    bulletLife: 0.82,
    bulletRadius: 7,
    attackCooldown: 0.16,
    bulletCount: 1,
    spread: 0,
    description: "Laser rapido",
  },
  {
    name: "Minero",
    color: "#a16207",
    maxHealth: 150,
    speed: 315,
    bulletDamage: 36,
    bulletSpeed: 590,
    bulletLife: 0.9,
    bulletRadius: 12,
    attackCooldown: 0.5,
    bulletCount: 1,
    spread: 0,
    description: "Pico rompe muros",
  },
  {
    name: "Bruja",
    color: "#9333ea",
    maxHealth: 90,
    speed: 345,
    bulletDamage: 16,
    bulletSpeed: 700,
    bulletLife: 1.3,
    bulletRadius: 8,
    attackCooldown: 0.28,
    bulletCount: 2,
    spread: 0.18,
    description: "Maleficio",
  },
  {
    name: "Paladin",
    color: "#f8fafc",
    maxHealth: 190,
    speed: 270,
    bulletDamage: 34,
    bulletSpeed: 640,
    bulletLife: 0.65,
    bulletRadius: 11,
    attackCooldown: 0.48,
    bulletCount: 1,
    spread: 0,
    description: "Golpe sagrado",
  },
  {
    name: "Dinamita",
    color: "#dc2626",
    maxHealth: 106,
    speed: 325,
    bulletDamage: 20,
    bulletSpeed: 650,
    bulletLife: 0.82,
    bulletRadius: 9,
    attackCooldown: 0.52,
    bulletCount: 2,
    spread: 0.1,
    description: "Explosion doble",
  },
  {
    name: "Cristal",
    color: "#67e8f9",
    maxHealth: 118,
    speed: 340,
    bulletDamage: 18,
    bulletSpeed: 870,
    bulletLife: 0.85,
    bulletRadius: 6,
    attackCooldown: 0.34,
    bulletCount: 5,
    spread: 0.12,
    description: "Fragmentos",
  },
  {
    name: "Mercurio",
    color: "#cbd5e1",
    maxHealth: 96,
    speed: 520,
    bulletDamage: 20,
    bulletSpeed: 950,
    bulletLife: 0.58,
    bulletRadius: 5,
    attackCooldown: 0.2,
    bulletCount: 1,
    spread: 0,
    description: "Liquido veloz",
  },
  {
    name: "Obsidiana",
    color: "#18181b",
    maxHealth: 205,
    speed: 235,
    bulletDamage: 38,
    bulletSpeed: 540,
    bulletLife: 1.02,
    bulletRadius: 13,
    attackCooldown: 0.6,
    bulletCount: 1,
    spread: 0,
    description: "Roca oscura",
  },
  {
    name: "Relampago",
    color: "#fef08a",
    maxHealth: 84,
    speed: 590,
    bulletDamage: 12,
    bulletSpeed: 1060,
    bulletLife: 0.48,
    bulletRadius: 5,
    attackCooldown: 0.1,
    bulletCount: 1,
    spread: 0,
    description: "Carga electrica",
  },
  {
    name: "Guardian",
    color: "#38bdf8",
    maxHealth: 220,
    speed: 225,
    bulletDamage: 26,
    bulletSpeed: 620,
    bulletLife: 0.9,
    bulletRadius: 10,
    attackCooldown: 0.48,
    bulletCount: 1,
    spread: 0,
    description: "Escudo cercano",
  },
  {
    name: "Sombra",
    color: "#312e81",
    maxHealth: 78,
    speed: 540,
    bulletDamage: 42,
    bulletSpeed: 900,
    bulletLife: 0.56,
    bulletRadius: 5,
    attackCooldown: 0.46,
    bulletCount: 1,
    spread: 0,
    description: "Corte oscuro",
  },
  {
    name: "Aqua",
    color: "#06b6d4",
    maxHealth: 124,
    speed: 360,
    bulletDamage: 19,
    bulletSpeed: 720,
    bulletLife: 1,
    bulletRadius: 8,
    attackCooldown: 0.28,
    bulletCount: 3,
    spread: 0.12,
    description: "Chorro triple",
  },
  {
    name: "Hada",
    color: "#f0abfc",
    maxHealth: 74,
    speed: 555,
    bulletDamage: 10,
    bulletSpeed: 930,
    bulletLife: 0.72,
    bulletRadius: 5,
    attackCooldown: 0.12,
    bulletCount: 2,
    spread: 0.12,
    description: "Polvo magico",
  },
  {
    name: "Rayo",
    color: "#fbbf24",
    maxHealth: 90,
    speed: 560,
    bulletDamage: 14,
    bulletSpeed: 1040,
    bulletLife: 0.52,
    bulletRadius: 5,
    attackCooldown: 0.12,
    bulletCount: 1,
    spread: 0,
    description: "Carga rayo",
  },
  {
    name: "Terra",
    color: "#65a30d",
    maxHealth: 176,
    speed: 260,
    bulletDamage: 33,
    bulletSpeed: 580,
    bulletLife: 0.96,
    bulletRadius: 12,
    attackCooldown: 0.5,
    bulletCount: 1,
    spread: 0,
    description: "Golpe de tierra",
  },
  {
    name: "Venus",
    color: "#fb7185",
    maxHealth: 110,
    speed: 335,
    bulletDamage: 14,
    bulletSpeed: 700,
    bulletLife: 1.25,
    bulletRadius: 7,
    attackCooldown: 0.22,
    bulletCount: 3,
    spread: 0.16,
    description: "Lianas toxicas",
  },
  {
    name: "Meteorito",
    color: "#f97316",
    maxHealth: 138,
    speed: 310,
    bulletDamage: 34,
    bulletSpeed: 740,
    bulletLife: 0.86,
    bulletRadius: 11,
    attackCooldown: 0.5,
    bulletCount: 1,
    spread: 0,
    description: "Impacto explosivo",
  },
  {
    name: "Granito",
    color: "#78716c",
    maxHealth: 235,
    speed: 205,
    bulletDamage: 31,
    bulletSpeed: 520,
    bulletLife: 1,
    bulletRadius: 14,
    attackCooldown: 0.64,
    bulletCount: 1,
    spread: 0,
    description: "Pisoton rocoso",
  },
  {
    name: "Plasma",
    color: "#a855f7",
    maxHealth: 108,
    speed: 385,
    bulletDamage: 21,
    bulletSpeed: 900,
    bulletLife: 0.74,
    bulletRadius: 7,
    attackCooldown: 0.26,
    bulletCount: 2,
    spread: 0.22,
    description: "Bolas de plasma",
  },
  {
    name: "Espectro",
    color: "#64748b",
    maxHealth: 76,
    speed: 570,
    bulletDamage: 36,
    bulletSpeed: 880,
    bulletLife: 0.58,
    bulletRadius: 5,
    attackCooldown: 0.38,
    bulletCount: 1,
    spread: 0,
    description: "Golpe invisible",
  },
  {
    name: "Soldado",
    color: "#4d7c0f",
    maxHealth: 128,
    speed: 350,
    bulletDamage: 25,
    bulletSpeed: 870,
    bulletLife: 0.86,
    bulletRadius: 7,
    attackCooldown: 0.24,
    bulletCount: 1,
    spread: 0,
    description: "Rifle tactico",
  },
  {
    name: "Medico",
    color: "#f43f5e",
    maxHealth: 112,
    speed: 365,
    bulletDamage: 18,
    bulletSpeed: 760,
    bulletLife: 0.9,
    bulletRadius: 7,
    attackCooldown: 0.28,
    bulletCount: 2,
    spread: 0.1,
    description: "Disparo de apoyo",
  },
  {
    name: "Ingeniera",
    color: "#f59e0b",
    maxHealth: 134,
    speed: 325,
    bulletDamage: 21,
    bulletSpeed: 820,
    bulletLife: 0.82,
    bulletRadius: 8,
    attackCooldown: 0.18,
    bulletCount: 1,
    spread: 0,
    description: "Herramienta laser",
  },
  {
    name: "Piloto",
    color: "#38bdf8",
    maxHealth: 96,
    speed: 515,
    bulletDamage: 16,
    bulletSpeed: 940,
    bulletLife: 0.58,
    bulletRadius: 5,
    attackCooldown: 0.16,
    bulletCount: 2,
    spread: 0.16,
    description: "Maniobra rapida",
  },
  {
    name: "Vaquero",
    color: "#b45309",
    maxHealth: 104,
    speed: 375,
    bulletDamage: 46,
    bulletSpeed: 1040,
    bulletLife: 0.74,
    bulletRadius: 5,
    attackCooldown: 0.58,
    bulletCount: 1,
    spread: 0,
    description: "Revolver preciso",
  },
  {
    name: "Pirata",
    color: "#0f766e",
    maxHealth: 142,
    speed: 310,
    bulletDamage: 30,
    bulletSpeed: 620,
    bulletLife: 0.9,
    bulletRadius: 12,
    attackCooldown: 0.5,
    bulletCount: 2,
    spread: 0.18,
    description: "Canones cortos",
  },
  {
    name: "Gladiador",
    color: "#b91c1c",
    maxHealth: 180,
    speed: 285,
    bulletDamage: 44,
    bulletSpeed: 560,
    bulletLife: 0.52,
    bulletRadius: 12,
    attackCooldown: 0.54,
    bulletCount: 1,
    spread: 0,
    description: "Lanza de arena",
  },
  {
    name: "Boxeador",
    color: "#ef4444",
    maxHealth: 165,
    speed: 400,
    bulletDamage: 38,
    bulletSpeed: 520,
    bulletLife: 0.36,
    bulletRadius: 14,
    attackCooldown: 0.3,
    bulletCount: 2,
    spread: 0.26,
    description: "Combo cercano",
  },
  {
    name: "Cazador",
    color: "#166534",
    maxHealth: 102,
    speed: 390,
    bulletDamage: 54,
    bulletSpeed: 1120,
    bulletLife: 1,
    bulletRadius: 5,
    attackCooldown: 0.7,
    bulletCount: 1,
    spread: 0,
    description: "Tiro de caza",
  },
  {
    name: "Alquimista",
    color: "#8b5cf6",
    maxHealth: 108,
    speed: 345,
    bulletDamage: 15,
    bulletSpeed: 710,
    bulletLife: 1.18,
    bulletRadius: 8,
    attackCooldown: 0.24,
    bulletCount: 3,
    spread: 0.16,
    description: "Pociones toxicas",
  },
  {
    name: "Artillero",
    color: "#475569",
    maxHealth: 156,
    speed: 270,
    bulletDamage: 24,
    bulletSpeed: 720,
    bulletLife: 0.95,
    bulletRadius: 10,
    attackCooldown: 0.42,
    bulletCount: 4,
    spread: 0.12,
    description: "Salva pesada",
  },
  {
    name: "Centurion",
    color: "#d97706",
    maxHealth: 205,
    speed: 245,
    bulletDamage: 35,
    bulletSpeed: 600,
    bulletLife: 0.78,
    bulletRadius: 11,
    attackCooldown: 0.5,
    bulletCount: 1,
    spread: 0,
    description: "Escudo imperial",
  },
];

const characterRanking: CharacterName[] = [
  "Sprite",
  "Hada",
  "Chispa",
  "Centella",
  "Rayo",
  "Relampago",
  "Pixel",
  "Aguijon",
  "Toxic",
  "Jade",
  "Kobra",
  "Luma",
  "Voltio",
  "Phantom",
  "Cuervo",
  "Sable",
  "Cometa",
  "Ninja",
  "Sombra",
  "Fang",
  "Piloto",
  "Nox",
  "Raptor",
  "Mercurio",
  "Turbo",
  "Blitz",
  "Soldado",
  "Echo",
  "Curix",
  "Medico",
  "Glacial",
  "Nautic",
  "Boreal",
  "Prisma",
  "Lobo",
  "Robot",
  "Duna",
  "Aqua",
  "Flor",
  "Venus",
  "Poseidon",
  "Vortex",
  "Ingeniera",
  "Nebula",
  "Plasma",
  "Rune",
  "Magnet",
  "Astra",
  "Trueno",
  "Solar",
  "Bruja",
  "Draco",
  "Mantis",
  "Lanza",
  "Escorpion",
  "Alquimista",
  "Inferno",
  "Medusa",
  "Zenit",
  "Quasar",
  "Orion",
  "Arquero",
  "Vaquero",
  "Cactus",
  "Boomer",
  "Mira",
  "Bala",
  "Cazador",
  "Muro",
  "Vampiro",
  "Kraken",
  "Tiburon",
  "Pirata",
  "Dinamita",
  "Cristal",
  "Hielo",
  "Onix",
  "Magma",
  "Ferro",
  "Boxeador",
  "Minero",
  "Paladin",
  "Bunker",
  "Titan",
  "Tortuga",
  "Martillo",
  "Artillero",
  "Terra",
  "Samurai",
  "Gladiador",
  "Fenix",
  "Golem",
  "Guardian",
  "Centurion",
  "Obsidiana",
  "Meteorito",
  "Granito",
  "Nova",
  "Tormenta",
  "Espectro",
];

const rankedCharacters = [...characters].sort((left, right) => getCharacterRank(left.name) - getCharacterRank(right.name));
const characterLevels = new Map<CharacterName, number>(characters.map((character) => [character.name, 1]));
const pets: Pet[] = characters.map((character) => ({
  characterName: character.name,
  name: `Mini ${character.name}`,
  color: character.color,
  price: 450,
}));

const keys = new Set<string>();
const pointer = {
  position: { x: world.width / 2 + 160, y: world.height / 2 },
  screen: { x: 0, y: 0 },
  pressed: false,
};

const player: Fighter = {
  id: 0,
  teamId: 0,
  name: "Blitz",
  position: { ...playerStartPosition },
  velocity: { x: 0, y: 0 },
  radius: 28,
  speed: 360,
  health: 120,
  maxHealth: 120,
  aim: { x: 1, y: 0 },
  cooldown: 0,
  color: "#ffd166",
  bulletDamage: 28,
  bulletSpeed: 760,
  bulletLife: 0.85,
  bulletRadius: 8,
  attackCooldown: 0.28,
  bulletCount: 1,
  spread: 0,
  poisonTime: 0,
  poisonDamagePerSecond: 0,
  searchTarget: undefined,
  stuckTimer: 0,
  avoidDirection: { x: 0, y: 0 },
  avoidTimer: 0,
  contactDamageCooldown: 0,
  level: 1,
  ammo: maxAmmo,
  reloadProgress: 0,
  respawnTimer: 0,
  ultimateCharge: 0,
};

const obstacleLayout: RectZone[] = [
  { x: 260, y: 220, width: 260, height: 90 },
  { x: 850, y: 150, width: 140, height: 240 },
  { x: 1450, y: 240, width: 330, height: 85 },
  { x: 2150, y: 420, width: 120, height: 330 },
  { x: 3100, y: 260, width: 380, height: 90 },
  { x: 3720, y: 520, width: 130, height: 360 },
  { x: 340, y: 720, width: 150, height: 300 },
  { x: 980, y: 650, width: 170, height: 120 },
  { x: 1470, y: 780, width: 170, height: 120 },
  { x: 2380, y: 840, width: 420, height: 110 },
  { x: 3160, y: 1080, width: 180, height: 260 },
  { x: 1840, y: 980, width: 320, height: 120 },
  { x: 680, y: 1260, width: 320, height: 90 },
  { x: 1450, y: 1320, width: 170, height: 190 },
  { x: 2120, y: 1360, width: 250, height: 90 },
  { x: 2740, y: 1500, width: 360, height: 120 },
  { x: 3540, y: 1620, width: 210, height: 260 },
  { x: 260, y: 1840, width: 370, height: 100 },
  { x: 980, y: 2020, width: 160, height: 300 },
  { x: 1620, y: 2180, width: 400, height: 90 },
  { x: 2380, y: 2240, width: 180, height: 260 },
  { x: 3220, y: 2240, width: 450, height: 110 },
];

const bushes: RectZone[] = [
  { x: 560, y: 420, width: 360, height: 130 },
  { x: 1180, y: 420, width: 210, height: 190 },
  { x: 1760, y: 230, width: 420, height: 150 },
  { x: 2660, y: 340, width: 300, height: 210 },
  { x: 3460, y: 180, width: 420, height: 170 },
  { x: 220, y: 1120, width: 260, height: 230 },
  { x: 1010, y: 1010, width: 470, height: 170 },
  { x: 1640, y: 1220, width: 190, height: 270 },
  { x: 2140, y: 800, width: 330, height: 210 },
  { x: 2840, y: 720, width: 410, height: 190 },
  { x: 3520, y: 1060, width: 280, height: 250 },
  { x: 760, y: 1480, width: 170, height: 90 },
  { x: 2280, y: 1320, width: 120, height: 260 },
  { x: 420, y: 2280, width: 440, height: 160 },
  { x: 1240, y: 2460, width: 300, height: 190 },
  { x: 1980, y: 1880, width: 470, height: 180 },
  { x: 2860, y: 1960, width: 260, height: 300 },
  { x: 3620, y: 2400, width: 360, height: 180 },
];

let bots: Fighter[] = [];
let bullets: Bullet[] = [];
let slashes: Slash[] = [];
let sparks: Spark[] = [];
let medkits: Medkit[] = [];
let activePet: PetEntity | undefined;
let heistBoxes: HeistBox[] = [];
let browballBall: BrowballBall = createBrowballBall();
let browballGoals: BrowballGoal[] = createBrowballGoals();
let obstacles: Obstacle[] = createObstacles();
let lastFrameTime = performance.now();
let width = 0;
let height = 0;
let wave = 1;
let defeated = false;
let gameState: "menu" | "characters" | "shop" | "buffies" | "playing" | "gameOver" | "victory" = "menu";
let returnToMenuTimer = 0;
let selectedDifficulty: Difficulty = difficulties[1]!;
let selectedGameMode: GameModeName = "Solo";
let selectedCharacter: Character = characters[0]!;
const selectedSkins = new Map<CharacterName, SkinName>(characters.map((character) => [character.name, "Basica"]));
const unlockedSkinKeys = new Set<string>(characters.map((character) => getSkinKey(character.name, "Basica")));
const unlockedPetCharacterNames = new Set<CharacterName>();
let selectedPetCharacterName: CharacterName | undefined;
let difficultyMenuOpen = false;
let characterMenuOpen = false;
const characterTrophies = new Map<CharacterName, number>(characters.map((character) => [character.name, 0]));
let coins = 0;
let rewardedTrophySteps = 0;
let finalPlacement: number | undefined;
let finalTrophyChange = 0;
let survivePromptTimer = 0;
let survivePromptShown = false;
let stormTime = 0;
let playerRespawnTimer = 0;
let characterScrollY = 0;
let ultimateAiming = false;
let knockoutPlayerRounds = 0;
let knockoutEnemyRounds = 0;
let knockoutRoundEndTimer = 0;
let knockoutRoundMessage = "";
let browballPlayerGoals = 0;
let browballEnemyGoals = 0;
let browballGoalTimer = 0;
let browballGoalMessage = "";
let selectedBuffie: BuffieName | undefined;
let rouletteSpinning = false;
let rouletteSpinProgress = 0;
let rouletteRotation = 0;
let rouletteTargetIndex = 0;
let rouletteMessage = "Gira la ruleta: el buffie saldra a suerte";
const gameModeRotation: GameModeName[] = ["Solo", "Duo", "Atraco", "Noqueo", "Browball"];
let activeRotationHour = getRotationHour();
let activeHourlyGameMode = getHourlyGameMode(activeRotationHour);
selectedGameMode = activeHourlyGameMode;

const missionPool: MissionTemplate[] = [
  { title: "Juega 2 partidas", type: "play", target: 2, rewardCoins: 110 },
  { title: "Juega 3 partidas", type: "play", target: 3, rewardCoins: 150 },
  { title: "Juega 5 partidas", type: "play", target: 5, rewardCoins: 240 },
  { title: "Gana 1 partida", type: "win", target: 1, rewardCoins: 250 },
  { title: "Gana 2 partidas", type: "win", target: 2, rewardCoins: 430 },
  { title: "Elimina 3 rivales", type: "eliminate", target: 3, rewardCoins: 140 },
  { title: "Elimina 5 rivales", type: "eliminate", target: 5, rewardCoins: 200 },
  { title: "Elimina 8 rivales", type: "eliminate", target: 8, rewardCoins: 300 },
  { title: "Recoge 2 botiquines", type: "heal", target: 2, rewardCoins: 110 },
  { title: "Recoge 3 botiquines", type: "heal", target: 3, rewardCoins: 150 },
  { title: "Recoge 5 botiquines", type: "heal", target: 5, rewardCoins: 240 },
];
let missions: Mission[] = createHourlyMissions(activeRotationHour);

const buffiePrizes: BuffiePrize[] = [
  { name: "Vida extra", description: "+15% de vida inicial", color: "#49d17d", lane: 0 },
  { name: "Municion", description: "Recarga mas rapido", color: "#ffd60a", lane: 1 },
  { name: "Velocidad", description: "+10% de movimiento", color: "#38bdf8", lane: 2 },
  { name: "Ulti", description: "La ulti carga antes", color: "#f59e0b", lane: 3 },
  { name: "Mega vida", description: "+25% de vida inicial", color: "#16a34a", lane: 4 },
  { name: "Botas", description: "+15% de movimiento", color: "#0ea5e9", lane: 5 },
  { name: "Super recarga", description: "Recarga mucho mas rapido", color: "#fde047", lane: 6 },
  { name: "Dano", description: "+15% de dano", color: "#ef4444", lane: 7 },
  { name: "Escudo", description: "+10% vida y dano reducido", color: "#60a5fa", lane: 8 },
  { name: "Critico", description: "A veces haces mas dano", color: "#fb7185", lane: 9 },
  { name: "Robo vida", description: "Te curas al golpear", color: "#dc2626", lane: 10 },
  { name: "Municion inicial", description: "Empiezas con ulti y municion llena", color: "#facc15", lane: 11 },
  { name: "Ulti inicial", description: "Empiezas con la ulti lista", color: "#f97316", lane: 12 },
  { name: "Curacion", description: "Los botiquines curan mas", color: "#86efac", lane: 13 },
  { name: "Bala grande", description: "Proyectiles mas grandes", color: "#e879f9", lane: 14 },
  { name: "Alcance", description: "Tus disparos llegan mas lejos", color: "#a78bfa", lane: 15 },
  { name: "Rompe muros", description: "Tus tiros rompen paredes", color: "#a16207", lane: 16 },
  { name: "Explosivo", description: "Tus disparos explotan", color: "#fb923c", lane: 17 },
  { name: "Veneno", description: "Tus disparos envenenan", color: "#70e000", lane: 18 },
  { name: "Rebote", description: "Tus disparos rebotan", color: "#b8c0ff", lane: 19 },
  { name: "Rapidez", description: "Disparas mas seguido", color: "#fef08a", lane: 20 },
  { name: "Tanque", description: "Muchisima vida, menos velocidad", color: "#94a3b8", lane: 21 },
  { name: "Furia", description: "Mas dano y menos vida", color: "#b91c1c", lane: 22 },
  { name: "Precision", description: "Balas mas rapidas y precisas", color: "#f8fafc", lane: 23 },
  { name: "Suerte", description: "Buffie sorpresa equilibrado", color: "#f0abfc", lane: 24 },
];
let hourlyBuffiePrizes: BuffiePrize[] = createHourlyBuffiePrizes(activeRotationHour);

const playButton: MenuButton = {
  x: 0,
  y: 0,
  width: 220,
  height: 62,
};

const soloModeButton: MenuButton = {
  x: 0,
  y: 0,
  width: 130,
  height: 38,
};

const duoModeButton: MenuButton = {
  x: 0,
  y: 0,
  width: 130,
  height: 38,
};

const heistModeButton: MenuButton = {
  x: 0,
  y: 0,
  width: 130,
  height: 38,
};

const knockoutModeButton: MenuButton = {
  x: 0,
  y: 0,
  width: 130,
  height: 38,
};

const browballModeButton: MenuButton = {
  x: 0,
  y: 0,
  width: 130,
  height: 38,
};

const difficultyButton: MenuButton = {
  x: 0,
  y: 0,
  width: 260,
  height: 54,
};

const difficultyOptionButtons: Array<MenuButton & { difficulty: Difficulty }> = difficulties.map((difficulty) => ({
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  difficulty,
}));

const trophyCounter: MenuButton = {
  x: 0,
  y: 0,
  width: 118,
  height: 38,
};

const coinCounter: MenuButton = {
  x: 0,
  y: 0,
  width: 118,
  height: 38,
};

const characterButton: MenuButton = {
  x: 0,
  y: 0,
  width: 150,
  height: 38,
};

const shopButton: MenuButton = {
  x: 0,
  y: 0,
  width: 110,
  height: 38,
};

const buffiesButton: MenuButton = {
  x: 0,
  y: 0,
  width: 110,
  height: 38,
};

const backButton: MenuButton = {
  x: 0,
  y: 0,
  width: 110,
  height: 38,
};

const upgradeButton: MenuButton = {
  x: 0,
  y: 0,
  width: 190,
  height: 42,
};

const ultimateButton: MenuButton = {
  x: 0,
  y: 0,
  width: 82,
  height: 82,
};

const rouletteSpinButton: MenuButton = {
  x: 0,
  y: 0,
  width: 128,
  height: 46,
};

const skinOptionButtons: Array<MenuButton & { skin: Skin }> = skins.map((skin) => ({
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  skin,
}));

const shopSkinButtons: Array<MenuButton & { skin: Skin }> = skins.map((skin) => ({
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  skin,
}));

const shopPetButton: MenuButton = {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
};

const characterOptionButtons: Array<MenuButton & { character: Character }> = rankedCharacters.map((character) => ({
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  character,
}));

function getRotationHour(): number {
  return Math.floor(Date.now() / 3600000);
}

function getRotationTimeLeftText(): string {
  const millisecondsLeft = 3600000 - (Date.now() % 3600000);
  const minutes = Math.max(0, Math.floor(millisecondsLeft / 60000));
  const seconds = Math.max(0, Math.floor((millisecondsLeft % 60000) / 1000));
  return minutes > 0 ? `${minutes}m` : `${seconds}s`;
}

function getHourlyGameMode(hour: number): GameModeName {
  return gameModeRotation[((hour % gameModeRotation.length) + gameModeRotation.length) % gameModeRotation.length]!;
}

function seededRandom(seed: number): () => number {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 0x100000000;
  };
}

function seededShuffle<T>(items: T[], seed: number): T[] {
  const shuffled = [...items];
  const random = seededRandom(seed);
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex]!, shuffled[index]!];
  }
  return shuffled;
}

function createHourlyMissions(hour: number): Mission[] {
  return seededShuffle(missionPool, hour * 17 + 3)
    .slice(0, 4)
    .map((mission) => ({ ...mission, progress: 0, claimed: false }));
}

function createHourlyBuffiePrizes(hour: number): BuffiePrize[] {
  return seededShuffle(buffiePrizes, hour * 31 + 7)
    .slice(0, 12)
    .map((prize, lane) => ({ ...prize, lane }));
}

function updateHourlyRotation(): void {
  const currentHour = getRotationHour();
  if (currentHour === activeRotationHour) return;

  activeRotationHour = currentHour;
  activeHourlyGameMode = getHourlyGameMode(currentHour);
  missions = createHourlyMissions(currentHour);
  hourlyBuffiePrizes = createHourlyBuffiePrizes(currentHour);
  rouletteSpinning = false;
  rouletteSpinProgress = 0;
  rouletteRotation = 0;
  rouletteTargetIndex = 0;
  rouletteMessage = "Nueva ruleta de buffies por hora";

  if (!hourlyBuffiePrizes.some((prize) => prize.name === selectedBuffie)) selectedBuffie = undefined;
  if (gameState === "menu") selectedGameMode = activeHourlyGameMode;
}

function resize(): void {
  const pixelRatio = window.devicePixelRatio || 1;
  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = Math.floor(width * pixelRatio);
  canvas.height = Math.floor(height * pixelRatio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  pointer.screen.x = width / 2 + 120;
  pointer.screen.y = height / 2;
}

function restart(): void {
  addMissionProgress("play", 1);
  applyCharacter(player, selectedCharacter);
  applySelectedBuffieToPlayer();
  resetPlayerPosition();
  player.health = player.maxHealth;
  player.cooldown = 0;
  player.teamId = 0;
  player.respawnTimer = 0;
  player.ultimateCharge = 0;
  ultimateAiming = false;
  playerRespawnTimer = 0;
  bots = [];
  bullets = [];
  slashes = [];
  sparks = [];
  medkits = [];
  activePet = createActivePet();
  heistBoxes = selectedGameMode === "Atraco" ? createHeistBoxes() : [];
  browballGoals = createBrowballGoals();
  browballBall = createBrowballBall();
  obstacles = createObstacles();
  wave = 1;
  defeated = false;
  gameState = "playing";
  difficultyMenuOpen = false;
  characterMenuOpen = false;
  returnToMenuTimer = 0;
  finalPlacement = undefined;
  finalTrophyChange = 0;
  survivePromptTimer = 0;
  survivePromptShown = false;
  stormTime = 0;
  browballPlayerGoals = 0;
  browballEnemyGoals = 0;
  browballGoalTimer = 0;
  browballGoalMessage = "";
  spawnMedkits();
  if (selectedGameMode === "Noqueo") {
    knockoutPlayerRounds = 0;
    knockoutEnemyRounds = 0;
    knockoutRoundEndTimer = 0;
    knockoutRoundMessage = "";
    startKnockoutRound();
  } else {
    spawnWave();
  }
}

function applySelectedBuffieToPlayer(): void {
  if (selectedBuffie === "Vida extra" || selectedBuffie === "Escudo") {
    player.maxHealth *= 1.15;
    player.health = player.maxHealth;
  }
  if (selectedBuffie === "Mega vida") {
    player.maxHealth *= 1.25;
    player.health = player.maxHealth;
  }
  if (selectedBuffie === "Tanque") {
    player.maxHealth *= 1.35;
    player.health = player.maxHealth;
    player.speed *= 0.9;
  }
  if (selectedBuffie === "Furia") {
    player.maxHealth *= 0.9;
    player.health = player.maxHealth;
    player.bulletDamage *= 1.22;
  }
  if (selectedBuffie === "Velocidad") {
    player.speed *= 1.1;
  }
  if (selectedBuffie === "Botas") {
    player.speed *= 1.15;
  }
  if (selectedBuffie === "Dano" || selectedBuffie === "Suerte") {
    player.bulletDamage *= 1.15;
  }
  if (selectedBuffie === "Bala grande") {
    player.bulletRadius += 3;
  }
  if (selectedBuffie === "Alcance") {
    player.bulletLife *= 1.3;
  }
  if (selectedBuffie === "Precision") {
    player.bulletSpeed *= 1.2;
    player.spread *= 0.75;
  }
  if (selectedBuffie === "Rapidez") {
    player.attackCooldown *= 0.82;
  }
  if (selectedBuffie === "Municion inicial") {
    player.ammo = maxAmmo;
    player.ultimateCharge = Math.max(player.ultimateCharge, 0.5);
  }
  if (selectedBuffie === "Ulti inicial") {
    player.ultimateCharge = ultimateRequiredCharge;
  }
}

function createObstacles(): Obstacle[] {
  return obstacleLayout.map((obstacle) => ({
    ...obstacle,
    health: 80,
    maxHealth: 80,
  }));
}

function spawnMedkits(): void {
  const totalMedkits = 16;

  for (let index = 0; index < totalMedkits; index += 1) {
    medkits.push({
      position: findMedkitPosition(),
      radius: 22,
      heal: 34,
    });
  }
}

function findMedkitPosition(): Vector {
  for (let attempt = 0; attempt < 150; attempt += 1) {
    const candidate = {
      x: 120 + Math.random() * (world.width - 240),
      y: 120 + Math.random() * (world.height - 240),
    };

    if (isItemPositionClear(candidate, 28)) return candidate;
  }

  return { x: world.width / 2 + 180, y: world.height / 2 + 180 };
}

function isItemPositionClear(position: Vector, radius: number): boolean {
  if (distance(position, player.position) < 180) return false;
  if (obstacles.some((obstacle) => circleRectCollision(position, radius, obstacle))) return false;
  if (medkits.some((medkit) => distance(position, medkit.position) < radius + medkit.radius + 90)) return false;

  return true;
}

function spawnWave(): void {
  const count =
    selectedGameMode === "Atraco"
      ? heistPlayersPerTeam * 2 - 1
      : selectedGameMode === "Noqueo"
        ? knockoutPlayersPerTeam * 2 - 1
        : selectedGameMode === "Browball"
          ? browballPlayersPerTeam * 2 - 1
        : totalPlayers - 1;
  for (let index = 0; index < count; index += 1) {
    const angle = (Math.PI * 2 * index) / count;
    const heistAlliedBots = heistPlayersPerTeam - 1;
    const heistTeamId = index < heistAlliedBots ? 0 : 1;
    const knockoutAlliedBots = knockoutPlayersPerTeam - 1;
    const knockoutTeamId = index < knockoutAlliedBots ? 0 : 1;
    const browballAlliedBots = browballPlayersPerTeam - 1;
    const browballTeamId = index < browballAlliedBots ? 0 : 1;
    const position =
      selectedGameMode === "Atraco"
        ? getHeistSpawnPosition(heistTeamId, index < heistAlliedBots ? index + 1 : index - heistAlliedBots)
        : selectedGameMode === "Noqueo"
          ? getKnockoutSpawnPosition(knockoutTeamId, index < knockoutAlliedBots ? index + 1 : index - knockoutAlliedBots)
          : selectedGameMode === "Browball"
            ? getBrowballSpawnPosition(browballTeamId, index < browballAlliedBots ? index + 1 : index - browballAlliedBots)
        : selectedGameMode === "Duo" && index === 0
          ? { x: player.position.x + 96, y: player.position.y + 48 }
          : findSpawnPosition(angle);
    const character = characters[(index + Math.floor(Math.random() * characters.length)) % characters.length]!;
    const level = getCharacterLevel(character.name);
    const levelMultiplier = getLevelMultiplier(level);
    const botHealth = selectedDifficulty.botHealth * (character.maxHealth / 120) * levelMultiplier;
    const botSpeed = selectedDifficulty.botSpeed * (character.speed / 360) * getSpeedLevelMultiplier(level);
    const botDamage = selectedDifficulty.botDamage * (character.bulletDamage / 28) * levelMultiplier;
    bots.push({
      id: Date.now() + index,
      teamId:
        selectedGameMode === "Atraco"
          ? heistTeamId
          : selectedGameMode === "Noqueo"
            ? knockoutTeamId
            : selectedGameMode === "Browball"
              ? browballTeamId
          : selectedGameMode === "Duo"
            ? Math.floor((index + 1) / 2)
            : index + 1,
      name: character.name,
      level,
      position,
      velocity: { x: 0, y: 0 },
      radius: 25,
      speed: botSpeed,
      health: botHealth,
      maxHealth: botHealth,
      aim: { x: -Math.cos(angle), y: -Math.sin(angle) },
      cooldown: 0.4 + index * 0.12,
      color: character.color,
      bulletDamage: botDamage,
      bulletSpeed: character.bulletSpeed * 0.75,
      bulletLife: character.bulletLife * 1.25,
      bulletRadius: Math.max(6, character.bulletRadius - 1),
      attackCooldown: selectedDifficulty.botCooldown * (character.attackCooldown / 0.28),
      bulletCount: character.bulletCount,
      spread: character.spread,
      poisonTime: 0,
      poisonDamagePerSecond: 0,
      searchTarget: undefined,
      stuckTimer: 0,
      avoidDirection: { x: 0, y: 0 },
      avoidTimer: 0,
      contactDamageCooldown: 0,
      ammo: maxAmmo,
      reloadProgress: 0,
      respawnTimer: 0,
      ultimateCharge: 0,
    });
  }
}

function applyCharacter(fighter: Fighter, character: Character): void {
  const level = getCharacterLevel(character.name);
  const levelMultiplier = getLevelMultiplier(level);
  fighter.name = character.name;
  fighter.level = level;
  fighter.color = getCharacterColor(character);
  fighter.speed = character.speed * getSpeedLevelMultiplier(level);
  fighter.maxHealth = character.maxHealth * levelMultiplier;
  fighter.health = fighter.maxHealth;
  fighter.bulletDamage = character.bulletDamage * levelMultiplier;
  fighter.bulletSpeed = character.bulletSpeed;
  fighter.bulletLife = character.bulletLife;
  fighter.bulletRadius = character.bulletRadius;
  fighter.attackCooldown = character.attackCooldown;
  fighter.bulletCount = character.bulletCount;
  fighter.spread = character.spread;
  fighter.poisonTime = 0;
  fighter.poisonDamagePerSecond = 0;
  fighter.searchTarget = undefined;
  fighter.stuckTimer = 0;
  fighter.avoidDirection = { x: 0, y: 0 };
  fighter.avoidTimer = 0;
  fighter.contactDamageCooldown = 0;
  fighter.ammo = maxAmmo;
  fighter.reloadProgress = 0;
  fighter.respawnTimer = 0;
  fighter.ultimateCharge = Math.min(fighter.ultimateCharge, ultimateRequiredCharge);
}

function findSpawnPosition(angle: number): Vector {
  const rings = [940, 1280, 1600, 1980, 720];
  const verticalScale = 0.7;

  for (const ring of rings) {
    for (let attempt = 0; attempt < 12; attempt += 1) {
      const offset = (attempt - 5.5) * 0.16;
      const candidate = {
        x: world.width / 2 + Math.cos(angle + offset) * ring,
        y: world.height / 2 + Math.sin(angle + offset) * ring * verticalScale,
      };

      if (isSpawnClear(candidate, 25)) return candidate;
    }
  }

  return { x: 120, y: 120 };
}

function isSpawnClear(position: Vector, radius: number): boolean {
  if (
    position.x < radius ||
    position.x > world.width - radius ||
    position.y < radius ||
    position.y > world.height - radius
  ) {
    return false;
  }

  if (distance(position, player.position) < 260) return false;
  if (bots.some((bot) => distance(position, bot.position) < bot.radius + radius + 36)) return false;
  if (obstacles.some((obstacle) => circleRectCollision(position, radius + 12, obstacle))) return false;

  return true;
}

function update(deltaTime: number): void {
  if (gameState === "gameOver" || gameState === "victory") {
    updateSlashes(deltaTime);
    updateSparks(deltaTime);
    returnToMenuTimer -= deltaTime;
    if (returnToMenuTimer <= 0) resetToMenu();
    return;
  }

  if (gameState !== "playing") return;

  if (selectedGameMode === "Noqueo" && knockoutRoundEndTimer > 0) {
    updateSlashes(deltaTime);
    updateSparks(deltaTime);
    knockoutRoundEndTimer = Math.max(0, knockoutRoundEndTimer - deltaTime);
    if (knockoutRoundEndTimer === 0) startKnockoutRound();
    return;
  }

  if (selectedGameMode === "Browball" && browballGoalTimer > 0) {
    updateSlashes(deltaTime);
    updateSparks(deltaTime);
    browballGoalTimer = Math.max(0, browballGoalTimer - deltaTime);
    if (browballGoalTimer === 0) resetBrowballAfterGoal();
    return;
  }

  player.cooldown = Math.max(0, player.cooldown - deltaTime);
  updateAmmo(player, deltaTime);
  updateRespawns(deltaTime);
  if (player.health > 0) updatePlayer(deltaTime);
  updateBots(deltaTime);
  updateActivePet(deltaTime);
  updatePoison(deltaTime);
  updateContactDamage(deltaTime);
  if (selectedGameMode === "Browball") updateBrowball(deltaTime);
  if (selectedGameMode !== "Atraco" && selectedGameMode !== "Noqueo" && selectedGameMode !== "Browball") updateStorm(deltaTime);
  updateBullets(deltaTime);
  updateSlashes(deltaTime);
  updateSparks(deltaTime);
  survivePromptTimer = Math.max(0, survivePromptTimer - deltaTime);

  if (shouldRespawnPlayer()) {
    playerRespawnTimer = getRespawnSeconds();
    player.velocity = { x: 0, y: 0 };
    ultimateAiming = false;
    burst(player.position, "#ffd166", 28);
  }

  if (selectedGameMode === "Atraco") {
    updateHeistOutcome();
    return;
  }

  if (selectedGameMode === "Noqueo") {
    updateKnockoutOutcome();
    return;
  }

  if (selectedGameMode === "Browball") {
    updateBrowballOutcome();
    return;
  }

  if (!survivePromptShown && getAliveEnemyTeams().length === 1 && isPlayerTeamAlive()) {
    survivePromptShown = true;
    survivePromptTimer = 1;
  }

  if (!isPlayerTeamAlive()) {
    defeated = true;
    finalPlacement = selectedGameMode === "Duo" ? getAliveEnemyTeams().length + 1 : getAliveBots().length + 1;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    gameState = "gameOver";
    returnToMenuTimer = 2.2;
    burst(player.position, "#ffd166", 28);
    return;
  }

  if (getAliveEnemyTeams().length === 0) {
    finalPlacement = 1;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    addMissionProgress("win", 1);
    gameState = "victory";
    returnToMenuTimer = 2.2;
  }
}

function updateAmmo(fighter: Fighter, deltaTime: number): void {
  if (fighter.ammo >= maxAmmo) {
    fighter.reloadProgress = 0;
    return;
  }

  const reloadMultiplier =
    fighter === player && selectedBuffie === "Super recarga" ? 1.65 : fighter === player && selectedBuffie === "Municion" ? 1.35 : 1;
  fighter.reloadProgress += deltaTime * reloadMultiplier;
  while (fighter.reloadProgress >= reloadSecondsPerAmmo && fighter.ammo < maxAmmo) {
    fighter.ammo += 1;
    fighter.reloadProgress -= reloadSecondsPerAmmo;
  }

  if (fighter.ammo >= maxAmmo) fighter.reloadProgress = 0;
}

function updateRespawns(deltaTime: number): void {
  if (selectedGameMode !== "Duo" && selectedGameMode !== "Atraco" && selectedGameMode !== "Browball") return;

  if (player.health <= 0 && playerRespawnTimer > 0 && canFighterRespawn(player)) {
    playerRespawnTimer = Math.max(0, playerRespawnTimer - deltaTime);
    if (playerRespawnTimer === 0) respawnFighter(player, getTeamRespawnPosition(player.teamId));
  }

  for (const bot of bots) {
    if (bot.health > 0 || bot.respawnTimer <= 0 || !canFighterRespawn(bot)) continue;
    bot.respawnTimer = Math.max(0, bot.respawnTimer - deltaTime);
    if (bot.respawnTimer === 0) respawnFighter(bot, getTeamRespawnPosition(bot.teamId));
  }
}

function updateKnockoutOutcome(): void {
  if (selectedGameMode !== "Noqueo" || gameState !== "playing" || knockoutRoundEndTimer > 0) return;

  const playerTeamAlive = isPlayerTeamAlive();
  const enemyTeamAlive = getAliveEnemyTeams().length > 0;
  if (playerTeamAlive && enemyTeamAlive) return;

  if (playerTeamAlive) {
    knockoutPlayerRounds += 1;
    knockoutRoundMessage = `Ronda para tu equipo (${knockoutPlayerRounds}-${knockoutEnemyRounds})`;
  } else {
    knockoutEnemyRounds += 1;
    knockoutRoundMessage = `Ronda para el rival (${knockoutPlayerRounds}-${knockoutEnemyRounds})`;
  }

  if (knockoutPlayerRounds >= knockoutRoundsToWin) {
    finalPlacement = 1;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    addMissionProgress("win", 1);
    gameState = "victory";
    returnToMenuTimer = 2.2;
    return;
  }

  if (knockoutEnemyRounds >= knockoutRoundsToWin) {
    defeated = true;
    finalPlacement = 2;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    gameState = "gameOver";
    returnToMenuTimer = 2.2;
    return;
  }

  knockoutRoundEndTimer = 1.65;
  bullets = [];
  ultimateAiming = false;
}

function updateBrowball(deltaTime: number): void {
  if (browballBall.ownerId !== undefined) {
    const owner = getFighterById(browballBall.ownerId);
    if (owner && owner.health > 0) {
      browballBall.position.x = owner.position.x + owner.aim.x * (owner.radius + browballBall.radius + 6);
      browballBall.position.y = owner.position.y + owner.aim.y * (owner.radius + browballBall.radius + 6);
      browballBall.velocity = { x: owner.aim.x * 90, y: owner.aim.y * 90 };
    } else {
      browballBall.ownerId = undefined;
    }
  } else {
    browballBall.position.x += browballBall.velocity.x * deltaTime;
    browballBall.position.y += browballBall.velocity.y * deltaTime;
    browballBall.velocity.x *= Math.pow(0.92, deltaTime * 60);
    browballBall.velocity.y *= Math.pow(0.92, deltaTime * 60);
  }

  if (browballBall.position.x <= browballBall.radius || browballBall.position.x >= world.width - browballBall.radius) {
    browballBall.velocity.x *= -0.8;
    browballBall.position.x = clamp(browballBall.position.x, browballBall.radius, world.width - browballBall.radius);
    browballBall.ownerId = undefined;
  }
  if (browballBall.position.y <= browballBall.radius || browballBall.position.y >= world.height - browballBall.radius) {
    browballBall.velocity.y *= -0.8;
    browballBall.position.y = clamp(browballBall.position.y, browballBall.radius, world.height - browballBall.radius);
    browballBall.ownerId = undefined;
  }

  for (const obstacle of obstacles) {
    if (!circleRectCollision(browballBall.position, browballBall.radius, obstacle)) continue;
    bounceBrowballOffRect(obstacle);
    browballBall.ownerId = undefined;
    break;
  }

  const carrier = [player, ...bots].find(
    (fighter) => fighter.health > 0 && distance(fighter.position, browballBall.position) < fighter.radius + browballBall.radius + 8,
  );
  if (carrier) browballBall.ownerId = carrier.id;

  for (const goal of browballGoals) {
    if (!circleRectCollision(browballBall.position, browballBall.radius, goal)) continue;
    const scoringTeam = goal.teamId === 0 ? 1 : 0;
    if (scoringTeam === player.teamId) {
      browballPlayerGoals += 1;
      browballGoalMessage = `Gol de tu equipo (${browballPlayerGoals}-${browballEnemyGoals})`;
    } else {
      browballEnemyGoals += 1;
      browballGoalMessage = `Gol rival (${browballPlayerGoals}-${browballEnemyGoals})`;
    }
    browballGoalTimer = 1.5;
    browballBall.ownerId = undefined;
    browballBall.velocity = { x: 0, y: 0 };
    break;
  }
}

function isBrowballCarrier(fighter: Fighter): boolean {
  return selectedGameMode === "Browball" && browballBall.ownerId === fighter.id;
}

function kickBrowball(fighter: Fighter, power: number): void {
  const direction = normalize(fighter.aim);
  const aim = direction.x === 0 && direction.y === 0 ? { x: fighter.teamId === 0 ? 1 : -1, y: 0 } : direction;
  browballBall.ownerId = undefined;
  browballBall.position = {
    x: fighter.position.x + aim.x * (fighter.radius + browballBall.radius + 10),
    y: fighter.position.y + aim.y * (fighter.radius + browballBall.radius + 10),
  };
  browballBall.velocity = {
    x: aim.x * power + fighter.velocity.x * 0.25,
    y: aim.y * power + fighter.velocity.y * 0.25,
  };
  burst(browballBall.position, "#ffffff", power > 1000 ? 30 : 16);
}

function bounceBrowballOffRect(rect: RectZone): void {
  const rectCenter = { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
  const normalizedX = Math.abs((browballBall.position.x - rectCenter.x) / (rect.width / 2));
  const normalizedY = Math.abs((browballBall.position.y - rectCenter.y) / (rect.height / 2));

  if (normalizedX > normalizedY) {
    browballBall.velocity.x *= -0.78;
    browballBall.position.x += Math.sign(browballBall.velocity.x || 1) * (browballBall.radius + 8);
  } else {
    browballBall.velocity.y *= -0.78;
    browballBall.position.y += Math.sign(browballBall.velocity.y || 1) * (browballBall.radius + 8);
  }
}

function updateBrowballOutcome(): void {
  if (selectedGameMode !== "Browball" || gameState !== "playing") return;

  if (browballPlayerGoals >= browballGoalsToWin) {
    finalPlacement = 1;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    addMissionProgress("win", 1);
    gameState = "victory";
    returnToMenuTimer = 2.2;
    return;
  }

  if (browballEnemyGoals >= browballGoalsToWin) {
    defeated = true;
    finalPlacement = 2;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    gameState = "gameOver";
    returnToMenuTimer = 2.2;
  }
}

function resetBrowballAfterGoal(): void {
  resetPlayerPosition();
  player.health = player.maxHealth;
  player.cooldown = 0.25;
  player.ammo = maxAmmo;
  player.respawnTimer = 0;
  for (const bot of bots) {
    bot.position = getBrowballSpawnPosition(bot.teamId, bot.teamId === player.teamId ? bots.filter((ally) => ally.teamId === bot.teamId).indexOf(bot) + 1 : bots.filter((enemy) => enemy.teamId === bot.teamId).indexOf(bot));
    bot.health = bot.maxHealth;
    bot.cooldown = 0.25;
    bot.ammo = maxAmmo;
    bot.respawnTimer = 0;
    bot.velocity = { x: 0, y: 0 };
  }
  browballBall = createBrowballBall();
  bullets = [];
  slashes = [];
  browballGoalMessage = "";
}

function shouldRespawnPlayer(): boolean {
  return player.health <= 0 && playerRespawnTimer === 0 && canFighterRespawn(player);
}

function canFighterRespawn(fighter: Fighter): boolean {
  if (selectedGameMode === "Browball") return true;
  if (selectedGameMode === "Atraco") return isHeistBoxAlive(fighter.teamId);
  return selectedGameMode === "Duo" && isTeamMateAlive(fighter.teamId, fighter.id);
}

function respawnFighter(fighter: Fighter, position: Vector): void {
  fighter.position = { ...position };
  fighter.velocity = { x: 0, y: 0 };
  fighter.health = fighter.maxHealth * 0.65;
  fighter.cooldown = 0.4;
  fighter.ammo = maxAmmo;
  fighter.reloadProgress = 0;
  fighter.poisonTime = 0;
  fighter.respawnTimer = 0;
  burst(fighter.position, "#ffffff", 24);
}

function getTeamRespawnPosition(teamId: number): Vector {
  if (selectedGameMode === "Browball") return getBrowballSpawnPosition(teamId, Math.floor(Math.random() * 3));
  if (selectedGameMode === "Atraco") return getHeistSpawnPosition(teamId, Math.floor(Math.random() * 4));

  const aliveMate = [player, ...bots].find((fighter) => fighter.teamId === teamId && fighter.health > 0);
  if (!aliveMate) return { ...playerStartPosition };
  return {
    x: clamp(aliveMate.position.x + 56, 60, world.width - 60),
    y: clamp(aliveMate.position.y + 56, 60, world.height - 60),
  };
}

function isTeamMateAlive(teamId: number, fighterId: number): boolean {
  return [player, ...bots].some((fighter) => fighter.teamId === teamId && fighter.id !== fighterId && fighter.health > 0);
}

function isSameTeam(left: Fighter, right: Fighter): boolean {
  return (selectedGameMode === "Duo" || selectedGameMode === "Atraco" || selectedGameMode === "Noqueo" || selectedGameMode === "Browball") && left.teamId === right.teamId;
}

function isFriendlyFireByOwner(ownerId: number, target: Fighter): boolean {
  if (selectedGameMode !== "Duo" && selectedGameMode !== "Atraco" && selectedGameMode !== "Noqueo" && selectedGameMode !== "Browball") return false;
  const owner = [player, ...bots].find((fighter) => fighter.id === ownerId);
  return Boolean(owner && owner.teamId === target.teamId);
}

function getAliveBots(): Fighter[] {
  return bots.filter((bot) => bot.health > 0);
}

function isPlayerTeamAlive(): boolean {
  if (player.health > 0) return true;
  if (selectedGameMode !== "Duo" && selectedGameMode !== "Atraco" && selectedGameMode !== "Noqueo" && selectedGameMode !== "Browball") return false;
  return bots.some((bot) => bot.teamId === player.teamId && bot.health > 0);
}

function getAliveEnemyTeams(): number[] {
  const teams = new Set<number>();
  for (const bot of bots) {
    if (bot.health > 0 && bot.teamId !== player.teamId) teams.add(bot.teamId);
  }
  if (selectedGameMode === "Solo") return getAliveBots().map((bot) => bot.teamId);
  return [...teams];
}

function getAllyRespawnTimer(): number {
  if (selectedGameMode !== "Duo" && selectedGameMode !== "Atraco" && selectedGameMode !== "Browball") return 0;
  const ally = bots.find((bot) => bot.teamId === player.teamId && bot.health <= 0 && bot.respawnTimer > 0);
  return ally?.respawnTimer ?? 0;
}

function updateActivePet(deltaTime: number): void {
  if (!activePet) return;

  activePet.damageCooldown = Math.max(0, activePet.damageCooldown - deltaTime);

  const nearestBot = bots.reduce<Fighter | undefined>((nearest, bot) => {
    if (bot.health <= 0 || bot.teamId === player.teamId) return nearest;
    if (!nearest) return bot;
    return distance(activePet!.position, bot.position) < distance(activePet!.position, nearest.position) ? bot : nearest;
  }, undefined);
  const home = {
    x: player.position.x - 58,
    y: player.position.y + 38,
  };
  const targetPosition = nearestBot && distance(activePet.position, player.position) < 520 ? nearestBot.position : home;
  const direction = normalize({
    x: targetPosition.x - activePet.position.x,
    y: targetPosition.y - activePet.position.y,
  });
  const speed = nearestBot ? 260 : 320;

  moveActivePetAvoidingWalls(direction, speed, deltaTime);

  const hitBot = bots.find((bot) => distance(activePet!.position, bot.position) < activePet!.radius + bot.radius + 2);
  if (hitBot && activePet.damageCooldown === 0) {
    hitBot.health -= 5;
    activePet.health -= 6;
    activePet.damageCooldown = 0.8;
    burst(hitBot.position, activePet.pet.color, 8);
    removeDefeatedBots();
  }

  if (activePet.health <= 0) {
    burst(activePet.position, activePet.pet.color, 18);
    activePet = undefined;
  }
}

function moveActivePetAvoidingWalls(direction: Vector, speed: number, deltaTime: number): void {
  if (!activePet) return;

  const previous = { ...activePet.position };
  const movement = {
    x: direction.x * speed * deltaTime,
    y: direction.y * speed * deltaTime,
  };
  const candidates = [
    { x: previous.x + movement.x, y: previous.y + movement.y },
    { x: previous.x + movement.x, y: previous.y },
    { x: previous.x, y: previous.y + movement.y },
    { x: previous.x - direction.y * speed * deltaTime * 0.85, y: previous.y + direction.x * speed * deltaTime * 0.85 },
    { x: previous.x + direction.y * speed * deltaTime * 0.85, y: previous.y - direction.x * speed * deltaTime * 0.85 },
  ];

  const nextPosition = candidates.find((candidate) => canPetMoveTo(candidate));

  if (nextPosition) {
    activePet.position = nextPosition;
    activePet.velocity = {
      x: (nextPosition.x - previous.x) / Math.max(deltaTime, 0.001),
      y: (nextPosition.y - previous.y) / Math.max(deltaTime, 0.001),
    };
    return;
  }

  const homeDirection = normalize({
    x: player.position.x - activePet.position.x,
    y: player.position.y - activePet.position.y,
  });
  const homeStep = {
    x: previous.x + homeDirection.x * speed * deltaTime,
    y: previous.y + homeDirection.y * speed * deltaTime,
  };

  if (canPetMoveTo(homeStep)) {
    activePet.position = homeStep;
    activePet.velocity = {
      x: (homeStep.x - previous.x) / Math.max(deltaTime, 0.001),
      y: (homeStep.y - previous.y) / Math.max(deltaTime, 0.001),
    };
    return;
  }

  activePet.velocity = { x: 0, y: 0 };
}

function canPetMoveTo(position: Vector): boolean {
  if (!activePet) return false;

  const clampedPosition = {
    x: clamp(position.x, activePet.radius, world.width - activePet.radius),
    y: clamp(position.y, activePet.radius, world.height - activePet.radius),
  };

  position.x = clampedPosition.x;
  position.y = clampedPosition.y;
  return !obstacles.some((obstacle) => circleRectCollision(position, activePet!.radius, obstacle));
}

function applyTrophyChange(change: number): void {
  const currentCharacterTrophies = getCharacterTrophies(selectedCharacter.name);
  characterTrophies.set(selectedCharacter.name, Math.max(0, currentCharacterTrophies + change));

  const trophySteps = Math.floor(getTotalTrophies() / 50);
  if (trophySteps > rewardedTrophySteps) {
    coins += (trophySteps - rewardedTrophySteps) * 100;
    rewardedTrophySteps = trophySteps;
  }
  if (!isCharacterUnlocked(selectedCharacter)) {
    selectedCharacter = rankedCharacters[0]!;
  }
}

function addMissionProgress(type: MissionType, amount: number): void {
  for (const mission of missions) {
    if (mission.type !== type || mission.claimed) continue;

    mission.progress = Math.min(mission.target, mission.progress + amount);
    if (mission.progress >= mission.target) {
      mission.claimed = true;
      coins += mission.rewardCoins;
    }
  }
}

function updateContactDamage(deltaTime: number): void {
  for (const fighter of [player, ...bots]) {
    fighter.contactDamageCooldown = Math.max(0, fighter.contactDamageCooldown - deltaTime);
  }

  for (const cactus of [player, ...bots].filter((fighter) => fighter.name === "Cactus")) {
    if (cactus.contactDamageCooldown > 0 || cactus.health <= 0) continue;

    const target = [player, ...bots].find(
      (fighter) =>
        fighter !== cactus &&
        fighter.health > 0 &&
        !isSameTeam(fighter, cactus) &&
        distance(fighter.position, cactus.position) < fighter.radius + cactus.radius + 4,
    );

    if (!target) continue;

    target.health -= 16;
    cactus.contactDamageCooldown = 0.65;
    burst(target.position, "#52b788", 10);
  }

  for (const turtle of [player, ...bots].filter((fighter) => fighter.name === "Tortuga")) {
    const rollingSpeed = Math.hypot(turtle.velocity.x, turtle.velocity.y);
    if (turtle.contactDamageCooldown > 0 || turtle.health <= 0 || rollingSpeed < 40) continue;

    const target = [player, ...bots].find(
      (fighter) =>
        fighter !== turtle &&
        fighter.health > 0 &&
        !isSameTeam(fighter, turtle) &&
        distance(fighter.position, turtle.position) < fighter.radius + turtle.radius + 8,
    );

    if (!target) continue;

    target.health -= 24;
    turtle.contactDamageCooldown = 0.55;
    burst(target.position, "#d8f3dc", 14);
  }

  removeDefeatedBots();
}

function updateStorm(deltaTime: number): void {
  stormTime += deltaTime;
  const radius = getStormRadius();

  for (const fighter of [player, ...bots]) {
    if (fighter.health <= 0) continue;
    if (distance(fighter.position, storm.center) <= radius) continue;

    fighter.health -= storm.damagePerSecond * deltaTime;
    if (Math.random() < deltaTime * 12) {
      burst(fighter.position, "#7bed8d", 1);
    }
  }

  if (activePet && distance(activePet.position, storm.center) > radius) {
    activePet.health -= storm.damagePerSecond * 0.85 * deltaTime;
    if (Math.random() < deltaTime * 9) burst(activePet.position, "#7bed8d", 1);
    if (activePet.health <= 0) {
      burst(activePet.position, activePet.pet.color, 18);
      activePet = undefined;
    }
  }

  removeDefeatedBots();
}

function updatePoison(deltaTime: number): void {
  for (const fighter of [player, ...bots]) {
    if (fighter.health <= 0 || fighter.poisonTime <= 0) continue;

    fighter.poisonTime = Math.max(0, fighter.poisonTime - deltaTime);
    fighter.health -= fighter.poisonDamagePerSecond * deltaTime;

    if (Math.random() < deltaTime * 10) {
      burst(fighter.position, "#58d68d", 1);
    }
  }

  removeDefeatedBots();
}

function resetToMenu(): void {
  resetPlayerPosition();
  player.health = player.maxHealth;
  player.cooldown = 0;
  player.ultimateCharge = 0;
  bots = [];
  bullets = [];
  slashes = [];
  sparks = [];
  medkits = [];
  activePet = undefined;
  heistBoxes = [];
  obstacles = createObstacles();
  wave = 1;
  defeated = false;
  gameState = "menu";
  returnToMenuTimer = 0;
  finalPlacement = undefined;
  finalTrophyChange = 0;
  survivePromptTimer = 0;
  survivePromptShown = false;
  stormTime = 0;
  playerRespawnTimer = 0;
  ultimateAiming = false;
  knockoutPlayerRounds = 0;
  knockoutEnemyRounds = 0;
  knockoutRoundEndTimer = 0;
  knockoutRoundMessage = "";
  browballPlayerGoals = 0;
  browballEnemyGoals = 0;
  browballGoalTimer = 0;
  browballGoalMessage = "";
  browballBall = createBrowballBall();
}

function resetPlayerPosition(): void {
  const start =
    selectedGameMode === "Atraco"
      ? getHeistSpawnPosition(0, 0)
      : selectedGameMode === "Noqueo"
        ? getKnockoutSpawnPosition(0, 0)
        : selectedGameMode === "Browball"
          ? getBrowballSpawnPosition(0, 0)
        : playerStartPosition;
  player.position.x = start.x;
  player.position.y = start.y;
  player.velocity.x = 0;
  player.velocity.y = 0;
}

function startKnockoutRound(): void {
  resetPlayerPosition();
  player.health = player.maxHealth;
  player.cooldown = 0.25;
  player.ammo = maxAmmo;
  player.reloadProgress = 0;
  player.poisonTime = 0;
  player.poisonDamagePerSecond = 0;
  player.respawnTimer = 0;

  bots = [];
  bullets = [];
  slashes = [];
  sparks = [];
  medkits = [];
  obstacles = createObstacles();
  activePet = createActivePet();
  spawnMedkits();
  spawnWave();
  knockoutRoundEndTimer = 0;
  knockoutRoundMessage = "";
  stormTime = 0;
}

function createHeistBoxes(): HeistBox[] {
  return [
    { teamId: 0, position: { x: 260, y: world.height / 2 }, width: 150, height: 170, health: heistBoxHealth, maxHealth: heistBoxHealth },
    { teamId: 1, position: { x: world.width - 260, y: world.height / 2 }, width: 150, height: 170, health: heistBoxHealth, maxHealth: heistBoxHealth },
  ];
}

function createBrowballGoals(): BrowballGoal[] {
  return [
    { teamId: 0, x: 0, y: world.height / 2 - 240, width: 90, height: 480 },
    { teamId: 1, x: world.width - 90, y: world.height / 2 - 240, width: 90, height: 480 },
  ];
}

function createBrowballBall(): BrowballBall {
  return {
    position: { x: world.width / 2, y: world.height / 2 },
    velocity: { x: 0, y: 0 },
    radius: 24,
    ownerId: undefined,
  };
}

function getHeistSpawnPosition(teamId: number, slot: number): Vector {
  const box = heistBoxes.find((item) => item.teamId === teamId);
  const baseX = box ? box.position.x : teamId === 0 ? 260 : world.width - 260;
  const baseY = box ? box.position.y : world.height / 2;
  const side = teamId === 0 ? 1 : -1;
  const row = slot % 3;
  const column = Math.floor(slot / 3);
  return {
    x: baseX + side * (170 + column * 76),
    y: baseY + (row - 1) * 92,
  };
}

function getKnockoutSpawnPosition(teamId: number, slot: number): Vector {
  const baseX = teamId === 0 ? 520 : world.width - 520;
  const baseY = world.height / 2;
  const side = teamId === 0 ? -1 : 1;
  const row = slot % 3;
  return {
    x: baseX + side * Math.floor(slot / 3) * 76,
    y: baseY + (row - 1) * 120,
  };
}

function getBrowballSpawnPosition(teamId: number, slot: number): Vector {
  const goal = browballGoals.find((item) => item.teamId === teamId);
  const baseX = goal ? goal.x + goal.width / 2 : teamId === 0 ? 60 : world.width - 60;
  const baseY = world.height / 2;
  const side = teamId === 0 ? 1 : -1;
  const row = slot % 3;
  return {
    x: baseX + side * (150 + Math.floor(slot / 3) * 72),
    y: baseY + (row - 1) * 112,
  };
}

function getRespawnSeconds(): number {
  if (selectedGameMode === "Browball") return browballRespawnSeconds;
  return selectedGameMode === "Atraco" ? heistRespawnSeconds : duoRespawnSeconds;
}

function getHeistBox(teamId: number): HeistBox | undefined {
  return heistBoxes.find((box) => box.teamId === teamId);
}

function getEnemyHeistBox(teamId: number): HeistBox | undefined {
  return heistBoxes.find((box) => box.teamId !== teamId && box.health > 0);
}

function getRivalHeistBox(teamId: number): HeistBox | undefined {
  return heistBoxes.find((box) => box.teamId !== teamId);
}

function isHeistBoxAlive(teamId: number): boolean {
  const box = getHeistBox(teamId);
  return Boolean(box && box.health > 0);
}

function isHeistBox(target: BotTarget): target is HeistBox {
  return "width" in target;
}

function getHeistBoxRect(box: HeistBox): RectZone {
  return {
    x: box.position.x - box.width / 2,
    y: box.position.y - box.height / 2,
    width: box.width,
    height: box.height,
  };
}

function createActivePet(): PetEntity | undefined {
  if (!selectedPetCharacterName || selectedPetCharacterName !== selectedCharacter.name || !isPetUnlocked(selectedPetCharacterName)) return undefined;

  const pet = getPetForCharacter(selectedPetCharacterName);
  return {
    pet,
    position: {
      x: player.position.x - 56,
      y: player.position.y + 36,
    },
    velocity: { x: 0, y: 0 },
    radius: 18,
    health: 45,
    maxHealth: 45,
    damageCooldown: 0,
  };
}

function updatePlayer(deltaTime: number): void {
  const input: Vector = { x: 0, y: 0 };

  if (keys.has("ArrowLeft") || keys.has("KeyA")) input.x -= 1;
  if (keys.has("ArrowRight") || keys.has("KeyD")) input.x += 1;
  if (keys.has("ArrowUp") || keys.has("KeyW")) input.y -= 1;
  if (keys.has("ArrowDown") || keys.has("KeyS")) input.y += 1;

  moveFighter(player, input, deltaTime);
  collectMedkit(player);
  const aim = normalize({
    x: pointer.position.x - player.position.x,
    y: pointer.position.y - player.position.y,
  });
  player.aim = aim;

  if (keys.has("Space") && selectedGameMode === "Browball" && isBrowballCarrier(player)) {
    kickBrowball(player, ultimateAiming && isUltimateReady(player) ? 1450 : 900);
    if (ultimateAiming && isUltimateReady(player)) {
      player.ultimateCharge = 0;
      ultimateAiming = false;
    }
    player.cooldown = 0.35;
    return;
  }

  if (keys.has("Space") && ultimateAiming && isUltimateReady(player)) {
    activateUltimate(player);
    player.cooldown = Math.max(player.cooldown, 0.35);
    return;
  }

  if (keys.has("Space") && player.cooldown === 0 && player.ammo > 0) {
    attack(player, "player");
    player.ammo -= 1;
    player.cooldown = player.attackCooldown;
  }
}

function isUltimateReady(fighter: Fighter): boolean {
  return fighter.ultimateCharge >= ultimateRequiredCharge;
}

function activateUltimate(fighter: Fighter): void {
  if (!isUltimateReady(fighter) || fighter.health <= 0) return;

  fighter.ultimateCharge = 0;
  if (fighter === player) ultimateAiming = false;

  if (isUltimatePullCharacter(fighter.name)) {
    magnetPull(fighter, {
      radius: 360,
      pullDistance: 190,
      damageMultiplier: 1.65,
      color: "#ffd60a",
    });
    return;
  }

  if (isUltimateDashCharacter(fighter.name)) {
    dashStrike(fighter, {
      distance: 260,
      range: fighter.radius + 74,
      damageMultiplier: 2.2,
      color: "#ffd60a",
    });
    return;
  }

  if (isUltimateSlamCharacter(fighter.name)) {
    groundSlam(fighter, {
      radius: 260,
      damageMultiplier: 2.05,
      color: "#ffd60a",
    });
    return;
  }

  if (isUltimatePoisonCharacter(fighter.name)) {
    poisonCloudUltimate(fighter);
    return;
  }

  if (isUltimateExplosionCharacter(fighter.name)) {
    shootUltimateProjectiles(fighter, {
      count: 1,
      spread: 0,
      damageMultiplier: 1.45,
      speedMultiplier: 0.85,
      radius: 16,
      color: "#ffdd00",
      explosionRadius: 230,
      explosionDamage: fighter.bulletDamage * 2.4,
      breaksWalls: true,
    });
    return;
  }

  if (isUltimateSpreadCharacter(fighter.name)) {
    shootUltimateProjectiles(fighter, {
      count: 9,
      spread: 0.13,
      damageMultiplier: 1.05,
      speedMultiplier: 1.12,
      radius: Math.max(6, fighter.bulletRadius),
      color: "#ffd60a",
      explosionRadius: 0,
      explosionDamage: 0,
      breaksWalls: false,
    });
    return;
  }

  shootUltimateProjectiles(fighter, {
    count: 3,
    spread: 0.08,
    damageMultiplier: 1.75,
    speedMultiplier: 1.2,
    radius: Math.max(7, fighter.bulletRadius + 2),
    color: "#ffd60a",
    explosionRadius: 0,
    explosionDamage: 0,
    breaksWalls: fighter.name === "Boomer" || fighter.name === "Minero",
  });
}

function shootUltimateProjectiles(
  fighter: Fighter,
  options: {
    count: number;
    spread: number;
    damageMultiplier: number;
    speedMultiplier: number;
    radius: number;
    color: string;
    explosionRadius: number;
    explosionDamage: number;
    breaksWalls: boolean;
  },
): void {
  const baseAngle = Math.atan2(fighter.aim.y, fighter.aim.x);
  const middle = (options.count - 1) / 2;

  for (let index = 0; index < options.count; index += 1) {
    const angle = baseAngle + (index - middle) * options.spread;
    const direction = { x: Math.cos(angle), y: Math.sin(angle) };

    bullets.push({
      owner: fighter === player ? "player" : "bot",
      ownerId: fighter.id,
      position: {
        x: fighter.position.x + direction.x * (fighter.radius + 16),
        y: fighter.position.y + direction.y * (fighter.radius + 16),
      },
      velocity: {
        x: direction.x * fighter.bulletSpeed * options.speedMultiplier,
        y: direction.y * fighter.bulletSpeed * options.speedMultiplier,
      },
      radius: options.radius,
      damage: fighter.bulletDamage * options.damageMultiplier,
      life: fighter.bulletLife * 1.35,
      color: options.color,
      breaksWalls: options.breaksWalls,
      poisonDuration: isUltimatePoisonCharacter(fighter.name) ? 3 : 0,
      poisonDamagePerSecond: isUltimatePoisonCharacter(fighter.name) ? Math.max(8, fighter.bulletDamage * 0.7) : 0,
      explosionRadius: options.explosionRadius,
      explosionDamage: options.explosionDamage,
      splitOnEnd: fighter.name === "Cactus" || fighter.name === "Cristal",
      isShard: false,
      bouncesLeft: fighter.name === "Echo" ? 4 : 0,
      homing: fighter.name === "Jade" || fighter.name === "Arquero",
    });
  }

  burst(fighter.position, options.color, 22);
}

function poisonCloudUltimate(fighter: Fighter): void {
  const radius = 250;
  burst(fighter.position, "#70e000", 42);

  for (const target of [player, ...bots]) {
    if (target.id === fighter.id || target.health <= 0 || isSameTeam(fighter, target)) continue;
    if (distance(fighter.position, target.position) > radius + target.radius) continue;

    target.health -= fighter.bulletDamage * 1.35;
    target.poisonTime = 4;
    target.poisonDamagePerSecond = Math.max(10, fighter.bulletDamage * 0.8);
    burst(target.position, "#70e000", 16);
  }

  damageEnemyBoxInRadius(fighter, radius * 0.8, fighter.bulletDamage * 1.8, "#70e000");
  removeDefeatedBots(fighter);
}

function isUltimateDashCharacter(name: CharacterName): boolean {
  return (
    name === "Turbo" ||
    name === "Cometa" ||
    name === "Centella" ||
    name === "Raptor" ||
    name === "Ninja" ||
    name === "Sombra" ||
    name === "Mercurio" ||
    name === "Relampago" ||
    name === "Rayo" ||
    name === "Espectro" ||
    name === "Fang" ||
    name === "Lobo" ||
    name === "Tiburon" ||
    name === "Samurai" ||
    name === "Mantis" ||
    name === "Lanza"
  );
}

function isUltimateSlamCharacter(name: CharacterName): boolean {
  return (
    name === "Muro" ||
    name === "Titan" ||
    name === "Bunker" ||
    name === "Golem" ||
    name === "Onix" ||
    name === "Martillo" ||
    name === "Guardian" ||
    name === "Terra" ||
    name === "Granito" ||
    name === "Obsidiana" ||
    name === "Paladin" ||
    name === "Tortuga" ||
    name === "Ferro"
  );
}

function isUltimatePullCharacter(name: CharacterName): boolean {
  return name === "Magnet" || name === "Robot" || name === "Vortex";
}

function isUltimatePoisonCharacter(name: CharacterName): boolean {
  return name === "Kobra" || name === "Toxic" || name === "Escorpion" || name === "Medusa" || name === "Flor" || name === "Venus";
}

function isUltimateExplosionCharacter(name: CharacterName): boolean {
  return name === "Nova" || name === "Dinamita" || name === "Boomer" || name === "Magma" || name === "Inferno" || name === "Meteorito" || name === "Fenix";
}

function isUltimateSpreadCharacter(name: CharacterName): boolean {
  return (
    name === "Poseidon" ||
    name === "Prisma" ||
    name === "Kraken" ||
    name === "Tormenta" ||
    name === "Quasar" ||
    name === "Astra" ||
    name === "Nebula" ||
    name === "Cristal" ||
    name === "Aqua" ||
    name === "Draco" ||
    name === "Cuervo" ||
    name === "Hada"
  );
}

function updateBots(deltaTime: number): void {
  for (const bot of bots) {
    if (bot.health <= 0) continue;
    bot.cooldown = Math.max(0, bot.cooldown - deltaTime);
    updateAmmo(bot, deltaTime);

    if (selectedGameMode === "Browball" && isBrowballCarrier(bot)) {
      const goal = browballGoals.find((item) => item.teamId !== bot.teamId);
      const targetPosition = goal ? { x: goal.x + goal.width / 2, y: goal.y + goal.height / 2 } : { x: world.width / 2, y: world.height / 2 };
      bot.aim = normalize({ x: targetPosition.x - bot.position.x, y: targetPosition.y - bot.position.y });
      const goalDistance = distance(bot.position, targetPosition);
      moveFighter(bot, bot.aim, deltaTime);
      if (goalDistance < 760 && bot.cooldown === 0) {
        kickBrowball(bot, 820);
        bot.cooldown = bot.attackCooldown + 0.35;
      }
      continue;
    }

    const target = findNearestTarget(bot);
    if (!target) {
      searchForHiddenTarget(bot, deltaTime);
      collectMedkit(bot);
      continue;
    }

    bot.searchTarget = { ...target.position };

    const toTarget = {
      x: target.position.x - bot.position.x,
      y: target.position.y - bot.position.y,
    };
    const targetDistance = Math.hypot(toTarget.x, toTarget.y);
    const directDirection = normalize(toTarget);
    const navigationTarget = getBotNavigationTarget(bot, target.position);
    const direction = normalize({
      x: navigationTarget.x - bot.position.x,
      y: navigationTarget.y - bot.position.y,
    });
    const strafe = { x: -direction.y, y: direction.x };
    const pathBlocked = navigationTarget.x !== target.position.x || navigationTarget.y !== target.position.y;
    const desiredDistance = isHeistBox(target)
      ? pathBlocked || targetDistance > (isMeleeFighter(bot) ? 120 : 430)
        ? 1
        : targetDistance < 220
          ? -0.25
          : 0
      : isMeleeFighter(bot)
        ? pathBlocked || targetDistance > 105
          ? 1
          : targetDistance < 70
            ? -1
            : 0
        : pathBlocked || targetDistance > 380
          ? 1
          : targetDistance < 240
            ? -1
            : 0;

    bot.aim = directDirection;
    bot.avoidTimer = Math.max(0, bot.avoidTimer - deltaTime);
    const baseInput = {
      x: direction.x * desiredDistance + strafe.x * Math.sin(performance.now() / 600 + bot.id) * 0.55,
      y: direction.y * desiredDistance + strafe.y * Math.sin(performance.now() / 600 + bot.id) * 0.55,
    };
    const moveInput =
      bot.avoidTimer > 0
        ? {
            x: bot.avoidDirection.x * 1.15 + direction.x * 0.35,
            y: bot.avoidDirection.y * 1.15 + direction.y * 0.35,
          }
        : baseInput;
    const moved = moveFighter(bot, moveInput, deltaTime);
    if (!moved && desiredDistance > 0) {
      bot.stuckTimer += deltaTime;
      if (bot.stuckTimer > 0.18) {
        const side = Math.random() < 0.5 ? 1 : -1;
        bot.avoidDirection = { x: strafe.x * side, y: strafe.y * side };
        bot.avoidTimer = 0.75;
        bot.stuckTimer = 0;
      }
    } else {
      bot.stuckTimer = Math.max(0, bot.stuckTimer - deltaTime * 2);
    }
    collectMedkit(bot);

    const attackRange = isMeleeFighter(bot) ? 150 : 650;
    if (!pathBlocked && targetDistance < attackRange && bot.cooldown === 0 && bot.ammo > 0) {
      attack(bot, "bot");
      bot.ammo -= 1;
      bot.cooldown = bot.attackCooldown + Math.random() * 0.22;
    }
  }
}

function searchForHiddenTarget(bot: Fighter, deltaTime: number): void {
  const safeRadius = getStormRadius() - 40;

  if (
    !bot.searchTarget ||
    distance(bot.position, bot.searchTarget) < 70 ||
    distance(bot.searchTarget, storm.center) > safeRadius
  ) {
    bot.searchTarget = chooseSearchTarget(bot);
  }

  const navigationTarget = getBotNavigationTarget(bot, bot.searchTarget);
  const direction = normalize({
    x: navigationTarget.x - bot.position.x,
    y: navigationTarget.y - bot.position.y,
  });
  bot.aim = direction;
  bot.avoidTimer = Math.max(0, bot.avoidTimer - deltaTime);
  const moveInput = bot.avoidTimer > 0 ? bot.avoidDirection : direction;
  const moved = moveFighter(bot, moveInput, deltaTime);
  if (!moved) {
    bot.stuckTimer += deltaTime;
    if (bot.stuckTimer > 0.18) {
      const side = Math.random() < 0.5 ? 1 : -1;
      bot.avoidDirection = { x: -direction.y * side, y: direction.x * side };
      bot.avoidTimer = 0.75;
      bot.stuckTimer = 0;
    }
  } else {
    bot.stuckTimer = Math.max(0, bot.stuckTimer - deltaTime * 2);
  }
}

function chooseSearchTarget(bot: Fighter): Vector {
  const visibleFighters = [player, ...bots.filter((otherBot) => otherBot !== bot)].filter(
    (fighter) => fighter.health > 0 && !isSameTeam(bot, fighter),
  );
  const hiddenInBush = visibleFighters.find((fighter) => getBushAt(fighter.position));

  if (hiddenInBush) {
    const bush = getBushAt(hiddenInBush.position);
    if (bush) return { x: bush.x + bush.width / 2, y: bush.y + bush.height / 2 };
  }

  const safeBushes = bushes.filter((bush) => distance({ x: bush.x + bush.width / 2, y: bush.y + bush.height / 2 }, storm.center) < getStormRadius());
  const nearestBush = safeBushes.reduce<RectZone | undefined>((nearest, bush) => {
    if (!nearest) return bush;
    const bushCenter = { x: bush.x + bush.width / 2, y: bush.y + bush.height / 2 };
    const nearestCenter = { x: nearest.x + nearest.width / 2, y: nearest.y + nearest.height / 2 };
    return distance(bot.position, bushCenter) < distance(bot.position, nearestCenter) ? bush : nearest;
  }, undefined);

  if (nearestBush) {
    return { x: nearestBush.x + nearestBush.width / 2, y: nearestBush.y + nearestBush.height / 2 };
  }

  return { ...storm.center };
}

function collectMedkit(fighter: Fighter): void {
  const medkit = medkits.find((item) => distance(fighter.position, item.position) < fighter.radius + item.radius);
  if (!medkit || fighter.health >= fighter.maxHealth) return;

  const healMultiplier = fighter === player && selectedBuffie === "Curacion" ? 1.5 : 1;
  fighter.health = Math.min(fighter.maxHealth, fighter.health + medkit.heal * healMultiplier);
  medkits = medkits.filter((item) => item !== medkit);
  if (fighter === player) addMissionProgress("heal", 1);
  burst(medkit.position, "#8fffb0", 14);
}

function findNearestTarget(bot: Fighter): BotTarget | undefined {
  const targets = [player, ...bots.filter((otherBot) => otherBot !== bot)].filter(
    (target) => target.health > 0 && !isSameTeam(bot, target) && canSeeTarget(bot, target),
  );

  const nearestFighter = targets.reduce<Fighter | undefined>((nearest, target) => {
    if (!nearest) return target;
    return distance(bot.position, target.position) < distance(bot.position, nearest.position) ? target : nearest;
  }, undefined);

  if (selectedGameMode === "Browball") {
    const ballOwner = browballBall.ownerId === undefined ? undefined : getFighterById(browballBall.ownerId);
    if (ballOwner && ballOwner.teamId !== bot.teamId) return ballOwner;
    if (!ballOwner || ballOwner.id !== bot.id) return browballBall;
    return nearestFighter;
  }

  if (selectedGameMode !== "Atraco") return nearestFighter;

  const enemyBox = getEnemyHeistBox(bot.teamId);
  if (!enemyBox) return nearestFighter;
  if (!nearestFighter) return enemyBox;
  return distance(bot.position, nearestFighter.position) < 520 ? nearestFighter : enemyBox;
}

function canSeeTarget(bot: Fighter, target: Fighter): boolean {
  if (selectedGameMode === "Browball") return true;
  if (selectedGameMode === "Noqueo") return true;

  const targetBush = getBushAt(target.position);

  if (!targetBush) return true;

  const botBush = getBushAt(bot.position);
  return botBush === targetBush;
}

function getBotNavigationTarget(bot: Fighter, targetPosition: Vector): Vector {
  const blockingObstacle = findBlockingObstacle(bot.position, targetPosition, bot.radius + 34);
  if (!blockingObstacle) return targetPosition;

  return chooseObstacleBypassPoint(bot, targetPosition, blockingObstacle);
}

function findBlockingObstacle(start: Vector, target: Vector, margin: number): Obstacle | undefined {
  let nearestObstacle: Obstacle | undefined;
  let nearestDistance = Infinity;

  for (const obstacle of obstacles) {
    const expanded = expandRect(obstacle, margin);
    if (!lineIntersectsRect(start, target, expanded)) continue;

    const obstacleCenter = {
      x: obstacle.x + obstacle.width / 2,
      y: obstacle.y + obstacle.height / 2,
    };
    const obstacleDistance = distance(start, obstacleCenter);
    if (obstacleDistance < nearestDistance) {
      nearestObstacle = obstacle;
      nearestDistance = obstacleDistance;
    }
  }

  return nearestObstacle;
}

function chooseObstacleBypassPoint(bot: Fighter, targetPosition: Vector, obstacle: Obstacle): Vector {
  const margin = bot.radius + 74;
  const left = obstacle.x - margin;
  const right = obstacle.x + obstacle.width + margin;
  const top = obstacle.y - margin;
  const bottom = obstacle.y + obstacle.height + margin;
  const centerX = obstacle.x + obstacle.width / 2;
  const centerY = obstacle.y + obstacle.height / 2;
  const candidates = [
    { x: left, y: top },
    { x: right, y: top },
    { x: left, y: bottom },
    { x: right, y: bottom },
    { x: centerX, y: top },
    { x: centerX, y: bottom },
    { x: left, y: centerY },
    { x: right, y: centerY },
  ].map((candidate) => ({
    x: clamp(candidate.x, bot.radius, world.width - bot.radius),
    y: clamp(candidate.y, bot.radius, world.height - bot.radius),
  }));

  let bestCandidate: Vector | undefined;
  let bestScore = Infinity;

  for (const candidate of candidates) {
    if (!isBotWaypointClear(candidate, bot.radius + 8)) continue;

    const routeStillBlocked = Boolean(findBlockingObstacle(bot.position, candidate, bot.radius + 8));
    const nextLegBlocked = Boolean(findBlockingObstacle(candidate, targetPosition, bot.radius + 8));
    const score =
      distance(bot.position, candidate) +
      distance(candidate, targetPosition) +
      (routeStillBlocked ? 650 : 0) +
      (nextLegBlocked ? 180 : 0);

    if (score < bestScore) {
      bestCandidate = candidate;
      bestScore = score;
    }
  }

  if (bestCandidate) return bestCandidate;

  const toTarget = normalize({
    x: targetPosition.x - bot.position.x,
    y: targetPosition.y - bot.position.y,
  });
  return {
    x: clamp(bot.position.x - toTarget.y * 180, bot.radius, world.width - bot.radius),
    y: clamp(bot.position.y + toTarget.x * 180, bot.radius, world.height - bot.radius),
  };
}

function isBotWaypointClear(position: Vector, radius: number): boolean {
  if (obstacles.some((obstacle) => circleRectCollision(position, radius, obstacle))) return false;
  if (heistBoxes.some((box) => box.health > 0 && circleRectCollision(position, radius, getHeistBoxRect(box)))) return false;
  return true;
}

function expandRect(rect: RectZone, margin: number): RectZone {
  return {
    x: rect.x - margin,
    y: rect.y - margin,
    width: rect.width + margin * 2,
    height: rect.height + margin * 2,
  };
}

function lineIntersectsRect(start: Vector, end: Vector, rect: RectZone): boolean {
  const direction = {
    x: end.x - start.x,
    y: end.y - start.y,
  };
  let minTime = 0;
  let maxTime = 1;

  const clip = (axisStart: number, axisDirection: number, min: number, max: number): boolean => {
    if (Math.abs(axisDirection) < 0.0001) return axisStart >= min && axisStart <= max;

    const first = (min - axisStart) / axisDirection;
    const second = (max - axisStart) / axisDirection;
    const entry = Math.min(first, second);
    const exit = Math.max(first, second);
    minTime = Math.max(minTime, entry);
    maxTime = Math.min(maxTime, exit);
    return minTime <= maxTime;
  };

  return clip(start.x, direction.x, rect.x, rect.x + rect.width) && clip(start.y, direction.y, rect.y, rect.y + rect.height);
}

function updateBullets(deltaTime: number): void {
  const nextBullets: Bullet[] = [];

  for (const bullet of bullets) {
    bullet.life -= deltaTime;
    if (isLobbedBullet(bullet)) {
      bullet.lobTime = Math.min(bullet.lobDuration, bullet.lobTime + deltaTime);
    }
    if (isLandedFuseBullet(bullet)) {
      bullet.fuseTime = Math.max(0, bullet.fuseTime - deltaTime);
    }
    updateHomingBullet(bullet, deltaTime);
    bullet.position.x += bullet.velocity.x * deltaTime;
    bullet.position.y += bullet.velocity.y * deltaTime;

    if (isLobbedBullet(bullet) && hasLobbedBulletLanded(bullet)) {
      bullet.velocity = { x: 0, y: 0 };
      bullet.lobTime = bullet.lobDuration;
    }

    const hitObstacle = isLobbedBomb(bullet) ? undefined : obstacles.find((obstacle) => circleRectCollision(bullet.position, bullet.radius, obstacle));

    if (
      hasFuseBulletExpired(bullet) ||
      bullet.life <= 0 ||
      bullet.position.x < 0 ||
      bullet.position.x > world.width ||
      bullet.position.y < 0 ||
      bullet.position.y > world.height
    ) {
      if (bullet.explosionRadius > 0) explodeBullet(bullet);
      if (bullet.splitOnEnd) splitCactusBullet(bullet);
      burst(bullet.position, bullet.color, 5);
      continue;
    }

    if (isLobbedBulletAirborne(bullet) || isLandedFuseBullet(bullet)) {
      nextBullets.push(bullet);
      continue;
    }

    if (hitObstacle) {
      let bounced = false;
      if (bullet.breaksWalls) {
        hitObstacle.health -= bullet.damage;
        burst(bullet.position, "#f4a261", 10);
        if (hitObstacle.health <= 0) {
          burst(
            { x: hitObstacle.x + hitObstacle.width / 2, y: hitObstacle.y + hitObstacle.height / 2 },
            "#8d6a35",
            34,
          );
          obstacles = obstacles.filter((obstacle) => obstacle !== hitObstacle);
        }
      } else if (bullet.bouncesLeft > 0) {
        bounceBullet(bullet, hitObstacle);
        burst(bullet.position, "#b8c0ff", 8);
        nextBullets.push(bullet);
        bounced = true;
      } else {
        burst(bullet.position, bullet.color, 5);
      }
      if (!bounced) {
        if (bullet.explosionRadius > 0) explodeBullet(bullet);
        if (bullet.splitOnEnd) splitCactusBullet(bullet);
      }
      continue;
    }

    if (
      activePet &&
      bullet.owner === "bot" &&
      !isFriendlyFireByOwner(bullet.ownerId, player) &&
      distance(activePet.position, bullet.position) < activePet.radius + bullet.radius
    ) {
      activePet.health -= bullet.damage * 0.75;
      burst(bullet.position, activePet.pet.color, 8);
      if (activePet.health <= 0) {
        burst(activePet.position, activePet.pet.color, 18);
        activePet = undefined;
      }
      continue;
    }

    const hitBox = findBulletBoxHit(bullet);
    if (hitBox) {
      damageHeistBox(hitBox, bullet.damage, bullet.position, bullet.color);
      if (bullet.explosionRadius > 0) explodeBullet(bullet);
      if (bullet.splitOnEnd) splitCactusBullet(bullet);
      continue;
    }

    const hit = findBulletHit(bullet);
    if (hit) {
      hit.health -= bullet.damage;
      if (bullet.poisonDuration > 0) {
        hit.poisonTime = bullet.poisonDuration;
        hit.poisonDamagePerSecond = bullet.poisonDamagePerSecond;
      }
      burst(bullet.position, bullet.color, 8);
      if (bullet.explosionRadius > 0) explodeBullet(bullet);
      if (bullet.splitOnEnd) splitCactusBullet(bullet);

      removeDefeatedBots(getFighterById(bullet.ownerId));

      continue;
    }

    nextBullets.push(bullet);
  }

  bullets = nextBullets;
}

function findBulletBoxHit(bullet: Bullet): HeistBox | undefined {
  if (selectedGameMode !== "Atraco") return undefined;
  const owner = [player, ...bots].find((fighter) => fighter.id === bullet.ownerId);
  if (!owner) return undefined;

  return heistBoxes.find(
    (box) => box.teamId !== owner.teamId && box.health > 0 && circleRectCollision(bullet.position, bullet.radius, getHeistBoxRect(box)),
  );
}

function damageHeistBox(box: HeistBox, damage: number, position: Vector, color: string): void {
  box.health = Math.max(0, box.health - damage);
  burst(position, color, box.health > 0 ? 8 : 42);
  if (box.health === 0) updateHeistOutcome();
}

function updateHeistOutcome(): void {
  if (selectedGameMode !== "Atraco" || gameState !== "playing") return;

  const playerBox = getHeistBox(player.teamId);
  const enemyBox = getRivalHeistBox(player.teamId);
  if (!playerBox || !enemyBox) return;

  if (enemyBox.health <= 0) {
    finalPlacement = 1;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    addMissionProgress("win", 1);
    gameState = "victory";
    returnToMenuTimer = 2.2;
    return;
  }

  if (playerBox.health <= 0) {
    defeated = true;
    finalPlacement = 2;
    finalTrophyChange = getTrophyChange(finalPlacement);
    applyTrophyChange(finalTrophyChange);
    gameState = "gameOver";
    returnToMenuTimer = 2.2;
  }
}

function updateHomingBullet(bullet: Bullet, deltaTime: number): void {
  if (!bullet.homing) return;

  const target = findHomingTarget(bullet);
  if (!target) return;

  const speed = Math.hypot(bullet.velocity.x, bullet.velocity.y);
  const desired = normalize({
    x: target.position.x - bullet.position.x,
    y: target.position.y - bullet.position.y,
  });
  const turn = Math.min(1, deltaTime * 7);
  const current = normalize(bullet.velocity);
  const direction = normalize({
    x: current.x + (desired.x - current.x) * turn,
    y: current.y + (desired.y - current.y) * turn,
  });

  bullet.velocity.x = direction.x * speed;
  bullet.velocity.y = direction.y * speed;
}

function findHomingTarget(bullet: Bullet): Fighter | undefined {
  const targets = [player, ...bots].filter(
    (target) => target.id !== bullet.ownerId && target.health > 0 && !isFriendlyFireByOwner(bullet.ownerId, target),
  );
  return targets.reduce<Fighter | undefined>((nearest, target) => {
    if (!nearest) return target;
    return distance(bullet.position, target.position) < distance(bullet.position, nearest.position) ? target : nearest;
  }, undefined);
}

function explodeBullet(bullet: Bullet): void {
  burst(bullet.position, "#ffdd00", 34);

  for (const fighter of [player, ...bots]) {
    if (fighter.id === bullet.ownerId || fighter.health <= 0 || isFriendlyFireByOwner(bullet.ownerId, fighter)) continue;

    const hitDistance = distance(fighter.position, bullet.position);
    if (hitDistance > bullet.explosionRadius) continue;

    const damageScale = 1 - hitDistance / bullet.explosionRadius;
    const damage = bullet.explosionDamage * (0.45 + damageScale * 0.55);
    fighter.health -= damage;
  }

  if (selectedGameMode === "Atraco") {
    const owner = [player, ...bots].find((fighter) => fighter.id === bullet.ownerId);
    const hitBox = owner ? getEnemyHeistBox(owner.teamId) : undefined;
    if (hitBox && circleRectCollision(bullet.position, bullet.explosionRadius, getHeistBoxRect(hitBox))) {
      damageHeistBox(hitBox, bullet.explosionDamage, bullet.position, "#ffdd00");
    }
  }

  removeDefeatedBots(getFighterById(bullet.ownerId));
}

function bounceBullet(bullet: Bullet, obstacle: Obstacle): void {
  const obstacleCenter = {
    x: obstacle.x + obstacle.width / 2,
    y: obstacle.y + obstacle.height / 2,
  };
  const normalizedX = Math.abs((bullet.position.x - obstacleCenter.x) / (obstacle.width / 2));
  const normalizedY = Math.abs((bullet.position.y - obstacleCenter.y) / (obstacle.height / 2));

  if (normalizedX > normalizedY) {
    bullet.velocity.x *= -1;
    bullet.position.x += Math.sign(bullet.velocity.x) * (bullet.radius + 4);
  } else {
    bullet.velocity.y *= -1;
    bullet.position.y += Math.sign(bullet.velocity.y) * (bullet.radius + 4);
  }

  bullet.bouncesLeft -= 1;
  bullet.life += 0.18;
}

function splitCactusBullet(bullet: Bullet): void {
  if (bullet.isShard) return;

  for (let index = 0; index < 5; index += 1) {
    const baseAngle = Math.atan2(bullet.velocity.y, bullet.velocity.x);
    const angle = baseAngle + (index - 2) * 0.42;
    const direction = {
      x: Math.cos(angle),
      y: Math.sin(angle),
    };

    bullets.push({
      owner: bullet.owner,
      ownerId: bullet.ownerId,
      breaksWalls: false,
      position: { ...bullet.position },
      velocity: {
        x: direction.x * 720,
        y: direction.y * 720,
      },
      radius: 5,
      damage: 13,
      life: 0.42,
      color: "#52b788",
      poisonDuration: 0,
      poisonDamagePerSecond: 0,
      explosionRadius: 0,
      explosionDamage: 0,
      splitOnEnd: false,
      isShard: true,
      bouncesLeft: 0,
      homing: false,
    });
  }

  burst(bullet.position, "#52b788", 18);
}

function findBulletHit(bullet: Bullet): Fighter | undefined {
  const targets = [player, ...bots].filter(
    (target) => target.id !== bullet.ownerId && target.health > 0 && !isFriendlyFireByOwner(bullet.ownerId, target),
  );
  return targets.find((target) => distance(target.position, bullet.position) < target.radius + bullet.radius);
}

function removeDefeatedBots(killer?: Fighter): void {
  const defeatedBots = bots.filter(
    (bot) => bot.health <= 0 && ((selectedGameMode !== "Duo" && selectedGameMode !== "Atraco" && selectedGameMode !== "Browball") || bot.respawnTimer === 0),
  );
  for (const bot of defeatedBots) {
    if (killer && killer.teamId !== bot.teamId) chargeUltimate(killer, ultimateChargePerKill);
    if (canFighterRespawn(bot)) {
      bot.respawnTimer = getRespawnSeconds();
      bot.velocity = { x: 0, y: 0 };
    }
    burst(bot.position, bot.color, 22);
  }
  if (defeatedBots.length > 0) addMissionProgress("eliminate", defeatedBots.length);
  bots = bots.filter((bot) => bot.health > 0 || (bot.respawnTimer > 0 && canFighterRespawn(bot)));
}

function getFighterById(id: number): Fighter | undefined {
  return [player, ...bots].find((fighter) => fighter.id === id);
}

function isLobbedBomb(bullet: Bullet): boolean {
  const owner = getFighterById(bullet.ownerId);
  return owner?.name === "Alquimista" || owner?.name === "Dinamita";
}

function isDynamiteBomb(bullet: Bullet): boolean {
  return getFighterById(bullet.ownerId)?.name === "Dinamita";
}

function isLobbedBullet(bullet: Bullet): bullet is Bullet & { lobTime: number; lobDuration: number } {
  return bullet.lobTime !== undefined && bullet.lobDuration !== undefined;
}

function isLobbedBulletAirborne(bullet: Bullet): boolean {
  return isLobbedBullet(bullet) && bullet.lobTime < bullet.lobDuration;
}

function hasLobbedBulletLanded(bullet: Bullet): boolean {
  return isLobbedBullet(bullet) && bullet.lobTime >= bullet.lobDuration;
}

function isLandedFuseBullet(bullet: Bullet): bullet is Bullet & { fuseTime: number } {
  return hasLobbedBulletLanded(bullet) && bullet.fuseTime !== undefined && bullet.fuseTime > 0;
}

function hasFuseBulletExpired(bullet: Bullet): boolean {
  return hasLobbedBulletLanded(bullet) && bullet.fuseTime !== undefined && bullet.fuseTime <= 0;
}

function getLobbedBulletHeight(bullet: Bullet): number {
  if (!isLobbedBullet(bullet)) return 0;

  const progress = clamp(bullet.lobTime / bullet.lobDuration, 0, 1);
  return Math.sin(progress * Math.PI) * 92;
}

function getFuseProgress(bullet: Bullet & { fuseTime: number }): number {
  return clamp(1 - bullet.fuseTime / (bullet.fuseDuration ?? 1), 0, 1);
}

function chargeUltimate(fighter: Fighter, amount: number): void {
  const chargeMultiplier = fighter === player && selectedBuffie === "Ulti" ? 1.35 : 1;
  fighter.ultimateCharge = clamp(fighter.ultimateCharge + amount * chargeMultiplier, 0, ultimateRequiredCharge);
}

function updateSparks(deltaTime: number): void {
  sparks = sparks.filter((spark) => {
    spark.life -= deltaTime;
    spark.position.x += spark.velocity.x * deltaTime;
    spark.position.y += spark.velocity.y * deltaTime;
    return spark.life > 0;
  });
}

function moveFighter(fighter: Fighter, input: Vector, deltaTime: number): boolean {
  const direction = normalize(input);
  const previous = { ...fighter.position };
  let blocked = false;
  fighter.velocity.x = direction.x * fighter.speed;
  fighter.velocity.y = direction.y * fighter.speed;
  fighter.position.x += fighter.velocity.x * deltaTime;
  fighter.position.y += fighter.velocity.y * deltaTime;
  fighter.position.x = clamp(fighter.position.x, fighter.radius, world.width - fighter.radius);
  fighter.position.y = clamp(fighter.position.y, fighter.radius, world.height - fighter.radius);

  for (const obstacle of obstacles) {
    if (circleRectCollision(fighter.position, fighter.radius, obstacle)) {
      fighter.position.x = previous.x;
      fighter.position.y = previous.y;
      blocked = true;
      break;
    }
  }

  for (const box of heistBoxes) {
    if (box.health > 0 && circleRectCollision(fighter.position, fighter.radius, getHeistBoxRect(box))) {
      fighter.position.x = previous.x;
      fighter.position.y = previous.y;
      blocked = true;
      break;
    }
  }

  return !blocked && distance(previous, fighter.position) > 0.1;
}

function attack(fighter: Fighter, owner: "player" | "bot"): void {
  if (fighter.name === "Fang" || fighter.name === "Lobo" || fighter.name === "Tiburon") {
    slashMelee(fighter, {
      range: fighter.radius + (fighter.name === "Tiburon" ? 126 : 96),
      halfArc: fighter.name === "Tiburon" ? 0.62 : 0.82,
      color: fighter === player ? "#f8f9fa" : fighter.color,
      burstColor: fighter.name === "Tiburon" ? "#38bdf8" : fighter.color,
      damageMultiplier: fighter.name === "Fang" ? 1.18 : 1,
    });
    return;
  }

  if (fighter.name === "Escorpion" || fighter.name === "Medusa" || fighter.name === "Flor" || fighter.name === "Venus") {
    slashMelee(fighter, {
      range: fighter.radius + (fighter.name === "Escorpion" ? 132 : 112),
      halfArc: fighter.name === "Escorpion" ? 0.48 : 0.68,
      color: fighter.name === "Escorpion" ? "#f4a261" : fighter.color,
      burstColor: fighter.name === "Escorpion" ? "#c77d42" : fighter.color,
      poisonDuration: 2.4,
      poisonDamagePerSecond: Math.max(7, fighter.bulletDamage * 0.55),
    });
    return;
  }

  if (fighter.name === "Mantis") {
    slashMelee(fighter, {
      range: fighter.radius + 92,
      halfArc: 0.72,
      color: fighter === player ? "#d8f3dc" : "#95d5b2",
      burstColor: "#d8f3dc",
      damageMultiplier: 0.9,
    });
    return;
  }

  if (fighter.name === "Samurai") {
    slashMelee(fighter, {
      range: fighter.radius + 118,
      halfArc: 0.45,
      color: fighter === player ? "#f8f9fa" : "#ffccd5",
      burstColor: "#f8f9fa",
      damageMultiplier: 1.22,
    });
    return;
  }

  if (
    fighter.name === "Turbo" ||
    fighter.name === "Cometa" ||
    fighter.name === "Centella" ||
    fighter.name === "Raptor" ||
    fighter.name === "Ninja" ||
    fighter.name === "Sombra" ||
    fighter.name === "Mercurio" ||
    fighter.name === "Relampago" ||
    fighter.name === "Rayo" ||
    fighter.name === "Espectro"
  ) {
    dashStrike(fighter, {
      distance:
        fighter.name === "Centella" || fighter.name === "Relampago" || fighter.name === "Rayo"
          ? 170
          : fighter.name === "Turbo" || fighter.name === "Mercurio"
            ? 150
            : 125,
      range: fighter.radius + 36,
      damageMultiplier: fighter.name === "Cometa" || fighter.name === "Sombra" ? 1.25 : 0.9,
      color: fighter.name === "Centella" ? "#f9dc5c" : fighter.color,
    });
    return;
  }

  if (
    fighter.name === "Muro" ||
    fighter.name === "Titan" ||
    fighter.name === "Bunker" ||
    fighter.name === "Golem" ||
    fighter.name === "Onix" ||
    fighter.name === "Martillo" ||
    fighter.name === "Guardian" ||
    fighter.name === "Terra" ||
    fighter.name === "Granito" ||
    fighter.name === "Obsidiana" ||
    fighter.name === "Paladin"
  ) {
    groundSlam(fighter, {
      radius:
        fighter.name === "Golem" || fighter.name === "Granito"
          ? 190
          : fighter.name === "Titan" || fighter.name === "Martillo" || fighter.name === "Guardian"
            ? 170
            : 145,
      damageMultiplier: fighter.name === "Bunker" || fighter.name === "Guardian" ? 0.8 : 1.05,
      color: fighter.name === "Muro" ? "#74c0fc" : fighter.color,
    });
    return;
  }

  if (fighter.name === "Magnet" || fighter.name === "Robot") {
    magnetPull(fighter, {
      radius: fighter.name === "Robot" ? 210 : 250,
      pullDistance: fighter.name === "Robot" ? 80 : 120,
      damageMultiplier: 0.85,
      color: fighter.color,
    });
    return;
  }

  if (fighter.name === "Vortex" || fighter.name === "Quasar" || fighter.name === "Tormenta") {
    radialPulse(fighter, {
      radius: fighter.name === "Vortex" || fighter.name === "Tormenta" ? 210 : 175,
      damageMultiplier: fighter.name === "Quasar" ? 0.78 : 0.9,
      color: fighter.color,
    });
    return;
  }

  shoot(fighter, owner);
}

function isMeleeFighter(fighter: Fighter): boolean {
  return (
    fighter.name === "Mantis" ||
    fighter.name === "Samurai" ||
    fighter.name === "Fang" ||
    fighter.name === "Lobo" ||
    fighter.name === "Tiburon" ||
    fighter.name === "Escorpion" ||
    fighter.name === "Medusa" ||
    fighter.name === "Flor" ||
    fighter.name === "Venus" ||
    fighter.name === "Turbo" ||
    fighter.name === "Cometa" ||
    fighter.name === "Centella" ||
    fighter.name === "Raptor" ||
    fighter.name === "Ninja" ||
    fighter.name === "Sombra" ||
    fighter.name === "Mercurio" ||
    fighter.name === "Relampago" ||
    fighter.name === "Rayo" ||
    fighter.name === "Espectro" ||
    fighter.name === "Muro" ||
    fighter.name === "Titan" ||
    fighter.name === "Bunker" ||
    fighter.name === "Golem" ||
    fighter.name === "Onix" ||
    fighter.name === "Martillo" ||
    fighter.name === "Guardian" ||
    fighter.name === "Terra" ||
    fighter.name === "Granito" ||
    fighter.name === "Obsidiana" ||
    fighter.name === "Paladin" ||
    fighter.name === "Vortex" ||
    fighter.name === "Quasar" ||
    fighter.name === "Tormenta" ||
    fighter.name === "Magnet" ||
    fighter.name === "Robot"
  );
}

function slashMelee(
  fighter: Fighter,
  options: {
    range: number;
    halfArc: number;
    color: string;
    burstColor: string;
    damageMultiplier?: number;
    poisonDuration?: number;
    poisonDamagePerSecond?: number;
  },
): void {
  const angle = Math.atan2(fighter.aim.y, fighter.aim.x);
  const targets = [player, ...bots].filter((target) => target.id !== fighter.id && target.health > 0 && !isSameTeam(fighter, target));
  const enemyBox = selectedGameMode === "Atraco" ? getEnemyHeistBox(fighter.teamId) : undefined;

  slashes.push({
    position: { ...fighter.position },
    angle,
    life: 0.16,
    color: options.color,
  });

  for (const target of targets) {
    const toTarget = {
      x: target.position.x - fighter.position.x,
      y: target.position.y - fighter.position.y,
    };
    const targetDistance = Math.hypot(toTarget.x, toTarget.y);
    if (targetDistance > options.range + target.radius) continue;

    const targetAngle = Math.atan2(toTarget.y, toTarget.x);
    if (Math.abs(shortestAngleDifference(angle, targetAngle)) > options.halfArc) continue;

    target.health -= fighter.bulletDamage * (options.damageMultiplier ?? 1);
    if (options.poisonDuration && options.poisonDamagePerSecond) {
      target.poisonTime = options.poisonDuration;
      target.poisonDamagePerSecond = options.poisonDamagePerSecond;
    }
    burst(target.position, options.burstColor, 12);
  }

  if (enemyBox && isBoxInMeleeArc(fighter, enemyBox, angle, options.range, options.halfArc)) {
    damageHeistBox(enemyBox, fighter.bulletDamage * (options.damageMultiplier ?? 1), enemyBox.position, options.burstColor);
  }

  removeDefeatedBots(fighter);
}

function dashStrike(
  fighter: Fighter,
  options: {
    distance: number;
    range: number;
    damageMultiplier: number;
    color: string;
  },
): void {
  const direction = normalize(fighter.aim);
  if (direction.x === 0 && direction.y === 0) return;

  const previous = { ...fighter.position };
  const targetPosition = {
    x: clamp(fighter.position.x + direction.x * options.distance, fighter.radius, world.width - fighter.radius),
    y: clamp(fighter.position.y + direction.y * options.distance, fighter.radius, world.height - fighter.radius),
  };

  fighter.position = targetPosition;
  fighter.velocity = { x: direction.x * fighter.speed, y: direction.y * fighter.speed };

  if (
    obstacles.some((obstacle) => circleRectCollision(fighter.position, fighter.radius, obstacle)) ||
    heistBoxes.some((box) => box.health > 0 && circleRectCollision(fighter.position, fighter.radius, getHeistBoxRect(box)))
  ) {
    fighter.position = previous;
  }

  slashes.push({
    position: { ...fighter.position },
    angle: Math.atan2(direction.y, direction.x),
    life: 0.16,
    color: options.color,
  });

  damageEnemiesInRadius(fighter, options.range, fighter.bulletDamage * options.damageMultiplier, options.color);
  damageEnemyBoxInRadius(fighter, options.range + 36, fighter.bulletDamage * options.damageMultiplier, options.color);
  removeDefeatedBots(fighter);
}

function groundSlam(
  fighter: Fighter,
  options: {
    radius: number;
    damageMultiplier: number;
    color: string;
  },
): void {
  burst(fighter.position, options.color, 32);
  damageEnemiesInRadius(fighter, options.radius, fighter.bulletDamage * options.damageMultiplier, options.color);
  damageEnemyBoxInRadius(fighter, options.radius, fighter.bulletDamage * options.damageMultiplier, options.color);
  removeDefeatedBots(fighter);
}

function radialPulse(
  fighter: Fighter,
  options: {
    radius: number;
    damageMultiplier: number;
    color: string;
  },
): void {
  burst(fighter.position, options.color, 24);
  damageEnemiesInRadius(fighter, options.radius, fighter.bulletDamage * options.damageMultiplier, options.color);
  damageEnemyBoxInRadius(fighter, options.radius, fighter.bulletDamage * options.damageMultiplier, options.color);
  removeDefeatedBots(fighter);
}

function magnetPull(
  fighter: Fighter,
  options: {
    radius: number;
    pullDistance: number;
    damageMultiplier: number;
    color: string;
  },
): void {
  burst(fighter.position, options.color, 30);

  for (const target of [player, ...bots]) {
    if (target.id === fighter.id || target.health <= 0 || isSameTeam(fighter, target)) continue;

    const toMagnet = {
      x: fighter.position.x - target.position.x,
      y: fighter.position.y - target.position.y,
    };
    const targetDistance = Math.hypot(toMagnet.x, toMagnet.y);
    if (targetDistance > options.radius + target.radius) continue;

    const direction = normalize(toMagnet);
    const previous = { ...target.position };
    const pull = options.pullDistance * (1 - clamp(targetDistance / options.radius, 0, 0.75));
    target.position.x = clamp(target.position.x + direction.x * pull, target.radius, world.width - target.radius);
    target.position.y = clamp(target.position.y + direction.y * pull, target.radius, world.height - target.radius);
    target.velocity.x = direction.x * target.speed * 0.7;
    target.velocity.y = direction.y * target.speed * 0.7;

    if (
      obstacles.some((obstacle) => circleRectCollision(target.position, target.radius, obstacle)) ||
      heistBoxes.some((box) => box.health > 0 && circleRectCollision(target.position, target.radius, getHeistBoxRect(box)))
    ) {
      target.position = previous;
    }

    target.health -= fighter.bulletDamage * options.damageMultiplier;
    burst(target.position, options.color, 14);
  }

  damageEnemyBoxInRadius(fighter, options.radius * 0.55, fighter.bulletDamage * options.damageMultiplier, options.color);
  removeDefeatedBots(fighter);
}

function damageEnemiesInRadius(fighter: Fighter, radius: number, damage: number, color: string): void {
  for (const target of [player, ...bots]) {
    if (target.id === fighter.id || target.health <= 0 || isSameTeam(fighter, target)) continue;
    if (distance(fighter.position, target.position) > radius + target.radius) continue;

    target.health -= damage;
    burst(target.position, color, 12);
  }
}

function damageEnemyBoxInRadius(fighter: Fighter, radius: number, damage: number, color: string): void {
  const enemyBox = selectedGameMode === "Atraco" ? getEnemyHeistBox(fighter.teamId) : undefined;
  if (!enemyBox || !circleRectCollision(fighter.position, radius, getHeistBoxRect(enemyBox))) return;

  damageHeistBox(enemyBox, damage, enemyBox.position, color);
}

function isBoxInMeleeArc(fighter: Fighter, box: HeistBox, angle: number, range: number, halfArc: number): boolean {
  const toBox = {
    x: box.position.x - fighter.position.x,
    y: box.position.y - fighter.position.y,
  };
  const boxDistance = Math.hypot(toBox.x, toBox.y);
  if (boxDistance > range + Math.max(box.width, box.height) / 2) return false;

  const boxAngle = Math.atan2(toBox.y, toBox.x);
  return Math.abs(shortestAngleDifference(angle, boxAngle)) <= halfArc;
}

function updateSlashes(deltaTime: number): void {
  slashes = slashes.filter((slash) => {
    slash.life -= deltaTime;
    return slash.life > 0;
  });
}

function shoot(fighter: Fighter, owner: "player" | "bot"): void {
  const baseAngle = Math.atan2(fighter.aim.y, fighter.aim.x);
  const middle = (fighter.bulletCount - 1) / 2;
  const throwsAlchemyBombs = fighter.name === "Alquimista";
  const throwsDynamiteBombs = fighter.name === "Dinamita";
  const throwsLobbedBombs = throwsAlchemyBombs || throwsDynamiteBombs;

  for (let index = 0; index < fighter.bulletCount; index += 1) {
    const angle = baseAngle + (index - middle) * fighter.spread;
    const direction = { x: Math.cos(angle), y: Math.sin(angle) };
    const playerBuffie = owner === "player" ? selectedBuffie : undefined;
    const critical = playerBuffie === "Critico" && Math.random() < 0.25;

    bullets.push({
      owner,
      ownerId: fighter.id,
      position: {
        x: fighter.position.x + direction.x * (fighter.radius + 12),
        y: fighter.position.y + direction.y * (fighter.radius + 12),
      },
      velocity: {
        x: direction.x * fighter.bulletSpeed * (throwsLobbedBombs ? 0.82 : 1),
        y: direction.y * fighter.bulletSpeed * (throwsLobbedBombs ? 0.82 : 1),
      },
      radius: fighter.bulletRadius + (throwsLobbedBombs ? 3 : 0) + (playerBuffie === "Bala grande" ? 2 : 0),
      damage: fighter.bulletDamage * (throwsAlchemyBombs ? 0.75 : throwsDynamiteBombs ? 0.7 : 1) * (critical ? 1.8 : 1),
      life: (throwsLobbedBombs ? 2 : fighter.bulletLife) * (playerBuffie === "Alcance" ? 1.25 : 1),
      color:
        throwsAlchemyBombs
          ? "#b6f542"
          : throwsDynamiteBombs
            ? "#ef4444"
            : fighter.name === "Kobra"
          ? "#58d68d"
          : fighter.name === "Jade"
            ? "#2a9d8f"
            : fighter.name === "Tiburon"
              ? "#38bdf8"
              : owner === "player"
                ? "#ffe66d"
                : "#ff5c8a",
      breaksWalls: fighter.name === "Boomer" || playerBuffie === "Rompe muros",
      poisonDuration: fighter.name === "Kobra" || throwsAlchemyBombs || playerBuffie === "Veneno" ? 3 : 0,
      poisonDamagePerSecond:
        fighter.name === "Kobra" || throwsAlchemyBombs || playerBuffie === "Veneno" ? Math.max(5, fighter.bulletDamage * (throwsAlchemyBombs ? 0.55 : 0.45)) : 0,
      explosionRadius: throwsAlchemyBombs ? 135 : throwsDynamiteBombs ? 150 : fighter.name === "Nova" || playerBuffie === "Explosivo" ? 150 : 0,
      explosionDamage: throwsAlchemyBombs ? fighter.bulletDamage * 1.55 : throwsDynamiteBombs ? fighter.bulletDamage * 1.75 : fighter.name === "Nova" || playerBuffie === "Explosivo" ? 72 : 0,
      splitOnEnd: fighter.name === "Cactus",
      isShard: false,
      bouncesLeft: fighter.name === "Echo" || playerBuffie === "Rebote" ? 3 : 0,
      homing: fighter.name === "Jade",
      ...(throwsLobbedBombs ? { lobTime: 0, lobDuration: 0.82, fuseTime: throwsDynamiteBombs ? 0.55 : 1, fuseDuration: throwsDynamiteBombs ? 0.55 : 1 } : {}),
    });

    if (playerBuffie === "Robo vida") {
      fighter.health = Math.min(fighter.maxHealth, fighter.health + fighter.bulletDamage * 0.08);
    }
  }
}

function render(): void {
  if (gameState === "menu") {
    drawStartScreen();
    return;
  }

  if (gameState === "characters") {
    drawCharacterScreen();
    return;
  }

  if (gameState === "shop") {
    drawShopScreen();
    return;
  }

  if (gameState === "buffies") {
    drawBuffiesScreen();
    return;
  }

  const camera = getCamera();

  context.clearRect(0, 0, width, height);
  drawBackground(camera);

  context.save();
  context.translate(-camera.x, -camera.y);
  drawArena();
  if (selectedGameMode === "Browball") drawBrowballField();
  drawBushes();
  drawObstacles();
  if (selectedGameMode === "Atraco") drawHeistBoxes();
  if (selectedGameMode === "Browball") drawBrowballBall();
  for (const medkit of medkits) drawMedkit(medkit);
  for (const bullet of bullets) drawBullet(bullet);
  for (const slash of slashes) drawSlash(slash);
  for (const spark of sparks) drawSpark(spark);
  for (const bot of bots) {
    if (bot.health > 0 && canPlayerSeeFighter(bot)) drawFighter(bot, false);
  }
  if (activePet) drawActivePet(activePet);
  if (!defeated && player.health > 0) drawFighter(player, true);
  drawAimLine();
  if (selectedGameMode !== "Atraco" && selectedGameMode !== "Noqueo") drawStorm();
  context.restore();

  drawHud();
  drawBushVisionOverlay();
  if (survivePromptTimer > 0) drawSurvivePrompt();
  if (gameState === "gameOver") drawGameOver();
  if (gameState === "victory") drawVictory();
}

function canPlayerSeeFighter(fighter: Fighter): boolean {
  const playerBush = getBushAt(player.position);
  const fighterBush = getBushAt(fighter.position);

  if (!fighterBush) return true;
  if (playerBush && playerBush === fighterBush) return true;

  return distance(player.position, fighter.position) <= bushVisionRadius;
}

function drawStartScreen(): void {
  const centerX = width / 2;
  playButton.width = Math.min(240, width - 48);
  playButton.height = 64;
  playButton.x = centerX - playButton.width / 2;
  playButton.y = height - 150;
  const modeGap = 6;
  const modeButtonWidth = Math.min(86, Math.floor((width - 48 - modeGap * 4) / 5));
  const modeStartX = centerX - (modeButtonWidth * 5 + modeGap * 4) / 2;
  soloModeButton.width = modeButtonWidth;
  soloModeButton.height = 38;
  duoModeButton.width = modeButtonWidth;
  duoModeButton.height = 38;
  heistModeButton.width = modeButtonWidth;
  heistModeButton.height = 38;
  knockoutModeButton.width = modeButtonWidth;
  knockoutModeButton.height = 38;
  browballModeButton.width = modeButtonWidth;
  browballModeButton.height = 38;
  soloModeButton.x = modeStartX;
  duoModeButton.x = soloModeButton.x + modeButtonWidth + modeGap;
  heistModeButton.x = duoModeButton.x + modeButtonWidth + modeGap;
  knockoutModeButton.x = heistModeButton.x + modeButtonWidth + modeGap;
  browballModeButton.x = knockoutModeButton.x + modeButtonWidth + modeGap;
  soloModeButton.y = height - 72;
  duoModeButton.y = height - 72;
  heistModeButton.y = height - 72;
  knockoutModeButton.y = height - 72;
  browballModeButton.y = height - 72;
  difficultyButton.width = 128;
  difficultyButton.height = 38;
  difficultyButton.x = 18;
  difficultyButton.y = 18;
  trophyCounter.width = 118;
  trophyCounter.height = 38;
  trophyCounter.x = difficultyButton.x + difficultyButton.width + 10;
  trophyCounter.y = difficultyButton.y;
  coinCounter.width = 118;
  coinCounter.height = 38;
  coinCounter.x = trophyCounter.x + trophyCounter.width + 10;
  coinCounter.y = trophyCounter.y;
  characterButton.width = 150;
  characterButton.height = 38;
  characterButton.x = Math.max(18, width - characterButton.width - 18);
  characterButton.y = 18;
  shopButton.width = 110;
  shopButton.height = 38;
  buffiesButton.width = 110;
  buffiesButton.height = 38;
  buffiesButton.x = characterButton.x - buffiesButton.width - 10;
  buffiesButton.y = 18;
  shopButton.x = buffiesButton.x - shopButton.width - 10;
  shopButton.y = 18;

  context.fillStyle = "#13261f";
  context.fillRect(0, 0, width, height);

  context.save();
  context.translate(width / 2, height / 2 - 76);
  drawCharacterPortrait(selectedCharacter, 0, 0, 2.35, false);
  drawSelectedCharacterTrophyBadge(height < 560 ? -112 : -150);
  context.fillStyle = "#ffffff";
  context.font = "900 42px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(selectedCharacter.name, 0, 128);
  if (selectedBuffie) {
    context.fillStyle = "#ffd60a";
    context.font = "800 16px Inter, system-ui, sans-serif";
    context.fillText(`Buffie: ${selectedBuffie}`, 0, 162);
  }
  context.restore();

  context.save();
  context.globalAlpha = 0.28;
  for (let index = 0; index < 22; index += 1) {
    const x = (index * 137) % width;
    const y = (index * 83) % height;
    context.fillStyle = index % 2 === 0 ? "#49d17d" : "#5cc9f5";
    context.beginPath();
    context.arc(x, y, 18 + (index % 4) * 6, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();

  drawMenuButton(difficultyButton, selectedDifficulty.name, "#34495e", "#e8f2ff", 15);
  drawTrophyCounter();
  drawCoinCounter();
  drawMenuButton(shopButton, "Tienda", "#34495e", "#e8f2ff", 15);
  drawMenuButton(buffiesButton, "Buffies", "#f59e0b", "#101820", 15);
  drawMenuButton(characterButton, "Personajes", "#34495e", "#e8f2ff", 15);
  drawMissionsPanel();

  if (difficultyMenuOpen) {
    const optionWidth = 128;
    const optionHeight = 34;
    const startY = difficultyButton.y + difficultyButton.height + 8;

    difficultyOptionButtons.forEach((button, index) => {
      button.width = optionWidth;
      button.height = optionHeight;
      button.x = difficultyButton.x;
      button.y = startY + index * (optionHeight + 6);
      drawMenuButton(
        button,
        button.difficulty.name,
        button.difficulty === selectedDifficulty ? "#2fbc66" : "#233241",
        "#ffffff",
        14,
      );
    });
  }

  drawMenuButton(playButton, "JUGAR", "#2fbc66", "#ffffff", 24);
  drawMenuButton(soloModeButton, "Solo", selectedGameMode === "Solo" ? "#2fbc66" : "#233241", "#ffffff", 15);
  drawMenuButton(duoModeButton, "Equipo", selectedGameMode === "Duo" ? "#2fbc66" : "#233241", "#ffffff", 15);
  drawMenuButton(heistModeButton, "Atraco", selectedGameMode === "Atraco" ? "#2fbc66" : "#233241", "#ffffff", 15);
  drawMenuButton(knockoutModeButton, "Noqueo", selectedGameMode === "Noqueo" ? "#2fbc66" : "#233241", "#ffffff", 14);
  drawMenuButton(browballModeButton, "Browball", selectedGameMode === "Browball" ? "#2fbc66" : "#233241", "#ffffff", 12);

  context.font = "600 14px Inter, system-ui, sans-serif";
  context.fillStyle = "#cfe6d2";
  const modeDescription =
    selectedGameMode === "Atraco"
      ? "Atraco 3v3: rompe la caja rival antes de que destruyan la tuya"
      : selectedGameMode === "Noqueo"
        ? "Noqueo 3v3: elimina al equipo rival, mejor de 3"
      : selectedGameMode === "Browball"
        ? "Browball 3v3: mete 2 goles para ganar"
      : selectedGameMode === "Duo"
        ? "Supervivencia en duos: 5 equipos"
        : "Supervivencia solo";
  context.fillText(modeDescription, centerX, playButton.y + playButton.height + 20);
  context.fillStyle = selectedGameMode === activeHourlyGameMode ? "#ffd60a" : "#cfe6d2";
  context.font = "800 12px Inter, system-ui, sans-serif";
  context.fillText(`Modo de la hora: ${activeHourlyGameMode} · cambia en ${getRotationTimeLeftText()}`, centerX, playButton.y + playButton.height + 40);
}

function drawMissionsPanel(): void {
  const panelWidth = Math.min(360, width - 36);
  const panelHeight = 150;
  const x = 18;
  const y = height - panelHeight - 18;

  context.fillStyle = "rgba(13, 18, 24, 0.78)";
  roundedRect(x, y, panelWidth, panelHeight, 8);
  context.fill();

  context.fillStyle = "#f5f7ee";
  context.font = "800 16px Inter, system-ui, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText("Misiones", x + 16, y + 22);
  context.textAlign = "right";
  context.fillStyle = "#ffd60a";
  context.font = "800 12px Inter, system-ui, sans-serif";
  context.fillText(`cambian en ${getRotationTimeLeftText()}`, x + panelWidth - 16, y + 22);
  context.textAlign = "left";

  missions.forEach((mission, index) => {
    const rowY = y + 48 + index * 24;
    const progress = `${mission.progress}/${mission.target}`;
    context.fillStyle = mission.claimed ? "#80ed99" : "#c7d5cb";
    context.font = "700 12px Inter, system-ui, sans-serif";
    context.fillText(mission.title, x + 16, rowY);
    context.textAlign = "right";
    context.fillText(mission.claimed ? `+${mission.rewardCoins}` : progress, x + panelWidth - 16, rowY);
    context.textAlign = "left";
  });
}

function drawShopScreen(): void {
  context.fillStyle = "#111a24";
  context.fillRect(0, 0, width, height);

  backButton.x = 18;
  backButton.y = 18;
  backButton.width = 110;
  backButton.height = 38;
  drawMenuButton(backButton, "Volver", "#34495e", "#e8f2ff", 15);

  coinCounter.x = width - 136;
  coinCounter.y = 18;
  coinCounter.width = 118;
  coinCounter.height = 38;
  drawCoinCounter();

  context.fillStyle = "#f5f7ee";
  context.font = "900 34px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("Tienda", width / 2, 44);

  context.fillStyle = "#c7d5cb";
  context.font = "700 13px Inter, system-ui, sans-serif";
  context.fillText(`Skins para ${selectedCharacter.name}`, width / 2, 74);

  const compactShop = height < 720;
  const previewY = Math.min(compactShop ? 170 : 230, height * 0.32);
  drawCharacterPortrait(selectedCharacter, width / 2, previewY, compactShop ? 1.55 : 2.1, false);

  const buttonWidth = Math.min(260, width - 48);
  const buttonHeight = compactShop ? 42 : 54;
  const startX = width / 2 - buttonWidth / 2;
  const startY = previewY + (compactShop ? 90 : 128);

  shopSkinButtons.forEach((button, index) => {
    const owned = isSkinUnlocked(selectedCharacter.name, button.skin.name);
    const equipped = getSelectedSkin(selectedCharacter.name) === button.skin.name;
    button.width = buttonWidth;
    button.height = buttonHeight;
    button.x = startX;
    button.y = startY + index * (buttonHeight + (compactShop ? 6 : 10));

    const fill = equipped ? getSkinColor(selectedCharacter.color, button.skin.name) : owned ? "#233241" : "#4b5563";
    const label = equipped ? `${button.skin.name} equipada` : owned ? `${button.skin.name} · Usar` : `${button.skin.name} · ${button.skin.price}`;
    drawMenuButton(button, label, fill, equipped && button.skin.name !== "Oscura" ? "#101820" : "#ffffff", 15);
  });

  const pet = getPetForCharacter(selectedCharacter.name);
  const petOwned = isPetUnlocked(pet.characterName);
  const petEquipped = selectedPetCharacterName === pet.characterName;
  const petY = startY + skins.length * (buttonHeight + (compactShop ? 6 : 10)) + (compactShop ? 10 : 18);
  context.fillStyle = "#c7d5cb";
  context.font = "700 13px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.fillText(`Mascota de ${selectedCharacter.name}`, width / 2, petY);

  context.save();
  context.translate(width / 2 - 94, petY + (compactShop ? 48 : 58));
  drawPet(pet, compactShop ? 1 : 1.25);
  context.restore();

  shopPetButton.width = buttonWidth;
  shopPetButton.height = buttonHeight;
  shopPetButton.x = startX;
  shopPetButton.y = petY + 28;

  const petLabel = petEquipped ? `${pet.name} equipada` : petOwned ? `${pet.name} · Usar` : `${pet.name} · ${pet.price}`;
  drawMenuButton(shopPetButton, petLabel, petEquipped ? pet.color : petOwned ? "#233241" : "#4b5563", petEquipped ? "#101820" : "#ffffff", 15);
}

function drawBuffiesScreen(): void {
  context.fillStyle = "#111a24";
  context.fillRect(0, 0, width, height);

  updateRoulette();

  backButton.x = 18;
  backButton.y = 18;
  backButton.width = 110;
  backButton.height = 38;
  drawMenuButton(backButton, "Volver", "#34495e", "#e8f2ff", 15);

  coinCounter.x = width - 136;
  coinCounter.y = 18;
  coinCounter.width = 118;
  coinCounter.height = 38;
  drawCoinCounter();

  context.fillStyle = "#f5f7ee";
  context.font = "900 34px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("Buffies", width / 2, 44);

  context.fillStyle = "#c7d5cb";
  context.font = "700 13px Inter, system-ui, sans-serif";
  context.fillText(`Ruleta horaria: cambia en ${getRotationTimeLeftText()}`, width / 2, 74);

  const wheelRadius = Math.min(180, (Math.min(width, height) - 170) / 2);
  const wheelX = width / 2;
  const wheelY = Math.min(height / 2 + 20, 310);
  const sliceAngle = (Math.PI * 2) / hourlyBuffiePrizes.length;

  context.save();
  context.translate(wheelX, wheelY);
  context.rotate(rouletteRotation);
  hourlyBuffiePrizes.forEach((prize, index) => {
    const startAngle = index * sliceAngle;
    context.fillStyle = prize.color;
    context.beginPath();
    context.moveTo(0, 0);
    context.arc(0, 0, wheelRadius, startAngle, startAngle + sliceAngle);
    context.closePath();
    context.fill();

    context.save();
    context.rotate(startAngle + sliceAngle / 2);
    context.fillStyle = "#101820";
    context.font = "900 9px Inter, system-ui, sans-serif";
    context.textAlign = "right";
    context.textBaseline = "middle";
    context.fillText(prize.name.slice(0, 10), wheelRadius - 12, 0);
    context.restore();
  });
  context.strokeStyle = "rgba(255, 255, 255, 0.82)";
  context.lineWidth = 5;
  context.beginPath();
  context.arc(0, 0, wheelRadius, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = "#111a24";
  context.beginPath();
  context.arc(0, 0, 34, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#ffffff";
  context.font = "900 13px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("BUFF", 0, -4);
  context.fillText("IES", 0, 11);
  context.restore();

  context.fillStyle = "#ffd60a";
  context.beginPath();
  context.moveTo(wheelX, wheelY - wheelRadius - 18);
  context.lineTo(wheelX - 16, wheelY - wheelRadius + 14);
  context.lineTo(wheelX + 16, wheelY - wheelRadius + 14);
  context.closePath();
  context.fill();

  context.fillStyle = "#f5f7ee";
  context.font = "800 14px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.fillText(rouletteMessage, width / 2, wheelY + wheelRadius + 30);
  context.fillStyle = "#c7d5cb";
  context.font = "800 13px Inter, system-ui, sans-serif";
  context.fillText(selectedBuffie ? `Buffie activo: ${selectedBuffie}` : "Buffie activo: ninguno", width / 2, wheelY + wheelRadius + 52);

  rouletteSpinButton.width = 150;
  rouletteSpinButton.height = 48;
  rouletteSpinButton.x = width / 2 - rouletteSpinButton.width / 2;
  rouletteSpinButton.y = Math.min(height - 66, wheelY + wheelRadius + 70);
  drawMenuButton(rouletteSpinButton, rouletteSpinning ? "Girando..." : "GIRAR", rouletteSpinning ? "#4b5563" : "#f59e0b", rouletteSpinning ? "#ffffff" : "#101820", 18);
}

function updateRoulette(): void {
  if (!rouletteSpinning) return;

  rouletteSpinProgress = Math.min(1, rouletteSpinProgress + 0.018);
  const easeOut = 1 - Math.pow(1 - rouletteSpinProgress, 3);
  const sliceAngle = (Math.PI * 2) / hourlyBuffiePrizes.length;
  const targetRotation = -Math.PI / 2 - (rouletteTargetIndex + 0.5) * sliceAngle;
  rouletteRotation = Math.PI * 10 * easeOut + targetRotation * easeOut;

  if (rouletteSpinProgress < 1) return;

  const prize = hourlyBuffiePrizes[rouletteTargetIndex];
  if (prize) {
    selectedBuffie = prize.name;
    rouletteMessage = `Te ha tocado ${prize.name}: ${prize.description}`;
  }
  rouletteSpinning = false;
}

function spinRoulette(): void {
  if (rouletteSpinning) return;
  rouletteTargetIndex = Math.floor(Math.random() * hourlyBuffiePrizes.length);
  rouletteSpinProgress = 0;
  rouletteSpinning = true;
  rouletteMessage = "La ruleta esta girando...";
}

function drawCharacterScreen(): void {
  context.fillStyle = "#111a24";
  context.fillRect(0, 0, width, height);

  backButton.x = 18;
  backButton.y = 18;
  backButton.width = 110;
  backButton.height = 38;
  drawMenuButton(backButton, "Volver", "#34495e", "#e8f2ff", 15);
  coinCounter.x = width - 136;
  coinCounter.y = 18;
  coinCounter.width = 118;
  coinCounter.height = 38;
  drawCoinCounter();

  context.fillStyle = "#f5f7ee";
  context.font = "900 34px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("Personajes", width / 2, 44);
  context.fillStyle = "#c7d5cb";
  context.font = "700 13px Inter, system-ui, sans-serif";
  context.fillText(`${getUnlockedCharacterCount()}/${characters.length} desbloqueados · 1 personaje cada 100 copas`, width / 2, 74);

  const portraitX = width / 2;
  const portraitY = Math.min(230, height * 0.32);
  drawCharacterPortrait(selectedCharacter, portraitX, portraitY, 2.2, false);

  context.fillStyle = getCharacterColor(selectedCharacter);
  context.font = "900 32px Inter, system-ui, sans-serif";
  context.fillText(selectedCharacter.name, width / 2, portraitY + 110);

  context.fillStyle = "#c7d5cb";
  context.font = "700 15px Inter, system-ui, sans-serif";
  context.fillText(selectedCharacter.description, width / 2, portraitY + 138);

  context.fillStyle = getRarityColor(getCharacterRarity(selectedCharacter.name));
  context.font = "800 14px Inter, system-ui, sans-serif";
  context.fillText(`${getCharacterRarity(selectedCharacter.name)} · Nivel ${getCharacterLevel(selectedCharacter.name)}/${maxCharacterLevel}`, width / 2, portraitY + 160);
  context.fillStyle = "#f7d36b";
  context.font = "900 15px Inter, system-ui, sans-serif";
  context.fillText(getCharacterTrophyStatus(selectedCharacter.name), width / 2, portraitY + 182);

  upgradeButton.width = Math.min(220, width - 48);
  upgradeButton.height = 42;
  upgradeButton.x = width / 2 - upgradeButton.width / 2;
  upgradeButton.y = portraitY + 200;
  const canUpgrade = canUpgradeCharacter(selectedCharacter);
  const upgradeLabel =
    getCharacterLevel(selectedCharacter.name) >= maxCharacterLevel
      ? "Nivel maximo"
      : isCharacterUnlocked(selectedCharacter)
        ? "Subir nivel · 300"
        : "Bloqueado";
  drawMenuButton(upgradeButton, upgradeLabel, canUpgrade ? "#2fbc66" : "#4b5563", "#ffffff", 15);
  drawSkinOptions(portraitY + 250);

  const compactGrid = width < 620;
  const columns = 3;
  const gap = compactGrid ? 6 : 8;
  const optionWidth = Math.floor((width - 36 - (columns - 1) * gap) / columns);
  const optionHeight = compactGrid ? 44 : 54;
  const gridWidth = columns * optionWidth + (columns - 1) * gap;
  const startX = Math.max(18, (width - gridWidth) / 2);
  const startY = compactGrid ? Math.min(366, portraitY + 290) : Math.min(height - 300, portraitY + 298);
  const visibleHeight = Math.max(100, height - startY - 18);
  const totalRows = Math.ceil(characterOptionButtons.length / columns);
  const totalGridHeight = totalRows * optionHeight + Math.max(0, totalRows - 1) * gap;
  const maxScrollY = Math.max(0, totalGridHeight - visibleHeight);
  characterScrollY = clamp(characterScrollY, 0, maxScrollY);

  context.save();
  context.beginPath();
  context.rect(startX - 4, startY - 4, gridWidth + 8, visibleHeight + 8);
  context.clip();

  characterOptionButtons.forEach((button, index) => {
    const unlocked = isCharacterUnlocked(button.character);
    const column = index % columns;
    const row = Math.floor(index / columns);
    button.width = optionWidth;
    button.height = optionHeight;
    button.x = startX + column * (optionWidth + gap);
    button.y = startY + row * (optionHeight + gap) - characterScrollY;

    if (button.y + button.height < startY - 8 || button.y > startY + visibleHeight + 8) return;

    context.fillStyle = unlocked
      ? button.character === selectedCharacter
        ? getCharacterColor(button.character)
        : "#233241"
      : "#4b5563";
    roundedRect(button.x, button.y, button.width, button.height, 8);
    context.fill();

    context.strokeStyle = button.character === selectedCharacter ? "#ffffff" : "rgba(255, 255, 255, 0.3)";
    context.lineWidth = 2;
    roundedRect(button.x + 1, button.y + 1, button.width - 2, button.height - 2, 7);
    context.stroke();

    drawCharacterPortrait(button.character, button.x + (compactGrid ? 18 : 24), button.y + optionHeight / 2, compactGrid ? 0.32 : 0.48, !unlocked);

    context.fillStyle = unlocked && button.character === selectedCharacter ? "#101820" : "#ffffff";
    context.font = `800 ${compactGrid ? 10 : 12}px Inter, system-ui, sans-serif`;
    context.textAlign = "left";
    context.textBaseline = "middle";
    context.fillText(button.character.name, button.x + (compactGrid ? 36 : 52), button.y + (compactGrid ? 18 : 28));

    context.fillStyle = unlocked ? getRarityColor(getCharacterRarity(button.character.name)) : "#cbd0d8";
    context.font = `600 ${compactGrid ? 9 : 10}px Inter, system-ui, sans-serif`;
    context.fillText(
      unlocked ? getCompactCharacterProgress(button.character.name) : `${getRequiredTrophies(button.character)} copas`,
      button.x + (compactGrid ? 36 : 52),
      button.y + (compactGrid ? 35 : 48),
    );

    if (!unlocked) drawLockIcon(button.x + button.width - 24, button.y + 20);
  });
  context.restore();

  if (maxScrollY > 0) {
    const trackHeight = visibleHeight;
    const thumbHeight = Math.max(32, (visibleHeight / totalGridHeight) * trackHeight);
    const thumbY = startY + (characterScrollY / maxScrollY) * (trackHeight - thumbHeight);
    context.fillStyle = "rgba(255, 255, 255, 0.16)";
    roundedRect(startX + gridWidth + 6, startY, 5, trackHeight, 2.5);
    context.fill();
    context.fillStyle = "rgba(255, 255, 255, 0.5)";
    roundedRect(startX + gridWidth + 6, thumbY, 5, thumbHeight, 2.5);
    context.fill();
  }
}

function getCharacterRank(name: CharacterName): number {
  const rank = characterRanking.indexOf(name);
  return rank === -1 ? characterRanking.length : rank;
}

function getCharacterRarity(name: CharacterName): CharacterRarity {
  const rank = getCharacterRank(name);
  if (rank < 10) return "Especial";
  if (rank < 20) return "Superespecial";
  if (rank < 30) return "Epico";
  if (rank < 40) return "Mitico";
  return "Legendario";
}

function getRarityColor(rarity: CharacterRarity): string {
  if (rarity === "Especial") return "#8ecae6";
  if (rarity === "Superespecial") return "#80ed99";
  if (rarity === "Epico") return "#c77dff";
  if (rarity === "Mitico") return "#ffafcc";
  return "#ffdd00";
}

function drawSkinOptions(y: number): void {
  const buttonWidth = 82;
  const buttonHeight = 30;
  const gap = 8;
  const startX = width / 2 - (skins.length * buttonWidth + (skins.length - 1) * gap) / 2;

  skinOptionButtons.forEach((button, index) => {
    button.width = buttonWidth;
    button.height = buttonHeight;
    button.x = startX + index * (buttonWidth + gap);
    button.y = y;

    const owned = isSkinUnlocked(selectedCharacter.name, button.skin.name);
    const selected = getSelectedSkin(selectedCharacter.name) === button.skin.name;
    const fill = selected ? getSkinColor(selectedCharacter.color, button.skin.name) : owned ? "#233241" : "#4b5563";
    const label = owned ? button.skin.name : `${button.skin.price}`;
    drawMenuButton(button, label, fill, selected && button.skin.name !== "Oscura" ? "#101820" : "#ffffff", 11);
  });
}

function selectSkin(skin: Skin): void {
  if (!isCharacterUnlocked(selectedCharacter)) return;
  if (!isSkinUnlocked(selectedCharacter.name, skin.name)) return;
  selectedSkins.set(selectedCharacter.name, skin.name);
}

function buyOrEquipSkin(skin: Skin): void {
  if (!isCharacterUnlocked(selectedCharacter)) return;

  if (isSkinUnlocked(selectedCharacter.name, skin.name)) {
    selectedSkins.set(selectedCharacter.name, skin.name);
    return;
  }

  if (coins < skin.price) return;

  coins -= skin.price;
  unlockedSkinKeys.add(getSkinKey(selectedCharacter.name, skin.name));
  selectedSkins.set(selectedCharacter.name, skin.name);
}

function getPetForCharacter(characterName: CharacterName): Pet {
  return pets.find((pet) => pet.characterName === characterName) ?? pets[0]!;
}

function isPetUnlocked(characterName: CharacterName): boolean {
  return unlockedPetCharacterNames.has(characterName);
}

function buyOrEquipPet(pet: Pet): void {
  if (isPetUnlocked(pet.characterName)) {
    selectedPetCharacterName = pet.characterName;
    return;
  }

  if (coins < pet.price) return;

  coins -= pet.price;
  unlockedPetCharacterNames.add(pet.characterName);
  selectedPetCharacterName = pet.characterName;
}

function drawPet(pet: Pet, scale: number): void {
  context.save();
  context.scale(scale, scale);

  context.fillStyle = "rgba(0, 0, 0, 0.2)";
  context.beginPath();
  context.ellipse(0, 16, 18, 7, 0, 0, Math.PI * 2);
  context.fill();

  if (pet.characterName === "Kobra") {
    drawSnakePet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Cactus") {
    drawCactusPet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Mantis") {
    drawBugPet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Lobo") {
    drawWolfPet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Escorpion") {
    drawScorpionPet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Tortuga") {
    drawShellPet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Tiburon") {
    drawSharkPet(pet.color);
    context.restore();
    return;
  }

  if (pet.characterName === "Cuervo" || pet.characterName === "Fenix") {
    drawBirdPet(pet.color, pet.characterName === "Fenix");
    context.restore();
    return;
  }

  const variant = getCharacterRank(pet.characterName) % 6;
  if (variant === 0) drawOrbPet(pet.color);
  else if (variant === 1) drawDronePet(pet.color);
  else if (variant === 2) drawCrystalPet(pet.color);
  else if (variant === 3) drawFlamePet(pet.color);
  else if (variant === 4) drawShieldPet(pet.color);
  else drawStarPet(pet.color);

  context.restore();
}

function drawOrbPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.arc(0, 0, 15, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#f5f7ee";
  context.lineWidth = 2;
  context.beginPath();
  context.arc(0, 0, 22, 0.15, Math.PI * 1.35);
  context.stroke();
  drawPetEye(7, -4);
}

function drawDronePet(color: string): void {
  context.fillStyle = color;
  roundedRect(-16, -12, 32, 24, 8);
  context.fill();
  context.strokeStyle = shadeColor(color, -0.35);
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(-16, -4);
  context.lineTo(-30, -12);
  context.moveTo(16, -4);
  context.lineTo(30, -12);
  context.stroke();
  drawPetEye(-5, -2);
  drawPetEye(7, -2);
}

function drawCrystalPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, -24);
  context.lineTo(18, -4);
  context.lineTo(8, 22);
  context.lineTo(-15, 15);
  context.lineTo(-20, -7);
  context.closePath();
  context.fill();
  context.strokeStyle = "#f5f7ee";
  context.lineWidth = 2;
  context.stroke();
  drawPetEye(6, -6);
}

function drawFlamePet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(-4, 20);
  context.quadraticCurveTo(-24, -3, -5, -28);
  context.quadraticCurveTo(6, -10, 18, -26);
  context.quadraticCurveTo(28, 2, 8, 20);
  context.closePath();
  context.fill();
  context.fillStyle = "#ffd166";
  context.beginPath();
  context.moveTo(0, 12);
  context.quadraticCurveTo(-8, -4, 4, -16);
  context.quadraticCurveTo(15, 2, 0, 12);
  context.fill();
  drawPetEye(7, -1);
}

function drawShieldPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(0, -24);
  context.lineTo(20, -14);
  context.lineTo(15, 10);
  context.quadraticCurveTo(0, 25, -15, 10);
  context.lineTo(-20, -14);
  context.closePath();
  context.fill();
  context.strokeStyle = "#f5f7ee";
  context.lineWidth = 2;
  context.stroke();
  drawPetEye(-5, -6);
  drawPetEye(6, -6);
}

function drawStarPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  for (let index = 0; index < 10; index += 1) {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / 10;
    const radius = index % 2 === 0 ? 24 : 11;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
  context.fill();
  drawPetEye(5, -4);
}

function drawSnakePet(color: string): void {
  context.strokeStyle = color;
  context.lineWidth = 12;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-20, 10);
  context.quadraticCurveTo(0, -14, -10, -26);
  context.quadraticCurveTo(8, -18, 20, -6);
  context.stroke();
  drawPetEye(18, -9);
}

function drawCactusPet(color: string): void {
  context.fillStyle = color;
  roundedRect(-10, -24, 20, 42, 10);
  context.fill();
  roundedRect(-27, -9, 13, 24, 7);
  context.fill();
  roundedRect(14, -16, 13, 28, 7);
  context.fill();
  drawPetEye(5, -10);
}

function drawBugPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 2, 15, 22, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = shadeColor(color, -0.4);
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(-10, -8);
  context.lineTo(-26, -22);
  context.moveTo(10, -8);
  context.lineTo(26, -22);
  context.stroke();
  drawPetEye(6, -12);
}

function drawWolfPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(-3, 4, 21, 12, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(10, -8);
  context.lineTo(18, -23);
  context.lineTo(24, -8);
  context.lineTo(32, -19);
  context.lineTo(31, 1);
  context.closePath();
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(-20, 0);
  context.lineTo(-33, -8);
  context.stroke();
  drawPetEye(23, -6);
}

function drawScorpionPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 0, 17, 22, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(-12, -8);
  context.lineTo(-30, -18);
  context.moveTo(12, -8);
  context.lineTo(30, -18);
  context.moveTo(0, 18);
  context.quadraticCurveTo(18, 35, 0, 40);
  context.stroke();
  drawPetEye(5, -12);
}

function drawShellPet(color: string): void {
  context.fillStyle = "#31572c";
  context.beginPath();
  context.arc(0, 0, 23, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = color;
  context.beginPath();
  context.arc(0, 0, 15, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#d8f3dc";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-15, 0);
  context.lineTo(15, 0);
  context.moveTo(0, -15);
  context.lineTo(0, 15);
  context.stroke();
}

function drawSharkPet(color: string): void {
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(28, 0);
  context.quadraticCurveTo(0, -21, -28, -7);
  context.lineTo(-40, -20);
  context.lineTo(-35, 0);
  context.lineTo(-40, 20);
  context.lineTo(-28, 7);
  context.quadraticCurveTo(0, 21, 28, 0);
  context.fill();
  context.fillStyle = "#dff6ff";
  context.beginPath();
  context.moveTo(6, 8);
  context.quadraticCurveTo(17, 9, 25, 0);
  context.quadraticCurveTo(13, 5, 6, 8);
  context.fill();
  drawPetEye(16, -5);
}

function drawBirdPet(color: string, fiery: boolean): void {
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 0, 13, 20, 0, 0, Math.PI * 2);
  context.moveTo(-10, -2);
  context.quadraticCurveTo(-34, -5, -39, 16);
  context.quadraticCurveTo(-20, 10, -8, 6);
  context.moveTo(10, -2);
  context.quadraticCurveTo(34, -5, 39, 16);
  context.quadraticCurveTo(20, 10, 8, 6);
  context.fill();
  context.fillStyle = fiery ? "#ffd166" : "#e9ecef";
  context.beginPath();
  context.moveTo(0, -11);
  context.lineTo(22, -7);
  context.lineTo(0, -3);
  context.fill();
  drawPetEye(6, -12);
}

function drawPetEye(x: number, y: number): void {
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(x, y, 3, 0, Math.PI * 2);
  context.fill();
}

function drawCharacterPortrait(character: Character, x: number, y: number, scale: number, locked: boolean): void {
  context.save();
  context.translate(x, y);
  context.scale(scale, scale);
  context.globalAlpha = locked ? 0.38 : 1;

  context.fillStyle = "rgba(0, 0, 0, 0.24)";
  context.beginPath();
  context.ellipse(0, 24, 34, 12, 0, 0, Math.PI * 2);
  context.fill();

  if (!locked && getSelectedSkin(character.name) === "Neon") drawNeonAura(1, character.color);
  drawCharacterBody(character.name, locked ? "#8b95a1" : getCharacterColor(character), false, 0, 0);

  if (character.bulletCount > 1) {
    drawCharacterAccessory(character.name);
  }

  if (character.bulletCount === 1) drawCharacterAccessory(character.name);

  context.restore();
}

function getCharacterByName(name: CharacterName): Character {
  return characters.find((character) => character.name === name) ?? characters[0]!;
}

function drawCharacterBody(name: CharacterName, color: string, inGame: boolean, walkPhase: number, rollPhase: number): void {
  if (name === "Kobra") {
    drawCobraBody(color, walkPhase);
    return;
  }

  if (name === "Cactus") {
    drawCactusBody(color, walkPhase);
    return;
  }

  if (name === "Mantis") {
    drawMantisBody(color, walkPhase);
    return;
  }

  if (name === "Lobo") {
    drawWolfBody(color, walkPhase);
    return;
  }

  if (name === "Escorpion") {
    drawScorpionBody(color, walkPhase);
    return;
  }

  if (name === "Tortuga") {
    drawTurtleBody(color, walkPhase, rollPhase);
    return;
  }

  if (name === "Tiburon") {
    drawSharkBody(color, walkPhase);
    return;
  }

  if (name === "Cuervo" || name === "Fenix") {
    drawBirdBody(color, walkPhase, name === "Fenix");
    return;
  }

  drawHumanBody(color, inGame, walkPhase);
}

function drawHumanBody(color: string, inGame: boolean, walkPhase: number): void {
  const armSwing = walkPhase * 9;
  const legSwing = walkPhase * 10;
  const shadowColor = shadeColor(color, -0.32);
  const highlightColor = shadeColor(color, 0.22);
  const skinColor = "#f1c39a";
  const hairColor = shadeColor(color, -0.58);

  context.save();

  context.strokeStyle = shadowColor;
  context.lineWidth = 8;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-8, 26);
  context.lineTo(-17, 43 - legSwing);
  context.moveTo(8, 26);
  context.lineTo(17, 43 + legSwing);
  context.stroke();

  context.fillStyle = "#1f2937";
  context.beginPath();
  context.ellipse(-17, 44 - legSwing, 8, 4, 0, 0, Math.PI * 2);
  context.ellipse(17, 44 + legSwing, 8, 4, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = color;
  roundedRect(-15, -4, 30, 34, 9);
  context.fill();

  context.fillStyle = highlightColor;
  roundedRect(-10, -1, 12, 27, 6);
  context.fill();

  context.fillStyle = "rgba(255, 255, 255, 0.22)";
  roundedRect(-9, 2, 5, 20, 3);
  context.fill();

  context.strokeStyle = shadowColor;
  context.lineWidth = 7;
  context.beginPath();
  context.moveTo(-13, 5);
  context.lineTo(-28, 17 + armSwing);
  context.moveTo(13, 5);
  context.lineTo(28, 17 - armSwing);
  context.stroke();

  context.fillStyle = shadeColor(color, -0.45);
  context.beginPath();
  context.arc(-29, 18 + armSwing, 5, 0, Math.PI * 2);
  context.arc(29, 18 - armSwing, 5, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = skinColor;
  context.beginPath();
  context.arc(0, -23, 18, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = hairColor;
  context.beginPath();
  context.arc(0, -30, 17, Math.PI, Math.PI * 2);
  context.lineTo(17, -24);
  context.quadraticCurveTo(2, -31, -17, -24);
  context.closePath();
  context.fill();

  context.fillStyle = "rgba(255, 255, 255, 0.32)";
  context.beginPath();
  context.arc(-7, -28, 4, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(-6, -23, inGame ? 3 : 4, 0, Math.PI * 2);
  context.arc(7, -23, inGame ? 3 : 4, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#111827";
  context.beginPath();
  context.arc(-5, -23, inGame ? 1.5 : 2, 0, Math.PI * 2);
  context.arc(8, -23, inGame ? 1.5 : 2, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "rgba(17, 24, 39, 0.55)";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-5, -13);
  context.quadraticCurveTo(0, -10, 6, -13);
  context.stroke();

  context.restore();
}

function drawCobraBody(color: string, walkPhase: number): void {
  const sway = walkPhase * 8;
  context.strokeStyle = color;
  context.lineWidth = 18;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-24, 30);
  context.quadraticCurveTo(-5 + sway, 12, -18 - sway, -4);
  context.quadraticCurveTo(-32 + sway, -24, -2, -30);
  context.stroke();

  context.fillStyle = color;
  context.beginPath();
  context.ellipse(8, -24, 24, 18, 0, 0, Math.PI * 2);
  context.fill();
  drawKobraScales();

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(14, -29, 4, 0, Math.PI * 2);
  context.arc(15, -18, 4, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "#ef4444";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(31, -23);
  context.lineTo(43, -23);
  context.moveTo(43, -23);
  context.lineTo(49, -28);
  context.moveTo(43, -23);
  context.lineTo(49, -18);
  context.stroke();
}

function drawCactusBody(color: string, walkPhase: number): void {
  const bob = Math.abs(walkPhase) * -4;
  const armSwing = walkPhase * 5;
  context.save();
  context.translate(0, bob);
  context.fillStyle = color;
  roundedRect(-13, -34, 26, 66, 13);
  context.fill();
  roundedRect(-36, -12 + armSwing, 20, 36, 10);
  context.fill();
  roundedRect(16, -20 - armSwing, 20, 42, 10);
  context.fill();

  context.fillStyle = "#f8fff4";
  for (const spike of [
    { x: -25, y: -2 },
    { x: -8, y: -22 },
    { x: 9, y: -10 },
    { x: 26, y: 2 },
    { x: -4, y: 18 },
    { x: 12, y: 30 },
  ]) {
    context.beginPath();
    context.moveTo(spike.x, spike.y);
    context.lineTo(spike.x + 8, spike.y - 4);
    context.lineTo(spike.x + 4, spike.y + 6);
    context.closePath();
    context.fill();
  }

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(7, -22, 4, 0, Math.PI * 2);
  context.arc(7, -10, 4, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawMantisBody(color: string, walkPhase: number): void {
  const legSwing = walkPhase * 8;
  const feelerSwing = walkPhase * 4;

  context.save();
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 2, 15, 35, 0, 0, Math.PI * 2);
  context.fill();

  context.beginPath();
  context.ellipse(0, -31, 21, 14, 0, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = color;
  context.lineWidth = 7;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(-11, 3);
  context.lineTo(-36, 17 + legSwing);
  context.moveTo(11, 3);
  context.lineTo(36, 17 - legSwing);
  context.moveTo(-8, 19);
  context.lineTo(-26, 42 - legSwing);
  context.moveTo(8, 19);
  context.lineTo(26, 42 + legSwing);
  context.stroke();

  context.strokeStyle = "#1b4332";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(-8, -42);
  context.quadraticCurveTo(-26 - feelerSwing, -58, -38, -48);
  context.moveTo(8, -42);
  context.quadraticCurveTo(26 + feelerSwing, -58, 38, -48);
  context.stroke();

  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(8, -36, 4, 0, Math.PI * 2);
  context.arc(8, -25, 4, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawWolfBody(color: string, walkPhase: number): void {
  const step = walkPhase * 7;
  context.save();
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(-4, 6, 32, 18, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(24, -10, 18, 15, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(16, -23);
  context.lineTo(20, -42);
  context.lineTo(28, -24);
  context.lineTo(38, -38);
  context.lineTo(38, -18);
  context.closePath();
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 7;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-21, 16);
  context.lineTo(-25, 38 + step);
  context.moveTo(-1, 18);
  context.lineTo(-5, 39 - step);
  context.moveTo(14, 16);
  context.lineTo(18, 37 + step);
  context.moveTo(30, 3);
  context.lineTo(45, 2);
  context.moveTo(-35, 2);
  context.lineTo(-52, -12);
  context.stroke();
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(31, -14, 4, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawScorpionBody(color: string, walkPhase: number): void {
  const pinch = walkPhase * 5;
  context.save();
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 4, 24, 30, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(0, -29, 18, 13, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 6;
  context.lineCap = "round";
  context.beginPath();
  for (const side of [-1, 1]) {
    context.moveTo(side * 15, -14);
    context.lineTo(side * (38 + pinch), -30);
    context.moveTo(side * 37, -30);
    context.lineTo(side * 51, -38);
    context.moveTo(side * 37, -30);
    context.lineTo(side * 51, -22);
    for (let y = -6; y <= 22; y += 14) {
      context.moveTo(side * 14, y);
      context.lineTo(side * 42, y + side * 3);
    }
  }
  context.moveTo(0, 31);
  context.quadraticCurveTo(20, 54, 0, 62);
  context.lineTo(-8, 48);
  context.stroke();
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(6, -32, 3, 0, Math.PI * 2);
  context.arc(-6, -32, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawTurtleBody(color: string, walkPhase: number, rollPhase: number): void {
  const step = walkPhase * 5;
  context.save();

  if (walkPhase !== 0) {
    context.rotate(rollPhase);
    context.fillStyle = "#31572c";
    context.beginPath();
    context.arc(0, 0, 34, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = color;
    context.beginPath();
    context.arc(0, 0, 25, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "#d8f3dc";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, 0, 18, 0, Math.PI * 2);
    context.moveTo(-25, 0);
    context.lineTo(25, 0);
    context.moveTo(0, -25);
    context.lineTo(0, 25);
    context.moveTo(-18, -18);
    context.lineTo(18, 18);
    context.moveTo(18, -18);
    context.lineTo(-18, 18);
    context.stroke();

    context.restore();
    return;
  }

  context.fillStyle = "#31572c";
  context.beginPath();
  context.ellipse(0, 6, 36, 30, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 6, 27, 22, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#d8f3dc";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(-20, 6);
  context.lineTo(20, 6);
  context.moveTo(0, -15);
  context.lineTo(0, 27);
  context.stroke();
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, -32, 14, 12, 0, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 8;
  context.lineCap = "round";
  context.beginPath();
  context.moveTo(-26, -8);
  context.lineTo(-42, -18 + step);
  context.moveTo(26, -8);
  context.lineTo(42, -18 - step);
  context.moveTo(-24, 22);
  context.lineTo(-40, 34 - step);
  context.moveTo(24, 22);
  context.lineTo(40, 34 + step);
  context.stroke();
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(5, -35, 3, 0, Math.PI * 2);
  context.arc(-5, -35, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawSharkBody(color: string, walkPhase: number): void {
  const sway = walkPhase * 6;
  context.save();
  context.fillStyle = color;
  context.beginPath();
  context.moveTo(44, -2);
  context.quadraticCurveTo(10, -34, -34, -14);
  context.lineTo(-58, -31 + sway);
  context.lineTo(-48, 0);
  context.lineTo(-58, 31 - sway);
  context.lineTo(-34, 14);
  context.quadraticCurveTo(10, 34, 44, 2);
  context.closePath();
  context.fill();
  context.fillStyle = "#dff6ff";
  context.beginPath();
  context.moveTo(7, 11);
  context.quadraticCurveTo(22, 17, 38, 2);
  context.quadraticCurveTo(18, 9, 7, 11);
  context.fill();
  context.fillStyle = "#2b6777";
  context.beginPath();
  context.moveTo(-8, -25);
  context.lineTo(10, -52);
  context.lineTo(16, -18);
  context.closePath();
  context.fill();
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(27, -8, 4, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawBirdBody(color: string, walkPhase: number, fiery: boolean): void {
  const flap = 10 + Math.abs(walkPhase) * 18;
  context.save();
  context.fillStyle = color;
  context.beginPath();
  context.ellipse(0, 3, 17, 30, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.ellipse(0, -29, 15, 13, 0, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(-14, -2);
  context.quadraticCurveTo(-48, 4, -58, 28 - flap);
  context.quadraticCurveTo(-30, 24, -9, 13);
  context.closePath();
  context.moveTo(14, -2);
  context.quadraticCurveTo(48, 4, 58, 28 - flap);
  context.quadraticCurveTo(30, 24, 9, 13);
  context.closePath();
  context.fill();
  context.fillStyle = fiery ? "#ffd166" : "#e9ecef";
  context.beginPath();
  context.moveTo(0, -28);
  context.lineTo(26, -23);
  context.lineTo(0, -18);
  context.closePath();
  context.fill();
  context.fillStyle = fiery ? "#ffba08" : "#111827";
  context.beginPath();
  context.moveTo(-9, 31);
  context.lineTo(0, 54);
  context.lineTo(9, 31);
  context.fill();
  context.fillStyle = "#ffffff";
  context.beginPath();
  context.arc(6, -33, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawCharacterAccessory(name: CharacterName): void {
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";

  if (name === "Muro" || name === "Titan") {
    context.fillStyle = name === "Titan" ? "#d9e2ec" : "#1d4ed8";
    context.beginPath();
    context.moveTo(-20, -22);
    context.lineTo(-2, -28);
    context.lineTo(14, -19);
    context.lineTo(9, 0);
    context.quadraticCurveTo(-2, 14, -15, 2);
    context.closePath();
    context.fill();
  }

  if (name === "Poseidon") {
    context.strokeStyle = "#eaff8f";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(22, 0);
    context.lineTo(52, 0);
    context.moveTo(44, 0);
    context.lineTo(54, -12);
    context.moveTo(44, 0);
    context.lineTo(54, 12);
    context.stroke();
  }

  if (name === "Vortex") {
    context.strokeStyle = "#d0bfff";
    context.lineWidth = 4;
    context.beginPath();
    context.arc(34, 0, 9, 0.4, Math.PI * 1.8);
    context.arc(34, 0, 18, Math.PI * 1.1, Math.PI * 2.35);
    context.stroke();
  }

  if (name === "Blitz" || name === "Mira" || name === "Bala") {
    context.fillStyle = name === "Mira" || name === "Bala" ? "#111827" : "#2b2438";
    roundedRect(18, -7, name === "Mira" || name === "Bala" ? 44 : 30, 14, 5);
    context.fill();
    context.fillStyle = "#ffffff";
    context.fillRect(name === "Mira" || name === "Bala" ? 51 : 41, -2, 10, 4);
    if (name === "Bala") {
      context.fillStyle = "#e9c46a";
      context.beginPath();
      context.moveTo(62, 0);
      context.lineTo(74, -6);
      context.lineTo(74, 6);
      context.closePath();
      context.fill();
    }
  }

  if (name === "Voltio" || name === "Aguijon" || name === "Luma") {
    context.fillStyle = name === "Aguijon" ? "#111827" : "#fff3bf";
    context.beginPath();
    context.moveTo(-8, -35);
    context.lineTo(8, -35);
    context.lineTo(0, -18);
    context.lineTo(12, -18);
    context.lineTo(-8, 8);
    context.lineTo(-2, -12);
    context.lineTo(-14, -12);
    context.closePath();
    context.fill();
  }

  if (name === "Luma") {
    context.fillStyle = "#ffffff";
    context.beginPath();
    for (let index = 0; index < 8; index += 1) {
      const angle = (Math.PI * 2 * index) / 8;
      const radius = index % 2 === 0 ? 22 : 9;
      const x = -24 + Math.cos(angle) * radius;
      const y = -24 + Math.sin(angle) * radius;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.fill();
  }

  if (name === "Inferno") {
    context.fillStyle = "#ffdd57";
    context.beginPath();
    context.moveTo(-6, -30);
    context.quadraticCurveTo(13, -18, 4, -5);
    context.quadraticCurveTo(-10, -14, -6, -30);
    context.fill();
    context.fillStyle = "#ff6b35";
    context.beginPath();
    context.moveTo(6, -28);
    context.quadraticCurveTo(22, -14, 10, 0);
    context.quadraticCurveTo(2, -12, 6, -28);
    context.fill();
  }

  if (name === "Glacial") {
    context.strokeStyle = "#caf0f8";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-16, -28);
    context.lineTo(0, -14);
    context.lineTo(16, -28);
    context.moveTo(0, -14);
    context.lineTo(0, 10);
    context.moveTo(-14, 0);
    context.lineTo(14, 0);
    context.stroke();
  }

  if (name === "Nox") {
    context.fillStyle = "rgba(17, 24, 39, 0.86)";
    context.beginPath();
    context.arc(-12, -14, 13, 0, Math.PI * 2);
    context.arc(10, -18, 11, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Raptor") {
    context.strokeStyle = "#0b3d2e";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-18, 24);
    context.lineTo(-6, 38);
    context.lineTo(8, 24);
    context.moveTo(8, 24);
    context.lineTo(22, 38);
    context.stroke();
  }

  if (name === "Kobra") {
    context.strokeStyle = "#14532d";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-20, -22);
    context.quadraticCurveTo(-38, -8, -18, 5);
    context.quadraticCurveTo(0, 16, -18, 28);
    context.stroke();
    context.fillStyle = "#2ecc71";
    context.beginPath();
    context.arc(-20, -22, 8, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Orion") {
    context.strokeStyle = "#f0c4ff";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, 0, 42, -0.3, 0.9);
    context.stroke();
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(36, 25, 5, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Curix") {
    context.fillStyle = "#ffffff";
    roundedRect(-13, -33, 26, 20, 5);
    context.fill();
    context.fillStyle = "#36c36f";
    context.fillRect(-3, -30, 6, 14);
    context.fillRect(-9, -26, 18, 6);
  }

  if (name === "Boomer") {
    context.fillStyle = "#111827";
    context.beginPath();
    context.arc(34, -14, 12, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#f8f9fa";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(26, -22);
    context.lineTo(18, -32);
    context.stroke();
  }

  if (name === "Pixel") {
    context.fillStyle = "#111827";
    for (let x = 22; x <= 46; x += 12) {
      for (let y = -12; y <= 12; y += 12) {
        context.fillRect(x, y, 8, 8);
      }
    }
  }

  if (name === "Duna") {
    context.strokeStyle = "#f1c27d";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(-30, 22);
    context.quadraticCurveTo(-8, 8, 16, 22);
    context.quadraticCurveTo(34, 32, 52, 18);
    context.stroke();
  }

  if (name === "Nebula") {
    context.fillStyle = "#e0aaff";
    for (const point of [
      { x: -24, y: -24, r: 4 },
      { x: -6, y: -34, r: 3 },
      { x: 16, y: -26, r: 5 },
    ]) {
      context.beginPath();
      context.arc(point.x, point.y, point.r, 0, Math.PI * 2);
      context.fill();
    }
  }

  if (name === "Fang") {
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.moveTo(16, 20);
    context.lineTo(26, 42);
    context.lineTo(34, 18);
    context.closePath();
    context.fill();
  }

  if (name === "Prisma") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-16, -30);
    context.lineTo(5, -42);
    context.lineTo(24, -28);
    context.lineTo(7, -12);
    context.closePath();
    context.stroke();
  }

  if (name === "Turbo") {
    context.fillStyle = "#111827";
    context.beginPath();
    context.moveTo(-26, 20);
    context.lineTo(-42, 32);
    context.lineTo(-20, 34);
    context.closePath();
    context.fill();
  }

  if (name === "Rune") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-20, -28);
    context.lineTo(0, -38);
    context.lineTo(20, -28);
    context.lineTo(12, -8);
    context.lineTo(-12, -8);
    context.closePath();
    context.stroke();
  }

  if (name === "Nautic") {
    context.strokeStyle = "#caf0f8";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(-32, 26);
    context.quadraticCurveTo(-16, 10, 0, 26);
    context.quadraticCurveTo(16, 42, 32, 26);
    context.stroke();
  }

  if (name === "Magnet") {
    context.strokeStyle = "#111827";
    context.lineWidth = 5;
    context.beginPath();
    context.arc(0, -28, 18, 0.15, Math.PI - 0.15);
    context.stroke();
    context.fillStyle = "#ffffff";
    context.fillRect(-21, -29, 8, 9);
    context.fillRect(13, -29, 8, 9);
  }

  if (name === "Phantom") {
    context.fillStyle = "rgba(255, 255, 255, 0.7)";
    context.beginPath();
    context.arc(-16, -26, 7, 0, Math.PI * 2);
    context.arc(0, -32, 8, 0, Math.PI * 2);
    context.arc(16, -26, 7, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Nova") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 3;
    context.beginPath();
    for (let index = 0; index < 10; index += 1) {
      const angle = (Math.PI * 2 * index) / 10;
      const radius = index % 2 === 0 ? 34 : 14;
      const x = Math.cos(angle) * radius;
      const y = -22 + Math.sin(angle) * radius;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.closePath();
    context.stroke();
  }

  if (name === "Solar") {
    context.fillStyle = "#ffea00";
    context.beginPath();
    context.arc(-22, -26, 12, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Kraken") {
    context.strokeStyle = "#caf0f8";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(-26, 24);
    context.quadraticCurveTo(-42, 10, -30, -6);
    context.moveTo(0, 28);
    context.quadraticCurveTo(10, 10, 0, -8);
    context.moveTo(26, 24);
    context.quadraticCurveTo(42, 10, 30, -6);
    context.stroke();
  }

  if (name === "Echo") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(28, 0, 12, -1.2, 1.2);
    context.arc(42, 0, 18, -1.2, 1.2);
    context.stroke();
  }

  if (name === "Jade") {
    context.fillStyle = "#d8f3dc";
    context.beginPath();
    context.moveTo(-2, -38);
    context.lineTo(14, -24);
    context.lineTo(0, -8);
    context.lineTo(-16, -24);
    context.closePath();
    context.fill();
  }

  if (name === "Cometa") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(-32, 26);
    context.lineTo(28, -28);
    context.stroke();
    context.fillStyle = "#f72585";
    context.beginPath();
    context.arc(30, -30, 8, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Onix") {
    context.fillStyle = "#212529";
    context.beginPath();
    context.moveTo(-18, -34);
    context.lineTo(16, -30);
    context.lineTo(24, -8);
    context.lineTo(-12, -6);
    context.closePath();
    context.fill();
  }

  if (name === "Draco") {
    context.fillStyle = "#ffba08";
    context.beginPath();
    context.moveTo(22, 0);
    context.quadraticCurveTo(50, -18, 62, 0);
    context.quadraticCurveTo(50, 18, 22, 0);
    context.fill();
  }

  if (name === "Bunker") {
    context.fillStyle = "#3a2f2a";
    roundedRect(-28, -36, 56, 18, 4);
    context.fill();
  }

  if (name === "Chispa") {
    context.fillStyle = "#ffffff";
    for (const spark of [
      { x: -24, y: -30 },
      { x: 0, y: -38 },
      { x: 22, y: -28 },
    ]) {
      context.fillRect(spark.x, spark.y, 6, 6);
    }
  }

  if (name === "Zenit") {
    context.strokeStyle = "#ffd60a";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(0, -42);
    context.lineTo(10, -20);
    context.lineTo(34, -18);
    context.lineTo(14, -6);
    context.stroke();
  }

  if (name === "Astra") {
    context.strokeStyle = "#e0aaff";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, -24, 18, 0, Math.PI * 2);
    context.moveTo(-24, -24);
    context.lineTo(24, -24);
    context.stroke();
  }

  if (name === "Ferro") {
    context.fillStyle = "#495057";
    context.fillRect(-24, -36, 48, 12);
    context.fillRect(-18, -24, 36, 8);
  }

  if (name === "Magma") {
    context.fillStyle = "#ffba08";
    context.beginPath();
    context.arc(-18, -26, 10, 0, Math.PI * 2);
    context.arc(2, -34, 8, 0, Math.PI * 2);
    context.arc(18, -22, 11, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Toxic") {
    context.fillStyle = "#ccff33";
    context.beginPath();
    context.arc(-22, -24, 7, 0, Math.PI * 2);
    context.arc(0, -34, 5, 0, Math.PI * 2);
    context.arc(22, -24, 7, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Boreal") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-30, -28);
    context.quadraticCurveTo(-8, -42, 12, -28);
    context.quadraticCurveTo(24, -18, 34, -28);
    context.stroke();
  }

  if (name === "Sable") {
    context.fillStyle = "#111827";
    context.beginPath();
    context.moveTo(18, -30);
    context.lineTo(48, -40);
    context.lineTo(34, -12);
    context.closePath();
    context.fill();
  }

  if (name === "Quasar") {
    context.strokeStyle = "#ffffff";
    context.lineWidth = 3;
    context.beginPath();
    context.arc(0, -24, 8, 0, Math.PI * 2);
    context.arc(0, -24, 22, 0.3, Math.PI * 1.7);
    context.stroke();
  }

  if (name === "Mantis") {
    context.strokeStyle = "#1b4332";
    context.lineWidth = 7;
    context.beginPath();
    context.moveTo(-14, -12);
    context.quadraticCurveTo(-38, -22, -48, -42);
    context.moveTo(14, -12);
    context.quadraticCurveTo(38, -22, 48, -42);
    context.stroke();

    context.strokeStyle = "#d8f3dc";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(-48, -42);
    context.quadraticCurveTo(-36, -32, -28, -18);
    context.moveTo(48, -42);
    context.quadraticCurveTo(36, -32, 28, -18);
    context.stroke();
  }

  if (name === "Golem") {
    context.fillStyle = "#5c4033";
    context.beginPath();
    context.moveTo(-24, -34);
    context.lineTo(18, -38);
    context.lineTo(30, -14);
    context.lineTo(-14, -8);
    context.closePath();
    context.fill();
  }

  if (name === "Sprite") {
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.arc(-14, -28, 4, 0, Math.PI * 2);
    context.arc(0, -36, 4, 0, Math.PI * 2);
    context.arc(14, -28, 4, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Centella") {
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.moveTo(-6, -42);
    context.lineTo(12, -42);
    context.lineTo(2, -20);
    context.lineTo(17, -20);
    context.lineTo(-8, 14);
    context.lineTo(0, -12);
    context.lineTo(-15, -12);
    context.closePath();
    context.fill();
  }

  if (name === "Samurai") {
    context.strokeStyle = "#f8f9fa";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(18, 18);
    context.lineTo(54, -34);
    context.stroke();
    context.strokeStyle = "#111827";
    context.lineWidth = 4;
    context.beginPath();
    context.moveTo(12, 14);
    context.lineTo(28, 24);
    context.stroke();
  }

  if (name === "Fenix") {
    context.fillStyle = "#ffd166";
    context.beginPath();
    context.moveTo(-14, 22);
    context.quadraticCurveTo(0, 44, 14, 22);
    context.quadraticCurveTo(2, 31, -14, 22);
    context.fill();
  }

  if (name === "Soldado") {
    context.fillStyle = "#365314";
    roundedRect(-18, -39, 36, 13, 5);
    context.fill();
    context.fillStyle = "#111827";
    roundedRect(18, -6, 38, 11, 4);
    context.fill();
  }

  if (name === "Medico") {
    context.fillStyle = "#ffffff";
    roundedRect(-16, -36, 32, 14, 5);
    context.fill();
    context.fillStyle = "#dc2626";
    context.fillRect(-3, -34, 6, 10);
    context.fillRect(-8, -30, 16, 4);
  }

  if (name === "Ingeniera") {
    context.fillStyle = "#facc15";
    roundedRect(-19, -40, 38, 14, 6);
    context.fill();
    context.fillStyle = "#111827";
    roundedRect(22, 8, 26, 12, 4);
    context.fill();
  }

  if (name === "Piloto") {
    context.strokeStyle = "#e0f2fe";
    context.lineWidth = 4;
    context.beginPath();
    context.arc(0, -23, 23, Math.PI * 1.05, Math.PI * 1.95);
    context.stroke();
    context.fillStyle = "rgba(14, 165, 233, 0.52)";
    roundedRect(-17, -28, 34, 9, 4);
    context.fill();
  }

  if (name === "Vaquero") {
    context.fillStyle = "#78350f";
    roundedRect(-22, -41, 44, 9, 4);
    context.fill();
    roundedRect(-12, -52, 24, 16, 5);
    context.fill();
    context.fillStyle = "#111827";
    roundedRect(20, -8, 30, 10, 4);
    context.fill();
  }

  if (name === "Pirata") {
    context.fillStyle = "#111827";
    context.beginPath();
    context.arc(7, -23, 6, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "#111827";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(-12, -31);
    context.lineTo(20, -16);
    context.stroke();
    context.fillStyle = "#e5e7eb";
    context.beginPath();
    context.moveTo(22, 10);
    context.quadraticCurveTo(48, 4, 54, -14);
    context.quadraticCurveTo(42, 12, 22, 10);
    context.fill();
  }

  if (name === "Gladiador" || name === "Centurion") {
    context.fillStyle = name === "Centurion" ? "#fbbf24" : "#7f1d1d";
    roundedRect(-18, -41, 36, 16, 6);
    context.fill();
    context.strokeStyle = "#e5e7eb";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(18, 18);
    context.lineTo(52, -20);
    context.stroke();
    context.fillStyle = "rgba(229, 231, 235, 0.88)";
    context.beginPath();
    context.moveTo(-28, -8);
    context.lineTo(-8, -20);
    context.lineTo(7, -7);
    context.lineTo(1, 15);
    context.quadraticCurveTo(-14, 22, -28, -8);
    context.fill();
  }

  if (name === "Boxeador") {
    context.fillStyle = "#991b1b";
    context.beginPath();
    context.arc(-31, 18, 9, 0, Math.PI * 2);
    context.arc(31, 18, 9, 0, Math.PI * 2);
    context.fill();
  }

  if (name === "Cazador") {
    context.strokeStyle = "#422006";
    context.lineWidth = 5;
    context.beginPath();
    context.moveTo(18, 18);
    context.lineTo(56, -18);
    context.stroke();
    context.strokeStyle = "#e5e7eb";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(48, -18);
    context.lineTo(58, -18);
    context.moveTo(56, -18);
    context.lineTo(50, -24);
    context.moveTo(56, -18);
    context.lineTo(50, -12);
    context.stroke();
  }

  if (name === "Alquimista") {
    context.fillStyle = "#c4b5fd";
    context.beginPath();
    context.moveTo(28, -18);
    context.lineTo(42, -18);
    context.lineTo(48, 8);
    context.quadraticCurveTo(35, 18, 22, 8);
    context.closePath();
    context.fill();
    context.fillStyle = "#70e000";
    context.fillRect(27, -2, 16, 9);
  }

  if (name === "Artillero") {
    context.fillStyle = "#111827";
    roundedRect(18, -11, 52, 18, 6);
    context.fill();
    context.fillStyle = "#94a3b8";
    context.fillRect(57, -5, 16, 6);
  }

  context.restore();
}

function drawKobraScales(): void {
  context.save();
  context.strokeStyle = "rgba(13, 84, 43, 0.55)";
  context.lineWidth = 2;

  for (let y = -16; y <= 14; y += 10) {
    for (let x = -16; x <= 16; x += 12) {
      context.beginPath();
      context.arc(x + (y % 20 === 0 ? 0 : 6), y, 5, 0, Math.PI);
      context.stroke();
    }
  }

  context.restore();
}

function isCharacterUnlocked(_character: Character): boolean {
  return true;
}

function getUnlockedCharacterCount(): number {
  return characters.length;
}

function getTrophyUnlockedCharacterCount(): number {
  return clamp(Math.floor(getTotalTrophies() / 100) + 1, 1, characters.length);
}

function getRequiredTrophies(character: Character): number {
  return getCharacterRank(character.name) * 100;
}

function getCharacterTrophies(name: CharacterName): number {
  return Math.max(0, characterTrophies.get(name) ?? 0);
}

function getCharacterPrestige(name: CharacterName): number {
  return Math.floor(getCharacterTrophies(name) / characterPrestigeTrophies);
}

function getCharacterTrophyStatus(name: CharacterName): string {
  const trophies = getCharacterTrophies(name);
  const prestige = getCharacterPrestige(name);
  if (prestige > 0) return `Prestigio ${prestige} · ${trophies} copas con ${name}`;
  return `${trophies} copas con ${name}`;
}

function getMenuCharacterTrophyLabel(name: CharacterName): string {
  const trophies = getCharacterTrophies(name);
  const prestige = getCharacterPrestige(name);
  if (prestige > 0) return `P${prestige} · ${trophies} copas`;
  return `${trophies} copas`;
}

function getCompactCharacterProgress(name: CharacterName): string {
  const prestige = getCharacterPrestige(name);
  if (prestige > 0) return `Nv ${getCharacterLevel(name)}/${maxCharacterLevel} · P${prestige} · ${getCharacterTrophies(name)}`;
  return `Nv ${getCharacterLevel(name)}/${maxCharacterLevel} · ${getCharacterTrophies(name)} copas`;
}

function getTotalTrophies(): number {
  let total = 0;
  for (const trophies of characterTrophies.values()) {
    total += trophies;
  }
  return total;
}

function getCharacterLevel(name: CharacterName): number {
  return clamp(characterLevels.get(name) ?? 1, 1, maxCharacterLevel);
}

function getSelectedSkin(name: CharacterName): SkinName {
  return selectedSkins.get(name) ?? "Basica";
}

function getSkinKey(characterName: CharacterName, skinName: SkinName): string {
  return `${characterName}:${skinName}`;
}

function isSkinUnlocked(characterName: CharacterName, skinName: SkinName): boolean {
  return unlockedSkinKeys.has(getSkinKey(characterName, skinName));
}

function getCharacterColor(character: Character): string {
  return getSkinColor(character.color, getSelectedSkin(character.name));
}

function getSkinColor(baseColor: string, skin: SkinName): string {
  if (skin === "Basica") return baseColor;
  if (skin === "Oscura") return shadeColor(baseColor, -0.45);
  if (skin === "Dorada") return "#f7c948";
  return baseColor;
}

function drawNeonAura(scale: number, color: string): void {
  const outerColor = shadeColor(color, 0.4);
  context.save();
  context.shadowColor = outerColor;
  context.shadowBlur = 22 * scale;
  context.strokeStyle = outerColor;
  context.lineWidth = 4 * scale;
  context.beginPath();
  context.arc(0, 0, 39, 0, Math.PI * 2);
  context.stroke();

  context.shadowBlur = 12 * scale;
  context.strokeStyle = color;
  context.lineWidth = 2 * scale;
  context.beginPath();
  context.arc(0, 0, 48, 0, Math.PI * 2);
  context.stroke();
  context.restore();
}

function shadeColor(hex: string, amount: number): string {
  const color = hex.replace("#", "");
  const red = parseInt(color.slice(0, 2), 16);
  const green = parseInt(color.slice(2, 4), 16);
  const blue = parseInt(color.slice(4, 6), 16);
  const mix = amount < 0 ? 0 : 255;
  const weight = Math.abs(amount);
  const shade = (value: number) => Math.round(value * (1 - weight) + mix * weight).toString(16).padStart(2, "0");
  return `#${shade(red)}${shade(green)}${shade(blue)}`;
}

function getLevelMultiplier(level: number): number {
  return 1 + (level - 1) * 0.06;
}

function getSpeedLevelMultiplier(level: number): number {
  return 1 + (level - 1) * 0.025;
}

function canUpgradeCharacter(character: Character): boolean {
  return isCharacterUnlocked(character) && getCharacterLevel(character.name) < maxCharacterLevel && coins >= 300;
}

function upgradeCharacter(character: Character): void {
  if (!canUpgradeCharacter(character)) return;

  coins -= 300;
  characterLevels.set(character.name, getCharacterLevel(character.name) + 1);
}

function drawLockIcon(x: number, y: number): void {
  context.save();
  context.strokeStyle = "#f2f4f8";
  context.fillStyle = "#f2f4f8";
  context.lineWidth = 2;
  context.beginPath();
  context.arc(x, y, 7, Math.PI, 0);
  context.stroke();
  roundedRect(x - 9, y, 18, 14, 3);
  context.fill();
  context.restore();
}

function drawTrophyCounter(): void {
  context.fillStyle = "rgba(18, 24, 33, 0.82)";
  roundedRect(trophyCounter.x, trophyCounter.y, trophyCounter.width, trophyCounter.height, 8);
  context.fill();
  context.strokeStyle = "rgba(255, 255, 255, 0.45)";
  context.lineWidth = 2;
  roundedRect(trophyCounter.x + 1, trophyCounter.y + 1, trophyCounter.width - 2, trophyCounter.height - 2, 7);
  context.stroke();

  context.fillStyle = "#f7d36b";
  context.beginPath();
  context.moveTo(trophyCounter.x + 18, trophyCounter.y + 10);
  context.lineTo(trophyCounter.x + 30, trophyCounter.y + 10);
  context.lineTo(trophyCounter.x + 27, trophyCounter.y + 24);
  context.lineTo(trophyCounter.x + 21, trophyCounter.y + 24);
  context.closePath();
  context.fill();
  context.fillRect(trophyCounter.x + 22, trophyCounter.y + 24, 4, 5);
  context.fillRect(trophyCounter.x + 18, trophyCounter.y + 29, 12, 3);

  context.fillStyle = "#ffffff";
  context.font = "800 15px Inter, system-ui, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(`${getTotalTrophies()}`, trophyCounter.x + 42, trophyCounter.y + trophyCounter.height / 2);
}

function drawSelectedCharacterTrophyBadge(y: number): void {
  const label = getMenuCharacterTrophyLabel(selectedCharacter.name);
  context.font = "900 14px Inter, system-ui, sans-serif";
  const badgeWidth = Math.max(112, Math.min(178, context.measureText(label).width + 56));
  const badgeHeight = 32;
  const badgeX = -badgeWidth / 2;
  const badgeY = y - badgeHeight / 2;

  context.fillStyle = "rgba(18, 24, 33, 0.86)";
  roundedRect(badgeX, badgeY, badgeWidth, badgeHeight, 8);
  context.fill();
  context.strokeStyle = "rgba(247, 211, 107, 0.75)";
  context.lineWidth = 2;
  roundedRect(badgeX + 1, badgeY + 1, badgeWidth - 2, badgeHeight - 2, 7);
  context.stroke();

  context.fillStyle = "#f7d36b";
  context.beginPath();
  context.moveTo(badgeX + 18, badgeY + 8);
  context.lineTo(badgeX + 30, badgeY + 8);
  context.lineTo(badgeX + 27, badgeY + 20);
  context.lineTo(badgeX + 21, badgeY + 20);
  context.closePath();
  context.fill();
  context.fillRect(badgeX + 22, badgeY + 20, 4, 5);
  context.fillRect(badgeX + 18, badgeY + 25, 12, 3);

  context.fillStyle = "#ffffff";
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(label, badgeX + 42, badgeY + badgeHeight / 2);
}

function drawCoinCounter(): void {
  context.fillStyle = "rgba(18, 24, 33, 0.82)";
  roundedRect(coinCounter.x, coinCounter.y, coinCounter.width, coinCounter.height, 8);
  context.fill();
  context.strokeStyle = "rgba(255, 255, 255, 0.45)";
  context.lineWidth = 2;
  roundedRect(coinCounter.x + 1, coinCounter.y + 1, coinCounter.width - 2, coinCounter.height - 2, 7);
  context.stroke();

  context.fillStyle = "#ffd166";
  context.beginPath();
  context.arc(coinCounter.x + 24, coinCounter.y + 19, 11, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#a66f00";
  context.lineWidth = 2;
  context.beginPath();
  context.arc(coinCounter.x + 24, coinCounter.y + 19, 7, 0, Math.PI * 2);
  context.stroke();

  context.fillStyle = "#ffffff";
  context.font = "800 15px Inter, system-ui, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(`${coins}`, coinCounter.x + 42, coinCounter.y + coinCounter.height / 2);
}

function drawMenuButton(button: MenuButton, label: string, fill: string, textColor: string, fontSize: number): void {
  context.fillStyle = fill;
  roundedRect(button.x, button.y, button.width, button.height, 8);
  context.fill();
  context.strokeStyle = "rgba(255, 255, 255, 0.62)";
  context.lineWidth = 3;
  roundedRect(button.x + 2, button.y + 2, button.width - 4, button.height - 4, 7);
  context.stroke();

  context.fillStyle = textColor;
  context.font = `800 ${fontSize}px Inter, system-ui, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, button.x + button.width / 2, button.y + button.height / 2);
}

function drawBackground(camera: Vector): void {
  context.fillStyle = "#10131c";
  context.fillRect(0, 0, width, height);

  context.save();
  context.translate(-camera.x % 64, -camera.y % 64);
  context.strokeStyle = "rgba(181, 217, 180, 0.09)";
  context.lineWidth = 1;
  for (let x = -64; x < width + 64; x += 64) {
    context.beginPath();
    context.moveTo(x, -64);
    context.lineTo(x, height + 64);
    context.stroke();
  }
  for (let y = -64; y < height + 64; y += 64) {
    context.beginPath();
    context.moveTo(-64, y);
    context.lineTo(width + 64, y);
    context.stroke();
  }
  context.restore();
}

function drawArena(): void {
  context.fillStyle = "#21423b";
  context.fillRect(0, 0, world.width, world.height);

  context.fillStyle = "rgba(117, 199, 141, 0.22)";
  for (let x = 34; x < world.width; x += 94) {
    for (let y = 28; y < world.height; y += 86) {
      context.fillRect(x, y, 28, 8);
      context.fillRect(x + 16, y + 20, 22, 7);
    }
  }

  context.strokeStyle = "#f7d36b";
  context.lineWidth = 8;
  context.strokeRect(4, 4, world.width - 8, world.height - 8);
}

function drawStorm(): void {
  const radius = getStormRadius();

  context.save();
  context.fillStyle = "rgba(42, 145, 67, 0.42)";
  context.beginPath();
  context.rect(0, 0, world.width, world.height);
  context.arc(storm.center.x, storm.center.y, radius, 0, Math.PI * 2, true);
  context.fill("evenodd");

  context.strokeStyle = "rgba(157, 255, 126, 0.86)";
  context.lineWidth = 7;
  context.beginPath();
  context.arc(storm.center.x, storm.center.y, radius, 0, Math.PI * 2);
  context.stroke();
  context.restore();
}

function getStormRadius(): number {
  const progress = clamp((stormTime - storm.delay) / storm.duration, 0, 1);
  return storm.startRadius + (storm.endRadius - storm.startRadius) * progress;
}

function drawObstacles(): void {
  for (const obstacle of obstacles) {
    context.fillStyle = "#6b4f2a";
    roundedRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height, 8);
    context.fill();
    context.fillStyle = "#8d6a35";
    context.fillRect(obstacle.x + 10, obstacle.y + 10, obstacle.width - 20, 12);

    if (obstacle.health < obstacle.maxHealth) {
      const damagePercent = 1 - obstacle.health / obstacle.maxHealth;
      context.strokeStyle = "rgba(37, 22, 9, 0.65)";
      context.lineWidth = 3;
      for (let index = 0; index < 2 + damagePercent * 4; index += 1) {
        const crackX = obstacle.x + 24 + ((index * 53) % Math.max(1, obstacle.width - 48));
        const crackY = obstacle.y + 26 + ((index * 37) % Math.max(1, obstacle.height - 42));
        context.beginPath();
        context.moveTo(crackX, crackY);
        context.lineTo(crackX + 16, crackY + 12);
        context.lineTo(crackX + 5, crackY + 24);
        context.stroke();
      }

      context.fillStyle = "rgba(0, 0, 0, 0.38)";
      roundedRect(obstacle.x, obstacle.y - 10, obstacle.width, 6, 3);
      context.fill();
      context.fillStyle = "#ffbe0b";
      roundedRect(obstacle.x, obstacle.y - 10, obstacle.width * (obstacle.health / obstacle.maxHealth), 6, 3);
      context.fill();
    }
  }
}

function drawBrowballField(): void {
  context.save();
  context.strokeStyle = "rgba(255, 255, 255, 0.35)";
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(world.width / 2, 0);
  context.lineTo(world.width / 2, world.height);
  context.stroke();
  context.beginPath();
  context.arc(world.width / 2, world.height / 2, 190, 0, Math.PI * 2);
  context.stroke();

  for (const goal of browballGoals) {
    const isAlly = goal.teamId === player.teamId;
    context.fillStyle = isAlly ? "rgba(56, 189, 248, 0.32)" : "rgba(255, 92, 138, 0.32)";
    roundedRect(goal.x, goal.y, goal.width, goal.height, 8);
    context.fill();
    context.strokeStyle = isAlly ? "#38bdf8" : "#ff5c8a";
    context.lineWidth = 8;
    roundedRect(goal.x + 4, goal.y + 4, goal.width - 8, goal.height - 8, 6);
    context.stroke();
  }
  context.restore();
}

function drawBrowballBall(): void {
  context.save();
  context.fillStyle = "rgba(0, 0, 0, 0.28)";
  context.beginPath();
  context.ellipse(browballBall.position.x, browballBall.position.y + 15, browballBall.radius * 0.9, browballBall.radius * 0.38, 0, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#f8fafc";
  context.beginPath();
  context.arc(browballBall.position.x, browballBall.position.y, browballBall.radius, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#111827";
  context.lineWidth = 3;
  context.beginPath();
  context.arc(browballBall.position.x, browballBall.position.y, browballBall.radius * 0.58, 0, Math.PI * 2);
  context.moveTo(browballBall.position.x - browballBall.radius, browballBall.position.y);
  context.lineTo(browballBall.position.x + browballBall.radius, browballBall.position.y);
  context.moveTo(browballBall.position.x, browballBall.position.y - browballBall.radius);
  context.lineTo(browballBall.position.x, browballBall.position.y + browballBall.radius);
  context.stroke();
  context.restore();
}

function drawHeistBoxes(): void {
  for (const box of heistBoxes) {
    const rect = getHeistBoxRect(box);
    const isAlly = box.teamId === player.teamId;
    const healthPercent = clamp(box.health / box.maxHealth, 0, 1);

    context.save();
    context.fillStyle = isAlly ? "#2364aa" : "#b23a48";
    roundedRect(rect.x, rect.y, rect.width, rect.height, 10);
    context.fill();

    context.fillStyle = "rgba(255, 255, 255, 0.18)";
    roundedRect(rect.x + 18, rect.y + 18, rect.width - 36, 22, 6);
    context.fill();

    context.fillStyle = isAlly ? "#7dd3fc" : "#ffb3c1";
    roundedRect(rect.x + 28, rect.y + 52, rect.width - 56, rect.height - 84, 8);
    context.fill();

    context.strokeStyle = box.health > 0 ? "rgba(255, 255, 255, 0.7)" : "rgba(30, 10, 10, 0.85)";
    context.lineWidth = 6;
    roundedRect(rect.x, rect.y, rect.width, rect.height, 10);
    context.stroke();

    context.fillStyle = "rgba(0, 0, 0, 0.52)";
    roundedRect(rect.x - 18, rect.y - 34, rect.width + 36, 14, 7);
    context.fill();
    context.fillStyle = healthPercent > 0.3 ? "#49d17d" : "#ff5c5c";
    roundedRect(rect.x - 18, rect.y - 34, (rect.width + 36) * healthPercent, 14, 7);
    context.fill();

    context.fillStyle = "#ffffff";
    context.font = "900 14px Inter, system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText(isAlly ? "TU CAJA" : "CAJA RIVAL", box.position.x, rect.y - 50);
    context.restore();
  }
}

function drawMedkit(medkit: Medkit): void {
  context.save();
  context.translate(medkit.position.x, medkit.position.y);

  context.fillStyle = "rgba(0, 0, 0, 0.22)";
  context.beginPath();
  context.ellipse(0, 12, 24, 10, 0, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#ffffff";
  roundedRect(-22, -22, 44, 44, 8);
  context.fill();

  context.fillStyle = "#36c36f";
  roundedRect(-5, -15, 10, 30, 3);
  context.fill();
  roundedRect(-15, -5, 30, 10, 3);
  context.fill();

  context.strokeStyle = "rgba(20, 80, 48, 0.45)";
  context.lineWidth = 3;
  roundedRect(-22, -22, 44, 44, 8);
  context.stroke();

  context.restore();
}

function drawBushes(): void {
  for (const bush of bushes) {
    context.fillStyle = "#2f7a42";
    roundedRect(bush.x, bush.y, bush.width, bush.height, 10);
    context.fill();

    context.fillStyle = "rgba(111, 201, 103, 0.45)";
    for (let x = bush.x + 18; x < bush.x + bush.width - 10; x += 38) {
      for (let y = bush.y + 18; y < bush.y + bush.height - 8; y += 34) {
        context.beginPath();
        context.arc(x, y, 13, 0, Math.PI * 2);
        context.fill();
      }
    }
  }
}

function drawFighter(fighter: Fighter, isPlayer: boolean): void {
  const hidden = isInsideBush(fighter.position);
  const opacity = hidden ? (isPlayer ? 0.38 : 0.62) : 1;
  const movementSpeed = Math.hypot(fighter.velocity.x, fighter.velocity.y);
  const now = performance.now();
  const walkPhase = movementSpeed > 20 ? Math.sin(now / 120 + fighter.id) : 0;
  const rollPhase = movementSpeed > 20 ? now / 95 + fighter.id : 0;

  context.save();
  context.translate(fighter.position.x, fighter.position.y);

  context.globalAlpha = opacity;
  context.fillStyle = "rgba(0, 0, 0, 0.25)";
  context.beginPath();
  context.ellipse(0, 14, fighter.radius * 0.95, fighter.radius * 0.45, 0, 0, Math.PI * 2);
  context.fill();

  if (isPlayer && getSelectedSkin(fighter.name) === "Neon") drawNeonAura(1, getCharacterByName(fighter.name).color);
  drawCharacterBody(fighter.name, fighter.color, true, walkPhase, rollPhase);

  drawCharacterAccessory(getCharacterByName(fighter.name).name);

  if (fighter.poisonTime > 0) {
    context.fillStyle = "rgba(88, 214, 141, 0.82)";
    context.beginPath();
    context.arc(-13, -24, 4, 0, Math.PI * 2);
    context.arc(0, -31, 3, 0, Math.PI * 2);
    context.arc(13, -24, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();

  drawHealthBar(fighter);
  if (isPlayer && hidden) drawHiddenBadge(fighter.position);
}

function drawActivePet(petEntity: PetEntity): void {
  context.save();
  context.translate(petEntity.position.x, petEntity.position.y);
  drawPet(petEntity.pet, 0.82);
  context.restore();

  const barWidth = 34;
  const x = petEntity.position.x - barWidth / 2;
  const y = petEntity.position.y - petEntity.radius - 18;
  context.fillStyle = "rgba(0, 0, 0, 0.45)";
  roundedRect(x, y, barWidth, 5, 2.5);
  context.fill();
  context.fillStyle = "#8fffb0";
  roundedRect(x, y, barWidth * clamp(petEntity.health / petEntity.maxHealth, 0, 1), 5, 2.5);
  context.fill();
}

function drawHiddenBadge(position: Vector): void {
  context.save();
  context.fillStyle = "rgba(12, 20, 14, 0.78)";
  roundedRect(position.x - 44, position.y + 34, 88, 22, 6);
  context.fill();
  context.fillStyle = "#d8f4d0";
  context.font = "700 12px Inter, system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("OCULTO", position.x, position.y + 45);
  context.restore();
}

function drawHealthBar(fighter: Fighter): void {
  const barWidth = 58;
  const x = fighter.position.x - barWidth / 2;
  const y = fighter.position.y - fighter.radius - 18;
  const isEnemy = fighter !== player && (selectedGameMode === "Solo" || fighter.teamId !== player.teamId);
  context.fillStyle = "rgba(0, 0, 0, 0.45)";
  roundedRect(x, y, barWidth, 8, 4);
  context.fill();
  context.fillStyle = fighter.poisonTime > 0 ? "#58d68d" : isEnemy ? "#ff4d4d" : fighter.health > fighter.maxHealth * 0.35 ? "#49d17d" : "#ff5c5c";
  roundedRect(x, y, barWidth * clamp(fighter.health / fighter.maxHealth, 0, 1), 8, 4);
  context.fill();
  drawAmmoBars(fighter, x, y + 12, barWidth);
}

function drawAmmoBars(fighter: Fighter, x: number, y: number, width: number): void {
  const gap = 4;
  const barWidth = (width - gap * 2) / maxAmmo;

  for (let index = 0; index < maxAmmo; index += 1) {
    const barX = x + index * (barWidth + gap);
    context.fillStyle = "rgba(0, 0, 0, 0.45)";
    roundedRect(barX, y, barWidth, 5, 2.5);
    context.fill();

    let fillRatio = index < fighter.ammo ? 1 : 0;
    if (index === fighter.ammo && fighter.ammo < maxAmmo) {
      fillRatio = clamp(fighter.reloadProgress / reloadSecondsPerAmmo, 0, 1);
    }

    if (fillRatio > 0) {
      context.fillStyle = "#f7d36b";
      roundedRect(barX, y, barWidth * fillRatio, 5, 2.5);
      context.fill();
    }
  }
}

function drawBullet(bullet: Bullet): void {
  if (bullet.explosionRadius > 0) {
    const lobHeight = getLobbedBulletHeight(bullet);
    const drawX = bullet.position.x;
    const drawY = bullet.position.y - lobHeight;
    const shadowScale = isLobbedBullet(bullet) ? 1 - Math.sin(clamp(bullet.lobTime / bullet.lobDuration, 0, 1) * Math.PI) * 0.42 : 1;

    context.save();
    if (lobHeight > 0) {
      context.fillStyle = "rgba(0, 0, 0, 0.26)";
      context.beginPath();
      context.ellipse(bullet.position.x, bullet.position.y + bullet.radius * 0.72, bullet.radius * 1.15 * shadowScale, bullet.radius * 0.48 * shadowScale, 0, 0, Math.PI * 2);
      context.fill();
    } else if (isLandedFuseBullet(bullet)) {
      const fuseProgress = getFuseProgress(bullet);
      const fuseColor = isDynamiteBomb(bullet) ? "239, 68, 68" : "182, 245, 66";
      context.fillStyle = `rgba(${fuseColor}, 0.12)`;
      context.strokeStyle = `rgba(${fuseColor}, 0.68)`;
      context.lineWidth = 3;
      context.beginPath();
      context.arc(bullet.position.x, bullet.position.y, bullet.explosionRadius * (0.25 + fuseProgress * 0.75), 0, Math.PI * 2);
      context.fill();
      context.stroke();
    }

    context.fillStyle = "#1f2937";
    context.beginPath();
    context.arc(drawX, drawY, bullet.radius + 2, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = bullet.color;
    context.beginPath();
    context.arc(drawX - bullet.radius * 0.2, drawY - bullet.radius * 0.2, bullet.radius, 0, Math.PI * 2);
    context.fill();

    context.strokeStyle = "#facc15";
    context.lineWidth = 3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(drawX + bullet.radius * 0.55, drawY - bullet.radius * 0.65);
    context.lineTo(drawX + bullet.radius * 1.15, drawY - bullet.radius * 1.25);
    context.stroke();

    context.fillStyle = "#ffffff";
    context.globalAlpha = 0.5;
    context.beginPath();
    context.arc(drawX - bullet.radius * 0.45, drawY - bullet.radius * 0.45, Math.max(2, bullet.radius * 0.28), 0, Math.PI * 2);
    context.fill();
    context.restore();
    return;
  }

  context.fillStyle = bullet.color;
  context.beginPath();
  context.arc(bullet.position.x, bullet.position.y, bullet.radius, 0, Math.PI * 2);
  context.fill();
}

function drawAimLine(): void {
  if (!pointer.pressed || gameState !== "playing" || defeated || player.health <= 0) return;

  const aim = normalize({
    x: pointer.position.x - player.position.x,
    y: pointer.position.y - player.position.y,
  });
  if (aim.x === 0 && aim.y === 0) return;

  const areaRadius = getAttackPreviewRadius(player);
  if (areaRadius > 0) {
    drawAreaAimPreview(areaRadius);
    return;
  }

  if (isMeleeFighter(player)) {
    drawMeleeAimPreview(aim);
    return;
  }

  if (player.name === "Alquimista" || player.name === "Dinamita") {
    drawLobbedBombAimPreview(player, aim);
    return;
  }

  drawProjectileAimPreview(player, aim);
}

function drawProjectileAimPreview(fighter: Fighter, aim: Vector): void {
  const start = {
    x: fighter.position.x + aim.x * (fighter.radius + 10),
    y: fighter.position.y + aim.y * (fighter.radius + 10),
  };
  const previewRange = Math.min(820, Math.max(180, fighter.bulletSpeed * fighter.bulletLife));
  const baseAngle = Math.atan2(aim.y, aim.x);
  const middle = (fighter.bulletCount - 1) / 2;

  context.save();
  context.strokeStyle = "rgba(255, 255, 255, 0.28)";
  context.lineWidth = Math.max(14, fighter.bulletRadius * 2 + 8);
  context.lineCap = "round";
  for (let index = 0; index < fighter.bulletCount; index += 1) {
    const angle = baseAngle + (index - middle) * fighter.spread;
    const direction = { x: Math.cos(angle), y: Math.sin(angle) };
    const end = {
      x: fighter.position.x + direction.x * previewRange,
      y: fighter.position.y + direction.y * previewRange,
    };

    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();

    context.strokeStyle = "rgba(255, 255, 255, 0.72)";
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.lineTo(end.x, end.y);
    context.stroke();
    context.strokeStyle = "rgba(255, 255, 255, 0.28)";
    context.lineWidth = Math.max(14, fighter.bulletRadius * 2 + 8);
  }
  context.restore();
}

function drawLobbedBombAimPreview(fighter: Fighter, aim: Vector): void {
  const bombSpeed = fighter.bulletSpeed * 0.82;
  const bombDuration = 0.82;
  const landingRange = bombSpeed * bombDuration;
  const previewColor = fighter.name === "Dinamita" ? "239, 68, 68" : "182, 245, 66";
  const explosionRadius = fighter.name === "Dinamita" ? 150 : 135;
  const baseAngle = Math.atan2(aim.y, aim.x);
  const middle = (fighter.bulletCount - 1) / 2;

  context.save();
  for (let index = 0; index < fighter.bulletCount; index += 1) {
    const angle = baseAngle + (index - middle) * fighter.spread;
    const direction = { x: Math.cos(angle), y: Math.sin(angle) };
    const start = {
      x: fighter.position.x + direction.x * (fighter.radius + 12),
      y: fighter.position.y + direction.y * (fighter.radius + 12),
    };
    const landing = {
      x: clamp(start.x + direction.x * landingRange, fighter.radius, world.width - fighter.radius),
      y: clamp(start.y + direction.y * landingRange, fighter.radius, world.height - fighter.radius),
    };

    context.strokeStyle = `rgba(${previewColor}, 0.35)`;
    context.lineWidth = 4;
    context.setLineDash([10, 12]);
    context.beginPath();
    context.moveTo(start.x, start.y);
    context.quadraticCurveTo((start.x + landing.x) / 2, (start.y + landing.y) / 2 - 92, landing.x, landing.y);
    context.stroke();
    context.setLineDash([]);

    context.fillStyle = `rgba(${previewColor}, 0.16)`;
    context.strokeStyle = `rgba(${previewColor}, 0.86)`;
    context.lineWidth = 4;
    context.beginPath();
    context.arc(landing.x, landing.y, explosionRadius, 0, Math.PI * 2);
    context.fill();
    context.stroke();

    context.fillStyle = "rgba(255, 255, 255, 0.9)";
    context.beginPath();
    context.arc(landing.x, landing.y, 6, 0, Math.PI * 2);
    context.fill();
  }
  context.restore();
}

function drawAreaAimPreview(radius: number): void {
  context.save();
  context.fillStyle = "rgba(255, 255, 255, 0.12)";
  context.strokeStyle = "rgba(255, 255, 255, 0.72)";
  context.lineWidth = 4;
  context.beginPath();
  context.arc(player.position.x, player.position.y, radius, 0, Math.PI * 2);
  context.fill();
  context.stroke();
  context.restore();
}

function drawMeleeAimPreview(aim: Vector): void {
  const range = player.radius + (player.name === "Tiburon" ? 126 : player.name === "Escorpion" ? 132 : player.name === "Samurai" ? 118 : 104);
  const angle = Math.atan2(aim.y, aim.x);

  context.save();
  context.translate(player.position.x, player.position.y);
  context.rotate(angle);
  context.fillStyle = "rgba(255, 255, 255, 0.12)";
  context.strokeStyle = "rgba(255, 255, 255, 0.7)";
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(0, 0);
  context.arc(0, 0, range, -0.55, 0.55);
  context.closePath();
  context.fill();
  context.stroke();
  context.restore();
}

function getAttackPreviewRadius(fighter: Fighter): number {
  if (
    fighter.name === "Muro" ||
    fighter.name === "Bunker" ||
    fighter.name === "Onix" ||
    fighter.name === "Terra" ||
    fighter.name === "Obsidiana" ||
    fighter.name === "Paladin" ||
    fighter.name === "Tortuga" ||
    fighter.name === "Ferro"
  ) {
    return 145;
  }

  if (fighter.name === "Titan" || fighter.name === "Martillo" || fighter.name === "Guardian") return 170;
  if (fighter.name === "Golem" || fighter.name === "Granito") return 190;
  if (fighter.name === "Vortex" || fighter.name === "Tormenta") return 210;
  if (fighter.name === "Quasar") return 175;
  if (fighter.name === "Magnet") return 250;
  if (fighter.name === "Robot") return 210;
  return 0;
}

function drawSlash(slash: Slash): void {
  const alpha = clamp(slash.life / 0.16, 0, 1);

  context.save();
  context.translate(slash.position.x, slash.position.y);
  context.rotate(slash.angle);
  context.globalAlpha = alpha;
  context.strokeStyle = slash.color;
  context.lineWidth = 8;
  context.lineCap = "round";
  context.beginPath();
  context.arc(42, -18, 56, -0.75, 0.2);
  context.arc(42, 18, 56, -0.2, 0.75);
  context.stroke();

  context.strokeStyle = "#ffffff";
  context.lineWidth = 3;
  context.globalAlpha = alpha * 0.85;
  context.beginPath();
  context.arc(42, -18, 44, -0.72, 0.12);
  context.arc(42, 18, 44, -0.12, 0.72);
  context.stroke();
  context.restore();
}

function drawSpark(spark: Spark): void {
  context.globalAlpha = clamp(spark.life * 4, 0, 1);
  context.fillStyle = spark.color;
  context.beginPath();
  context.arc(spark.position.x, spark.position.y, 3, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;
}

function drawHud(): void {
  const healthPercent = clamp(player.health / player.maxHealth, 0, 1);

  context.save();
  context.fillStyle = "rgba(13, 18, 24, 0.74)";
  roundedRect(18, 18, 280, selectedGameMode === "Duo" || selectedGameMode === "Noqueo" ? 126 : 104, 8);
  context.fill();

  context.fillStyle = "#f5f7ee";
  context.font = "700 18px Inter, system-ui, sans-serif";
  context.fillText("Browstar Arena", 34, 46);

  context.font = "600 13px Inter, system-ui, sans-serif";
  context.fillStyle = "#c7d5cb";
  const aliveStatus =
    selectedGameMode === "Atraco"
      ? "Atraco 3v3"
      : selectedGameMode === "Noqueo"
        ? `Rondas ${knockoutPlayerRounds}-${knockoutEnemyRounds}`
      : selectedGameMode === "Browball"
        ? `Goles ${browballPlayerGoals}-${browballEnemyGoals}`
      : selectedGameMode === "Duo"
      ? `Equipos ${getAliveEnemyTeams().length + (isPlayerTeamAlive() ? 1 : 0)}/5`
      : `Vivos ${getAliveBots().length + (player.health > 0 ? 1 : 0)}/${totalPlayers}`;
  context.fillText(`${player.name} Nv ${player.level}  ·  ${selectedDifficulty.name}  ·  ${selectedGameMode}  ·  ${aliveStatus}`, 34, 72);
  const allyRespawnTimer = getAllyRespawnTimer();
  if (allyRespawnTimer > 0) {
    context.fillStyle = "#ffd166";
    context.fillText(`Aliado revive en ${Math.ceil(allyRespawnTimer)}s`, 34, 96);
  }
  if (playerRespawnTimer > 0) {
    context.fillStyle = "#b6f2a9";
    context.fillText(`Reapareces en ${Math.ceil(playerRespawnTimer)}s`, 34, selectedGameMode === "Duo" ? 118 : 118);
  } else if (isInsideBush(player.position)) {
    context.fillStyle = "#b6f2a9";
    context.fillText("Oculto en arbusto", 34, 118);
  } else if (selectedGameMode === "Browball") {
    const ballCarrier = browballBall.ownerId === undefined ? "libre" : getFighterById(browballBall.ownerId)?.teamId === player.teamId ? "tu equipo" : "rival";
    context.fillStyle = "#b6f2a9";
    context.fillText(`Balon: ${ballCarrier} · gana a ${browballGoalsToWin}`, 34, 118);
  } else if (selectedGameMode === "Noqueo") {
    const alliesAlive = (player.health > 0 ? 1 : 0) + bots.filter((bot) => bot.teamId === player.teamId && bot.health > 0).length;
    const enemiesAlive = bots.filter((bot) => bot.teamId !== player.teamId && bot.health > 0).length;
    context.fillStyle = "#b6f2a9";
    context.fillText(`Aliados ${alliesAlive}/3 · Rivales ${enemiesAlive}/3`, 34, 118);
  } else if (selectedGameMode === "Atraco") {
    const playerBox = getHeistBox(player.teamId);
    const enemyBox = getRivalHeistBox(player.teamId);
    const playerBoxHealth = playerBox ? Math.ceil(playerBox.health) : 0;
    const enemyBoxHealth = enemyBox ? Math.ceil(enemyBox.health) : 0;
    context.fillStyle = "#b6f2a9";
    context.fillText(`Caja ${playerBoxHealth} · Rival ${enemyBoxHealth}`, 34, 118);
  } else if (stormTime < storm.delay) {
    context.fillStyle = "#b6f2a9";
    context.fillText(`Tormenta en ${Math.ceil(storm.delay - stormTime)}s`, 34, 118);
  } else {
    context.fillStyle = "#b6f2a9";
    context.fillText("Tormenta venenosa", 34, 118);
  }

  context.fillStyle = "rgba(255, 255, 255, 0.18)";
  roundedRect(34, 88, 210, 14, 7);
  context.fill();
  context.fillStyle = healthPercent > 0.35 ? "#49d17d" : "#ff5c5c";
  roundedRect(34, 88, 210 * healthPercent, 14, 7);
  context.fill();

  context.fillStyle = "#c7d5cb";
  context.fillText("WASD/flechas · Ratón/touch dispara · R reinicia", 18, height - 22);
  context.restore();

  if (selectedGameMode === "Noqueo") drawKnockoutTeamsPanel();
  drawUltimateButton();
  if (selectedGameMode === "Noqueo" && knockoutRoundEndTimer > 0) drawKnockoutRoundMessage();
  if (selectedGameMode === "Browball" && browballGoalTimer > 0) drawBrowballGoalMessage();
}

function drawBrowballGoalMessage(): void {
  context.save();
  context.fillStyle = "rgba(5, 8, 12, 0.62)";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "900 54px Inter, system-ui, sans-serif";
  context.fillText("GOL", width / 2, height / 2 - 28);
  context.font = "800 22px Inter, system-ui, sans-serif";
  context.fillStyle = "#ffd60a";
  context.fillText(browballGoalMessage, width / 2, height / 2 + 24);
  context.restore();
}

function drawKnockoutTeamsPanel(): void {
  const x = 18;
  const y = 154;
  const panelWidth = 280;
  const rowHeight = 24;
  const panelHeight = 180;

  context.save();
  context.fillStyle = "rgba(13, 18, 24, 0.76)";
  roundedRect(x, y, panelWidth, panelHeight, 8);
  context.fill();

  context.fillStyle = "#f5f7ee";
  context.font = "900 14px Inter, system-ui, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(`Noqueo ${knockoutPlayerRounds}-${knockoutEnemyRounds}`, x + 14, y + 18);

  context.font = "800 12px Inter, system-ui, sans-serif";
  context.fillStyle = "#8ecae6";
  context.fillText("Tu equipo", x + 14, y + 44);
  context.fillStyle = "#ff8fab";
  context.fillText("Rivales", x + 150, y + 44);

  const allies = [player, ...bots.filter((bot) => bot.teamId === player.teamId)].slice(0, knockoutPlayersPerTeam);
  const enemies = bots.filter((bot) => bot.teamId !== player.teamId).slice(0, knockoutPlayersPerTeam);

  allies.forEach((fighter, index) => drawKnockoutRosterRow(fighter, x + 14, y + 68 + index * rowHeight, 112));
  enemies.forEach((fighter, index) => drawKnockoutRosterRow(fighter, x + 150, y + 68 + index * rowHeight, 112));

  context.restore();
}

function drawKnockoutRosterRow(fighter: Fighter, x: number, y: number, rowWidth: number): void {
  const alive = fighter.health > 0;

  context.save();
  context.globalAlpha = alive ? 1 : 0.48;
  context.fillStyle = fighter.color;
  context.beginPath();
  context.arc(x + 8, y, 6, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = alive ? "#ffffff" : "#c7d5cb";
  context.font = "800 12px Inter, system-ui, sans-serif";
  context.textAlign = "left";
  context.textBaseline = "middle";
  context.fillText(fighter === player ? `${fighter.name} (tu)` : fighter.name, x + 20, y);

  if (!alive) {
    context.strokeStyle = "#ff5c5c";
    context.lineWidth = 3;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(x + 2, y);
    context.lineTo(x + rowWidth, y);
    context.stroke();
  }

  context.restore();
}

function drawKnockoutRoundMessage(): void {
  context.save();
  context.fillStyle = "rgba(5, 8, 12, 0.68)";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "900 42px Inter, system-ui, sans-serif";
  context.fillText(knockoutRoundMessage, width / 2, height / 2 - 12);
  context.font = "700 18px Inter, system-ui, sans-serif";
  context.fillStyle = "#d9e1d8";
  context.fillText("Siguiente ronda...", width / 2, height / 2 + 34);
  context.restore();
}

function drawUltimateButton(): void {
  if (gameState !== "playing" || defeated || player.health <= 0) return;

  const buttonSize = Math.min(82, Math.max(64, width * 0.12));
  ultimateButton.width = buttonSize;
  ultimateButton.height = buttonSize;
  ultimateButton.x = width - buttonSize - 24;
  ultimateButton.y = height - buttonSize - 34;

  const ready = isUltimateReady(player);
  const chargePercent = clamp(player.ultimateCharge / ultimateRequiredCharge, 0, 1);
  context.save();
  context.fillStyle = ultimateAiming ? "#fff3b0" : ready ? "#ffd60a" : "#4b5563";
  context.beginPath();
  context.arc(ultimateButton.x + buttonSize / 2, ultimateButton.y + buttonSize / 2, buttonSize / 2, 0, Math.PI * 2);
  context.fill();

  context.strokeStyle = "rgba(255, 255, 255, 0.78)";
  context.lineWidth = 4;
  context.beginPath();
  context.arc(ultimateButton.x + buttonSize / 2, ultimateButton.y + buttonSize / 2, buttonSize / 2 - 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * chargePercent);
  context.stroke();

  context.fillStyle = ready ? "#101820" : "#d1d5db";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `900 ${Math.floor(buttonSize * 0.22)}px Inter, system-ui, sans-serif`;
  context.fillText("ULTI", ultimateButton.x + buttonSize / 2, ultimateButton.y + buttonSize / 2 - 4);
  context.font = `800 ${Math.floor(buttonSize * 0.16)}px Inter, system-ui, sans-serif`;
  context.fillText(ultimateAiming ? "APUNTA" : ready ? "LISTA" : `${Math.floor(chargePercent * 100)}%`, ultimateButton.x + buttonSize / 2, ultimateButton.y + buttonSize / 2 + 14);

  if (ultimateAiming) {
    context.fillStyle = "rgba(255, 214, 10, 0.92)";
    context.font = "900 24px Inter, system-ui, sans-serif";
    context.fillText("ULTI LISTA: apunta y dispara", width / 2, height - 92);
  }

  context.restore();
}

function drawBushVisionOverlay(): void {
  if (!isInsideBush(player.position)) return;

  const camera = getCamera();
  const screenX = player.position.x - camera.x;
  const screenY = player.position.y - camera.y;
  const gradient = context.createRadialGradient(screenX, screenY, 90, screenX, screenY, bushVisionRadius);
  gradient.addColorStop(0, "rgba(0, 0, 0, 0)");
  gradient.addColorStop(0.72, "rgba(0, 0, 0, 0.18)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0.72)");

  context.save();
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  context.restore();
}

function drawGameOver(): void {
  context.save();
  context.fillStyle = "rgba(5, 8, 12, 0.72)";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.font = "800 42px Inter, system-ui, sans-serif";
  context.fillText("Derrota", width / 2, height / 2 - 18);
  context.font = "600 18px Inter, system-ui, sans-serif";
  context.fillStyle = "#d9e1d8";
  context.fillText(`Has quedado ${formatPlacement(finalPlacement)}.`, width / 2, height / 2 + 24);
  context.fillText(formatTrophyChange(finalTrophyChange), width / 2, height / 2 + 52);
  context.restore();
}

function drawVictory(): void {
  context.save();
  context.fillStyle = "rgba(5, 18, 10, 0.72)";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.font = "800 42px Inter, system-ui, sans-serif";
  context.fillText("Victoria", width / 2, height / 2 - 18);
  context.font = "600 18px Inter, system-ui, sans-serif";
  context.fillStyle = "#d9e1d8";
  context.fillText(`Has quedado ${formatPlacement(finalPlacement)}.`, width / 2, height / 2 + 24);
  context.fillText(formatTrophyChange(finalTrophyChange), width / 2, height / 2 + 52);
  context.restore();
}

function drawSurvivePrompt(): void {
  context.save();
  context.globalAlpha = clamp(survivePromptTimer, 0, 1);
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "900 58px Inter, system-ui, sans-serif";
  context.fillText("SOBREVIVE", width / 2, height / 2);
  context.restore();
}

function formatPlacement(placement: number | undefined): string {
  if (!placement) return "sin puesto";
  return `${placement}.`;
}

function getTrophyChange(placement: number): number {
  const trophyChanges = [10, 7, 5, 3, 1, 0, -1, -2, -3, -4];
  return trophyChanges[placement - 1] ?? 0;
}

function formatTrophyChange(change: number): string {
  if (change > 0) return `${selectedCharacter.name}: copas +${change}`;
  if (change < 0) return `${selectedCharacter.name}: copas ${change}`;
  return `${selectedCharacter.name}: copas +0`;
}

function getCamera(): Vector {
  const target = getCameraTarget();
  return {
    x: clamp(target.x - width / 2, 0, Math.max(0, world.width - width)),
    y: clamp(target.y - height / 2, 0, Math.max(0, world.height - height)),
  };
}

function getCameraTarget(): Vector {
  if (player.health > 0) return player.position;
  const ally = bots.find((bot) => bot.teamId === player.teamId && bot.health > 0);
  return ally?.position ?? player.position;
}

function burst(position: Vector, color: string, amount: number): void {
  for (let index = 0; index < amount; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 80 + Math.random() * 220;
    sparks.push({
      position: { ...position },
      velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
      life: 0.2 + Math.random() * 0.28,
      color,
    });
  }
}

function updatePointer(clientX: number, clientY: number): void {
  const camera = getCamera();
  pointer.screen.x = clientX;
  pointer.screen.y = clientY;
  pointer.position.x = clientX + camera.x;
  pointer.position.y = clientY + camera.y;
}

function isInsidePlayButton(x: number, y: number): boolean {
  return isInsideButton(playButton, x, y);
}

function isInsideButton(button: MenuButton, x: number, y: number): boolean {
  return (
    x >= button.x &&
    x <= button.x + button.width &&
    y >= button.y &&
    y <= button.y + button.height
  );
}

function isInsideBush(position: Vector): boolean {
  return Boolean(getBushAt(position));
}

function getBushAt(position: Vector): RectZone | undefined {
  return bushes.find(
    (bush) =>
      position.x >= bush.x &&
      position.x <= bush.x + bush.width &&
      position.y >= bush.y &&
      position.y <= bush.y + bush.height,
  );
}

function circleRectCollision(position: Vector, radius: number, rect: RectZone): boolean {
  const nearestX = clamp(position.x, rect.x, rect.x + rect.width);
  const nearestY = clamp(position.y, rect.y, rect.y + rect.height);
  return distance(position, { x: nearestX, y: nearestY }) < radius;
}

function roundedRect(x: number, y: number, rectWidth: number, rectHeight: number, radius: number): void {
  context.beginPath();
  context.roundRect(x, y, rectWidth, rectHeight, radius);
}

function loop(frameTime: number): void {
  const deltaTime = Math.min((frameTime - lastFrameTime) / 1000, 0.05);
  lastFrameTime = frameTime;

  updateHourlyRotation();
  update(deltaTime);
  render();
  requestAnimationFrame(loop);
}

function distance(a: Vector, b: Vector): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function normalize(vector: Vector): Vector {
  const length = Math.hypot(vector.x, vector.y);
  if (length === 0) return { x: 0, y: 0 };
  return { x: vector.x / length, y: vector.y / length };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function shortestAngleDifference(from: number, to: number): number {
  return Math.atan2(Math.sin(to - from), Math.cos(to - from));
}

function getCanvas(): HTMLCanvasElement {
  const element = document.querySelector<HTMLCanvasElement>("#game");

  if (!element) {
    throw new Error("Canvas #game not found");
  }

  return element;
}

function getRenderingContext(element: HTMLCanvasElement): CanvasRenderingContext2D {
  const renderingContext = element.getContext("2d");

  if (!renderingContext) {
    throw new Error("2D canvas context not available");
  }

  return renderingContext;
}

window.addEventListener("keydown", (event) => {
  keys.add(event.code);
  if (gameState === "characters" && event.code === "Escape") {
    gameState = "menu";
    return;
  }
  if (gameState === "shop" && event.code === "Escape") {
    gameState = "menu";
    return;
  }
  if (gameState === "buffies" && event.code === "Escape") {
    gameState = "menu";
    return;
  }
  if (gameState === "buffies" && (event.code === "Space" || event.code === "Enter")) spinRoulette();
  if (gameState === "menu" && event.code === "Enter") restart();
  if (gameState === "menu" && event.code === "Digit1") selectedDifficulty = difficulties[0]!;
  if (gameState === "menu" && event.code === "Digit2") selectedDifficulty = difficulties[1]!;
  if (gameState === "menu" && event.code === "Digit3") selectedDifficulty = difficulties[2]!;
  if (gameState === "menu" && event.code === "Digit4") selectedDifficulty = difficulties[3]!;
  if (gameState === "menu" && event.code === "Digit5") selectedGameMode = "Atraco";
  if (gameState === "menu" && event.code === "Digit6") selectedGameMode = "Noqueo";
  if (gameState === "menu" && event.code === "Digit7") selectedGameMode = "Browball";
  if (gameState === "menu" && event.code === "KeyZ") selectCharacter(characters[0]!);
  if (gameState === "menu" && event.code === "KeyX") selectCharacter(characters[1]!);
  if (gameState === "menu" && event.code === "KeyC") selectCharacter(characters[2]!);
  if (gameState === "menu" && event.code === "KeyV") selectCharacter(characters[3]!);
  if (gameState === "playing" && event.code === "KeyQ" && isUltimateReady(player) && player.health > 0) ultimateAiming = !ultimateAiming;
  if (event.code === "KeyR") restart();
});

window.addEventListener("keyup", (event) => {
  keys.delete(event.code);
});

window.addEventListener(
  "wheel",
  (event) => {
    if (gameState !== "characters") return;
    characterScrollY = Math.max(0, characterScrollY + event.deltaY);
    event.preventDefault();
  },
  { passive: false },
);

window.addEventListener("pointermove", (event) => updatePointer(event.clientX, event.clientY));
window.addEventListener("pointerdown", (event) => {
  pointer.pressed = true;
  updatePointer(event.clientX, event.clientY);

  if (gameState === "characters") {
    pointer.pressed = false;

    if (isInsideButton(backButton, event.clientX, event.clientY)) {
      gameState = "menu";
      return;
    }

    if (isInsideButton(upgradeButton, event.clientX, event.clientY)) {
      upgradeCharacter(selectedCharacter);
      return;
    }

    const skinOption = skinOptionButtons.find((button) => isInsideButton(button, event.clientX, event.clientY));
    if (skinOption) {
      selectSkin(skinOption.skin);
      return;
    }

    const characterOption = characterOptionButtons.find((button) => isInsideButton(button, event.clientX, event.clientY));
    if (characterOption) selectCharacter(characterOption.character);
    return;
  }

  if (gameState === "shop") {
    pointer.pressed = false;

    if (isInsideButton(backButton, event.clientX, event.clientY)) {
      gameState = "menu";
      return;
    }

    const shopSkin = shopSkinButtons.find((button) => isInsideButton(button, event.clientX, event.clientY));
    if (shopSkin) buyOrEquipSkin(shopSkin.skin);
    if (isInsideButton(shopPetButton, event.clientX, event.clientY)) buyOrEquipPet(getPetForCharacter(selectedCharacter.name));
    return;
  }

  if (gameState === "buffies") {
    pointer.pressed = false;

    if (isInsideButton(backButton, event.clientX, event.clientY)) {
      gameState = "menu";
      return;
    }
    if (isInsideButton(rouletteSpinButton, event.clientX, event.clientY)) spinRoulette();
    return;
  }

  if (gameState === "playing") {
    if (isInsideButton(ultimateButton, event.clientX, event.clientY) && isUltimateReady(player) && player.health > 0) {
      pointer.pressed = false;
      ultimateAiming = true;
      return;
    }
    return;
  }

  if (gameState !== "menu") return;

  if (isInsidePlayButton(event.clientX, event.clientY)) {
    pointer.pressed = false;
    restart();
    return;
  }

  if (isInsideButton(soloModeButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    selectedGameMode = "Solo";
    return;
  }

  if (isInsideButton(duoModeButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    selectedGameMode = "Duo";
    return;
  }

  if (isInsideButton(heistModeButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    selectedGameMode = "Atraco";
    return;
  }

  if (isInsideButton(knockoutModeButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    selectedGameMode = "Noqueo";
    return;
  }

  if (isInsideButton(browballModeButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    selectedGameMode = "Browball";
    return;
  }

  if (isInsideButton(difficultyButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    difficultyMenuOpen = !difficultyMenuOpen;
    characterMenuOpen = false;
    return;
  }

  if (isInsideButton(characterButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    gameState = "characters";
    characterMenuOpen = false;
    difficultyMenuOpen = false;
    return;
  }

  if (isInsideButton(shopButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    gameState = "shop";
    characterMenuOpen = false;
    difficultyMenuOpen = false;
    return;
  }

  if (isInsideButton(buffiesButton, event.clientX, event.clientY)) {
    pointer.pressed = false;
    gameState = "buffies";
    characterMenuOpen = false;
    difficultyMenuOpen = false;
    return;
  }

  const option = difficultyMenuOpen
    ? difficultyOptionButtons.find((button) => isInsideButton(button, event.clientX, event.clientY))
    : undefined;

  if (option) {
    pointer.pressed = false;
    selectedDifficulty = option.difficulty;
    difficultyMenuOpen = false;
    return;
  }

  const characterOption = characterMenuOpen
    ? characterOptionButtons.find((button) => isInsideButton(button, event.clientX, event.clientY))
    : undefined;

  if (characterOption) {
    pointer.pressed = false;
    selectCharacter(characterOption.character);
  }
});

function selectCharacter(character: Character): void {
  if (!isCharacterUnlocked(character)) return;

  selectedCharacter = character;
  characterMenuOpen = false;
}
window.addEventListener("pointerup", (event) => {
  updatePointer(event.clientX, event.clientY);
  if (gameState === "playing" && pointer.pressed && !defeated && selectedGameMode === "Browball" && isBrowballCarrier(player) && player.cooldown === 0) {
    player.aim = normalize({
      x: pointer.position.x - player.position.x,
      y: pointer.position.y - player.position.y,
    });
    const ultimateKick = ultimateAiming && isUltimateReady(player);
    kickBrowball(player, ultimateKick ? 1450 : 900);
    if (ultimateKick) {
      player.ultimateCharge = 0;
      ultimateAiming = false;
    }
    player.cooldown = 0.35;
  } else if (gameState === "playing" && pointer.pressed && !defeated && ultimateAiming && isUltimateReady(player) && player.cooldown === 0) {
    player.aim = normalize({
      x: pointer.position.x - player.position.x,
      y: pointer.position.y - player.position.y,
    });
    activateUltimate(player);
    player.cooldown = 0.45;
  } else if (gameState === "playing" && pointer.pressed && !defeated && player.cooldown === 0 && player.ammo > 0) {
    player.aim = normalize({
      x: pointer.position.x - player.position.x,
      y: pointer.position.y - player.position.y,
    });
    attack(player, "player");
    player.ammo -= 1;
    player.cooldown = player.attackCooldown;
  }
  pointer.pressed = false;
});
window.addEventListener("resize", resize);

resize();
requestAnimationFrame(loop);
