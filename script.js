// Base de Datos de las 30 Ligas Requeridas
const LEAGUES_DATABASE = [
  // Europa (15)
  { name: "LaLiga EA Sports", country: "España 🇪🇸", tier: 1, minOvr: 78, teams: ["Real Madrid", "FC Barcelona", "Atlético de Madrid", "Sevilla FC"] },
  { name: "LaLiga Hypermotion", country: "España 🇪🇸", tier: 3, minOvr: 65, teams: ["Real Zaragoza", "RCD Espanyol", "Elche CF", "SD Huesca"] },
  { name: "Premier League", country: "Inglaterra 🏴󠁧󠁢󠁥󠁮󠁧󠁿", tier: 1, minOvr: 80, teams: ["Manchester City", "Arsenal", "Liverpool", "Chelsea"] },
  { name: "EFL Championship", country: "Inglaterra 🏴󠁧󠁢󠁥󠁮󠁧󠁿", tier: 3, minOvr: 66, teams: ["Leicester City", "Leeds United", "Southampton", "Sunderland"] },
  { name: "Serie A", country: "Italia 🇮🇹", tier: 1, minOvr: 77, teams: ["Inter de Milán", "Juventus", "AC Milan", "SSC Napoli"] },
  { name: "Serie B", country: "Italia 🇮🇹", tier: 3, minOvr: 64, teams: ["Parma", "Palermo", "Sampdoria", "Bari"] },
  { name: "Bundesliga", country: "Alemania 🇩🇪", tier: 1, minOvr: 78, teams: ["Bayern München", "Bayer Leverkusen", "Borussia Dortmund", "RB Leipzig"] },
  { name: "Ligue 1", country: "Francia 🇫🇷", tier: 1, minOvr: 76, teams: ["PSG", "Olympique de Marsella", "AS Monaco", "LOSC Lille"] },
  { name: "Primeira Liga", country: "Portugal 🇵🇹", tier: 2, minOvr: 73, teams: ["SL Benfica", "FC Porto", "Sporting CP", "Braga"] },
  { name: "Eredivisie", country: "Países Bajos 🇳🇱", tier: 2, minOvr: 72, teams: ["Ajax", "PSV Eindhoven", "Feyenoord", "AZ Alkmaar"] },
  { name: "Süper Lig", country: "Turquía 🇹🇷", tier: 2, minOvr: 71, teams: ["Galatasaray", "Fenerbahçe", "Beşiktaş", "Trabzonspor"] },
  { name: "Scottish Premiership", country: "Escocia 🏴󠁧󠁢󠁳󠁣󠁴󠁿", tier: 2, minOvr: 69, teams: ["Celtic FC", "Rangers FC", "Hearts", "Aberdeen"] },
  { name: "Pro League", country: "Bélgica 🇧🇪", tier: 2, minOvr: 70, teams: ["Club Brugge", "RSC Anderlecht", "KRC Genk", "KAA Gent"] },
  { name: "Superliga de Grecia", country: "Grecia 🇬🇷", tier: 3, minOvr: 68, teams: ["Olympiacos", "Panathinaikos", "AEK Atenas", "PAOK"] },
  { name: "Superliga Suiza", country: "Suiza 🇨🇭", tier: 3, minOvr: 67, teams: ["BSC Young Boys", "FC Basel", "FC Zürich", "Servette"] },

  // Sudamérica (7)
  { name: "Liga Profesional", country: "Argentina 🇦🇷", tier: 2, minOvr: 71, teams: ["Boca Juniors", "River Plate", "Racing Club", "Independiente"] },
  { name: "Primera Nacional", country: "Argentina 🇦🇷", tier: 4, minOvr: 60, teams: ["Chacarita Juniors", "Quilmes", "Ferro Carril Oeste", "San Martín (T)"] },
  { name: "Brasileirão Série A", country: "Brasil 🇧🇷", tier: 1, minOvr: 75, teams: ["Flamengo", "Palmeiras", "São Paulo", "Fluminense"] },
  { name: "Brasileirão Série B", country: "Brasil 🇧🇷", tier: 3, minOvr: 65, teams: ["Santos FC", "Ceará", "Sport Recife", "Goiás"] },
  { name: "Liga BetPlay", country: "Colombia 🇨🇴", tier: 3, minOvr: 66, teams: ["Atlético Nacional", "Millonarios", "América de Cali", "Junior"] },
  { name: "Primera División Chile", country: "Chile 🇨🇱", tier: 3, minOvr: 65, teams: ["Colo-Colo", "Universidad de Chile", "Universidad Católica", "Cobreloa"] },
  { name: "Primera División Uruguay", country: "Uruguay 🇺🇾", tier: 3, minOvr: 65, teams: ["Peñarol", "Nacional", "Danubio", "Defensor Sporting"] },

  // Norteamérica y Centroamérica (3)
  { name: "Liga MX", country: "México 🇲🇽", tier: 2, minOvr: 72, teams: ["Club América", "Tigres UANL", "Chivas", "CF Monterrey"] },
  { name: "MLS", country: "EE.UU. / Canadá 🇺🇸🇨🇦", tier: 2, minOvr: 71, teams: ["Inter Miami", "LA FC", "LA Galaxy", "Seattle Sounders"] },
  { name: "Primera División Costa Rica", country: "Costa Rica 🇨🇷", tier: 4, minOvr: 60, teams: ["Saprissa", "L.D. Alajuelense", "CS Herediano", "Cartaginés"] },

  // Asia y Medio Oriente (4)
  { name: "Saudi Pro League", country: "Arabia Saudita 🇸🇦", tier: 2, minOvr: 73, teams: ["Al-Hilal", "Al-Nassr", "Al-Ittihad", "Al-Ahli"] },
  { name: "J1 League", country: "Japón 🇯🇵", tier: 3, minOvr: 67, teams: ["Vissel Kobe", "Yokohama F. Marinos", "Kawasaki Frontale", "Urawa Reds"] },
  { name: "K League 1", country: "Corea del Sur 🇰🇷", tier: 3, minOvr: 66, teams: ["Ulsan HD", "Jeonbuk Hyundai", "FC Seoul", "Pohang Steelers"] },
  { name: "Qatar Stars League", country: "Qatar 🇶🇦", tier: 3, minOvr: 67, teams: ["Al-Sadd", "Al-Duhail", "Al-Rayyan", "Al-Gharafa"] },

  // Oceanía (1)
  { name: "A-League", country: "Australia 🇦🇺", tier: 4, minOvr: 62, teams: ["Sydney FC", "Melbourne City", "Melbourne Victory", "Brisbane Roar"] }
];

// Estado del Jugador y Juego
let player = {
  name: "",
  position: "",
  age: 17,
  ovr: 62,
  energy: 100,
  value: 250000,
  currentLeague: null,
  currentTeam: "",
  week: 1,
  year: 1
};

let currentOffer = null;

// Referencias del DOM
const creationScreen = document.getElementById('creation-screen');
const gameScreen = document.getElementById('game-screen');
const creationForm = document.getElementById('creation-form');
const transfersSection = document.getElementById('transfers-section');

// Inicialización del Juego
creationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  player.name = document.getElementById('player-name').value;
  player.position = document.getElementById('player-pos').value;
  
  // Iniciar en una liga humilde (Tier 4 o 3)
  const startingLeagues = LEAGUES_DATABASE.filter(l => l.tier >= 3);
  const randomLeague = startingLeagues[Math.floor(Math.random() * startingLeagues.length)];
  
  player.currentLeague = randomLeague;
  player.currentTeam = randomLeague.teams[Math.floor(Math.random() * randomLeague.teams.length)];

  creationScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');

  updateUI();
  logEvent(`¡Has firmado tu primer contrato profesional con el **${player.currentTeam}** de la **${player.currentLeague.name}**!`);
});

// Botones de Acción
document.getElementById('btn-play').addEventListener('click', playMatch);
document.getElementById('btn-train').addEventListener('click', trainPlayer);
document.getElementById('btn-rest').addEventListener('click', restPlayer);
document.getElementById('btn-accept-offer').addEventListener('click', acceptOffer);
document.getElementById('btn-reject-offer').addEventListener('click', rejectOffer);

// Lógica de Partido / Avanzar Semana
function playMatch() {
  if (player.energy < 20) {
    logEvent("⚠️ Estás demasiado agotado para jugar. Necesitas descansar.");
    return;
  }

  player.week++;
  if (player.week > 40) {
    player.week = 1;
    player.year++;
    player.age++;
    logEvent(`🎉 ¡Fin de temporada! Cumples ${player.age} años.`);
  }

  // Consumo de energía y cálculo de rendimiento
  player.energy = Math.max(0, player.energy - 20);
  
  const performance = Math.floor(Math.random() * 10) + 1;
  let statsMsg = "";

  if (player.position === "DEL" || player.position === "MCO") {
    const goals = performance > 7 ? (performance > 9 ? 2 : 1) : 0;
    const assists = performance === 7 || performance === 8 ? 1 : 0;
    statsMsg = `Goles: ${goals} | Asistencias: ${assists}`;
  } else {
    statsMsg = performance > 6 ? "Gran desempeño defensivo" : "Partido regular";
  }

  logEvent(`⚽ Semana ${player.week}: Partido jugado (Nota: ${performance}/10). ${statsMsg}.`);

  // Posibilidad de subir media por buen rendimiento
  if (performance >= 8 && Math.random() > 0.5) {
    player.ovr += 1;
    updateMarketValue();
    logEvent(`⭐ ¡Tu nivel ha mejorado! Nueva media (OVR): **${player.ovr}**`);
  }

  checkTransferOffers();
  updateUI();
}

// Lógica de Entrenamiento
function trainPlayer() {
  if (player.energy < 15) {
    logEvent("⚠️ No tienes suficiente energía para entrenar.");
    return;
  }

  player.energy -= 15;
  const gain = Math.random() > 0.4;

  if (gain) {
    player.ovr += 1;
    updateMarketValue();
    logEvent(`🏋️ ¡Buen entrenamiento! Tu OVR subió a **${player.ovr}**.`);
  } else {
    logEvent("🏋️ Entrenaste duro, pero no se reflejó en una mejora inmediata.");
  }

  updateUI();
}

// Lógica de Descanso
function restPlayer() {
  player.energy = Math.min(100, player.energy + 35);
  logEvent("💤 Te has tomado la semana para recuperar fuerzas (+35 Energía).");
  updateUI();
}

// Cálculo del Valor de Mercado
function updateMarketValue() {
  const baseValue = Math.pow(player.ovr - 55, 3) * 1200;
  player.value = Math.max(100000, baseValue);
}

// Sistema de Fichajes y Mercado
function checkTransferOffers() {
  // Probabilidad de recibir oferta según rendimiento y nivel de media
  if (Math.random() < 0.25 && !currentOffer) {
    // Filtrar ligas adecuadas según la Media (OVR)
    const validLeagues = LEAGUES_DATABASE.filter(l => 
      player.ovr >= (l.minOvr - 3) && l.name !== player.currentLeague.name
    );

    if (validLeagues.length > 0) {
      const targetLeague = validLeagues[Math.floor(Math.random() * validLeagues.length)];
      const targetTeam = targetLeague.teams[Math.floor(Math.random() * targetLeague.teams.length)];

      currentOffer = {
        league: targetLeague,
        team: targetTeam,
        value: Math.floor(player.value * (1 + Math.random() * 0.3))
      };

      document.getElementById('transfer-offer-details').innerHTML = `
        <p>El club <strong>${currentOffer.team}</strong> de la <strong>${currentOffer.league.name} (${currentOffer.league.country})</strong> ofrece contratarte.</p>
        <p>Valor de la operación: <strong>€${currentOffer.value.toLocaleString()}</strong></p>
      `;
      transfersSection.classList.remove('hidden');
      logEvent(`🚨 ¡El **${currentOffer.team}** ha presentado una oferta para ficharte!`);
    }
  }
}

function acceptOffer() {
  if (!currentOffer) return;

  player.currentLeague = currentOffer.league;
  player.currentTeam = currentOffer.team;
  
  logEvent(`🤝 ¡OFICIAL! Has fichado por el **${player.currentTeam}** de la **${player.currentLeague.name}**.`);
  
  currentOffer = null;
  transfersSection.classList.add('hidden');
  updateUI();
}

function rejectOffer() {
  logEvent(`❌ Rechazaste la oferta del **${currentOffer.team}**.`);
  currentOffer = null;
  transfersSection.classList.add('hidden');
}

// Helper para logs
function logEvent(msg) {
  const logBox = document.getElementById('event-log');
  const p = document.createElement('p');
  p.innerHTML = msg;
  logBox.prepend(p);
}

// Actualizar la interfaz gráfica
function updateUI() {
  document.getElementById('stat-name').innerText = player.name;
  document.getElementById('stat-age-pos').innerText = `${player.age} años / ${player.position}`;
  document.getElementById('stat-ovr').innerText = player.ovr;
  document.getElementById('stat-club').innerText = player.currentTeam;
  document.getElementById('stat-league').innerText = `${player.currentLeague.name} ${player.currentLeague.country}`;
  document.getElementById('stat-value').innerText = `€${player.value.toLocaleString()}`;
  document.getElementById('stat-energy').innerText = `${player.energy}%`;
  
  document.getElementById('week-counter').innerText = player.week;
  document.getElementById('year-counter').innerText = player.year;
}
