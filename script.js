// Base de Datos de las 30 Ligas y sus Equipos
const LEAGUES = [
  // Europa (15)
  { name: "LaLiga EA Sports", country: "España 🇪🇸", level: 1, teams: ["Real Madrid", "FC Barcelona", "Atlético Madrid"] },
  { name: "LaLiga Hypermotion", country: "España 🇪🇸", level: 3, teams: ["Espanyol", "Real Zaragoza", "Elche CF"] },
  { name: "Premier League", country: "Inglaterra 🏴󠁧󠁢󠁥󠁮󠁧󠁿", level: 1, teams: ["Manchester City", "Arsenal", "Liverpool"] },
  { name: "EFL Championship", country: "Inglaterra 🏴󠁧󠁢󠁥󠁮󠁧󠁿", level: 3, teams: ["Leicester City", "Leeds United", "Sunderland"] },
  { name: "Serie A", country: "Italia 🇮🇹", level: 1, teams: ["Inter", "AC Milan", "Juventus"] },
  { name: "Serie B", country: "Italia 🇮🇹", level: 3, teams: ["Parma", "Palermo", "Sampdoria"] },
  { name: "Bundesliga", country: "Alemania 🇩🇪", level: 1, teams: ["Bayern München", "Leverkusen", "Dortmund"] },
  { name: "Ligue 1", country: "Francia 🇫🇷", level: 1, teams: ["PSG", "Marseille", "Monaco"] },
  { name: "Primeira Liga", country: "Portugal 🇵🇹", level: 2, teams: ["Benfica", "FC Porto", "Sporting CP"] },
  { name: "Eredivisie", country: "Países Bajos 🇳🇱", level: 2, teams: ["Ajax", "PSV", "Feyenoord"] },
  { name: "Süper Lig", country: "Turquía 🇹🇷", level: 2, teams: ["Galatasaray", "Fenerbahçe", "Beşiktaş"] },
  { name: "Scottish Premiership", country: "Escocia 🏴󠁧󠁢󠁳󠁣󠁴󠁿", level: 2, teams: ["Celtic", "Rangers", "Hearts"] },
  { name: "Pro League", country: "Bélgica 🇧🇪", level: 2, teams: ["Club Brugge", "Anderlecht", "Genk"] },
  { name: "Superliga de Grecia", country: "Grecia 🇬🇷", level: 3, teams: ["Olympiacos", "Panathinaikos", "AEK"] },
  { name: "Superliga Suiza", country: "Suiza 🇨🇭", level: 3, teams: ["Young Boys", "FC Basel", "Zürich"] },

  // Sudamérica (7)
  { name: "Liga Profesional", country: "Argentina 🇦🇷", level: 2, teams: ["Boca Juniors", "River Plate", "Racing"] },
  { name: "Primera Nacional", country: "Argentina 🇦🇷", level: 4, teams: ["Chacarita", "Quilmes", "Ferro"] },
  { name: "Brasileirão Série A", country: "Brasil 🇧🇷", level: 1, teams: ["Flamengo", "Palmeiras", "São Paulo"] },
  { name: "Brasileirão Série B", country: "Brasil 🇧🇷", level: 3, teams: ["Santos FC", "Ceará", "Sport Recife"] },
  { name: "Liga BetPlay", country: "Colombia 🇨🇴", level: 3, teams: ["Atlético Nacional", "Millonarios", "América de Cali"] },
  { name: "Primera División", country: "Chile 🇨🇱", level: 3, teams: ["Colo-Colo", "U. de Chile", "U. Católica"] },
  { name: "Primera División", country: "Uruguay 🇺🇾", level: 3, teams: ["Peñarol", "Nacional", "Danubio"] },

  // Norteamérica y Centroamérica (3)
  { name: "Liga MX", country: "México 🇲🇽", level: 2, teams: ["Club América", "Tigres UANL", "Chivas"] },
  { name: "MLS", country: "EE.UU. / Canadá 🇺🇸🇨🇦", level: 2, teams: ["Inter Miami", "LA FC", "LA Galaxy"] },
  { name: "Primera División", country: "Costa Rica 🇨🇷", level: 4, teams: ["Saprissa", "Alajuelense", "Herediano"] },

  // Asia y Medio Oriente (4)
  { name: "Saudi Pro League", country: "Arabia Saudita 🇸🇦", level: 2, teams: ["Al-Hilal", "Al-Nassr", "Al-Ittihad"] },
  { name: "J1 League", country: "Japón 🇯🇵", level: 3, teams: ["Vissel Kobe", "Yokohama Marinos", "Kawasaki"] },
  { name: "K League 1", country: "Corea del Sur 🇰🇷", level: 3, teams: ["Ulsan HD", "Jeonbuk", "FC Seoul"] },
  { name: "Qatar Stars League", country: "Qatar 🇶🇦", level: 3, teams: ["Al-Sadd", "Al-Duhail", "Al-Rayyan"] },

  // Oceanía (1)
  { name: "A-League", country: "Australia 🇦🇺", level: 4, teams: ["Sydney FC", "Melbourne City", "Victory"] }
];

// Estado del jugador
let player = {
  name: "",
  number: 10,
  country: "",
  pos: "",
  ovr: 60,
  value: 100000,
  team: "",
  league: null
};

let activeOffer = null;

// Crear jugador
document.getElementById('creation-form').addEventListener('submit', (e) => {
  e.preventDefault();

  player.name = document.getElementById('player-name').value.toUpperCase();
  player.number = document.getElementById('player-number').value;
  player.country = document.getElementById('player-country').value;
  player.pos = document.getElementById('player-pos').value;

  // Iniciar en una liga humilde (Nivel 3 o 4)
  const lowLeagues = LEAGUES.filter(l => l.level >= 3);
  const startLeague = lowLeagues[Math.floor(Math.random() * lowLeagues.length)];
  
  player.league = startLeague;
  player.team = startLeague.teams[Math.floor(Math.random() * startLeague.teams.length)];

  document.getElementById('creation-screen').classList.add('hidden');
  document.getElementById('game-screen').classList.remove('hidden');

  updateUI();
  addLog(`✍️ Has firmado tu primer contrato con **${player.team}** (${player.league.name}).`);
});

// Botones de acción
document.getElementById('btn-play').addEventListener('click', playMatch);
document.getElementById('btn-train').addEventListener('click', trainPlayer);
document.getElementById('btn-accept').addEventListener('click', acceptOffer);
document.getElementById('btn-reject').addEventListener('click', rejectOffer);

function playMatch() {
  const perf = Math.floor(Math.random() * 10) + 1;
  addLog(`⚽ Partido jugado. Calificación: **${perf}/10**.`);

  if (perf >= 8 && Math.random() > 0.5) {
    player.ovr += 1;
    updateValue();
    addLog(`⭐ ¡Tu rendimiento te hizo subir a Media **${player.ovr}**!`);
  }

  checkTransfers();
  updateUI();
}

function trainPlayer() {
  if (Math.random() > 0.3) {
    player.ovr += 1;
    updateValue();
    addLog(`🏋️ ¡Buen entrenamiento! Media actual: **${player.ovr}**.`);
  } else {
    addLog(`🏋️ Entrenamiento completado sin mejoras.`);
  }
  updateUI();
}

function updateValue() {
  player.value = Math.pow(player.ovr - 50, 3) * 1500 + 50000;
}

function checkTransfers() {
  if (Math.random() < 0.35 && !activeOffer) {
    const possibleLeagues = LEAGUES.filter(l => l.name !== player.league.name);
    const targetLeague = possibleLeagues[Math.floor(Math.random() * possibleLeagues.length)];
    const targetTeam = targetLeague.teams[Math.floor(Math.random() * targetLeague.teams.length)];

    activeOffer = { league: targetLeague, team: targetTeam };

    document.getElementById('transfer-desc').innerText = `El ${targetTeam} de la liga ${targetLeague.name} (${targetLeague.country}) quiere ficharte.`;
    document.getElementById('transfer-modal').classList.remove('hidden');
    addLog(`🚨 ¡Tienes una propuesta de fichaje de **${targetTeam}**!`);
  }
}

function acceptOffer() {
  player.league = activeOffer.league;
  player.team = activeOffer.team;
  addLog(`🤝 ¡Transferencia completada! Ahora juegas en **${player.team}**.`);
  
  activeOffer = null;
  document.getElementById('transfer-modal').classList.add('hidden');
  updateUI();
}

function rejectOffer() {
  addLog(`❌ Rechazaste la oferta del **${activeOffer.team}**.`);
  activeOffer = null;
  document.getElementById('transfer-modal').classList.add('hidden');
}

function addLog(msg) {
  const logBox = document.getElementById('event-log');
  const p = document.createElement('p');
  p.innerHTML = msg;
  logBox.prepend(p);
}

function updateUI() {
  // Camiseta y Ficha
  document.getElementById('card-name').innerText = player.name;
  document.getElementById('card-number').innerText = player.number;
  document.getElementById('info-name').innerText = `${player.name} #${player.number}`;
  document.getElementById('info-country').innerText = player.country;
  document.getElementById('info-pos').innerText = player.pos;
  document.getElementById('info-ovr').innerText = player.ovr;

  // Club / Liga
  document.getElementById('info-team').innerText = player.team;
  document.getElementById('info-league').innerText = `${player.league.name} (${player.league.country})`;
  document.getElementById('info-value').innerText = `$${player.value.toLocaleString()}`;
}
