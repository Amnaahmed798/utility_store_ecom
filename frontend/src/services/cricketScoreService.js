// Cricket Score Service
// This service can be connected to a real cricket API (e.g., Cricket API, SportRadar, etc.)

const API_BASE_URL = 'https://api.cricket.com'; // Replace with actual API

// Mock data for demonstration (replace with actual API calls)
export const getLiveMatches = async () => {
  // In production, replace with actual API call:
  // const response = await fetch(`${API_BASE_URL}/live-matches`);
  // return await response.json();
  
  return [
    {
      id: 1,
      tournament: 'ipl',
      status: 'Live',
      team1: { name: 'Mumbai Indians', short: 'MI', score: '178/4', overs: '18.3', logo: '🔵' },
      team2: { name: 'Chennai Super Kings', short: 'CSK', score: '165/7', overs: '20.0', logo: '🟡' },
      venue: 'Wankhede Stadium, Mumbai',
      result: 'MI need 13 runs in 9 balls',
      isLive: true,
    },
    {
      id: 2,
      tournament: 'psl',
      status: 'Live',
      team1: { name: 'Karachi Kings', short: 'KK', score: '145/6', overs: '16.2', logo: '🔵' },
      team2: { name: 'Lahore Qalandars', short: 'LQ', score: '189/5', overs: '20.0', logo: '🟢' },
      venue: 'National Stadium, Karachi',
      result: 'KK need 45 runs in 22 balls',
      isLive: true,
    },
  ];
};

export const getMatchDetails = async (matchId) => {
  // In production, replace with actual API call:
  // const response = await fetch(`${API_BASE_URL}/matches/${matchId}`);
  // return await response.json();
  
  return {
    id: matchId,
    tournament: 'IPL 2026',
    status: 'Live',
    team1: { 
      name: 'Mumbai Indians', 
      short: 'MI', 
      score: '178/4', 
      overs: '18.3',
      logo: '🔵',
      batsmen: [
        { name: 'Rohit Sharma', runs: 65, balls: 42, fours: 6, sixes: 3 },
        { name: 'Ishan Kishan', runs: 48, balls: 35, fours: 5, sixes: 2 },
      ],
      bowlers: [],
    },
    team2: { 
      name: 'Chennai Super Kings', 
      short: 'CSK', 
      score: '165/7', 
      overs: '20.0',
      logo: '🟡',
      batsmen: [],
      bowlers: [
        { name: 'Deepak Chahar', overs: 4, runs: 35, wickets: 2 },
        { name: 'Ravindra Jadeja', overs: 4, runs: 28, wickets: 1 },
      ],
    },
    venue: 'Wankhede Stadium, Mumbai',
    result: 'MI need 13 runs in 9 balls',
    isLive: true,
  };
};

export const getPointsTable = async (tournament) => {
  // In production, replace with actual API call:
  // const response = await fetch(`${API_BASE_URL}/points-table/${tournament}`);
  // return await response.json();
  
  const tables = {
    ipl: [
      { team: 'Gujarat Titans', played: 10, won: 8, lost: 2, pts: 16, nrr: '+0.850' },
      { team: 'Rajasthan Royals', played: 10, won: 7, lost: 3, pts: 14, nrr: '+0.620' },
      { team: 'Mumbai Indians', played: 10, won: 6, lost: 4, pts: 12, nrr: '+0.450' },
      { team: 'Chennai Super Kings', played: 10, won: 5, lost: 5, pts: 10, nrr: '+0.120' },
      { team: 'RCB', played: 10, won: 4, lost: 6, pts: 8, nrr: '-0.230' },
    ],
    psl: [
      { team: 'Lahore Qalandars', played: 8, won: 6, lost: 2, pts: 12, nrr: '+0.750' },
      { team: 'Multan Sultans', played: 8, won: 5, lost: 3, pts: 10, nrr: '+0.480' },
      { team: 'Karachi Kings', played: 8, won: 4, lost: 4, pts: 8, nrr: '+0.120' },
      { team: 'Peshawar Zalmi', played: 8, won: 3, lost: 5, pts: 6, nrr: '-0.150' },
    ],
  };
  
  return tables[tournament] || [];
};

export const getUpcomingMatches = async () => {
  // In production, replace with actual API call
  
  return [
    {
      id: 3,
      tournament: 't20wc',
      status: 'Upcoming',
      team1: { name: 'India', short: 'IND', logo: '🇮🇳' },
      team2: { name: 'Pakistan', short: 'PAK', logo: '🇵🇰' },
      venue: 'Melbourne Cricket Ground',
      dateTime: 'Today, 7:30 PM IST',
      isLive: false,
    },
    {
      id: 4,
      tournament: 'ct',
      status: 'Upcoming',
      team1: { name: 'England', short: 'ENG', logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
      team2: { name: 'Australia', short: 'AUS', logo: '🇦🇺' },
      venue: 'Lord\'s, London',
      dateTime: 'Mar 15, 2026 - 3:00 PM IST',
      isLive: false,
    },
  ];
};

// Tournament list
export const tournaments = [
  { id: 'ipl', name: 'IPL 2026', icon: '🏏', color: 'from-blue-600 to-purple-600' },
  { id: 'psl', name: 'PSL 2026', icon: '🇵🇰', color: 'from-green-600 to-white' },
  { id: 't20wc', name: 'T20 World Cup', icon: '🌍', color: 'from-blue-500 to-indigo-600' },
  { id: 'odiwc', name: 'ODI World Cup', icon: '🏆', color: 'from-yellow-500 to-orange-500' },
  { id: 'ct', name: 'Champions Trophy', icon: '🥇', color: 'from-green-500 to-teal-500' },
  { id: 'bbl', name: 'BBL', icon: '🇦🇺', color: 'from-yellow-400 to-green-500' },
  { id: 'cpl', name: 'CPL', icon: '🇼🇮', color: 'from-red-500 to-yellow-500' },
  { id: 'sa20', name: 'SA20', icon: '🇿🇦', color: 'from-green-600 to-yellow-500' },
];
