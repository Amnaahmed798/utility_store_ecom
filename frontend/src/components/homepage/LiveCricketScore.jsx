import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiRefreshCw, FiAward, FiMapPin, FiChevronRight, FiActivity, FiTrendingUp, FiUsers, FiStar } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

// Tournament Data
const tournaments = [
  { id: 'ipl', name: 'IPL', fullName: 'Indian Premier League', icon: '🏏', color: 'from-blue-600 to-purple-600', accent: '#3B82F6' },
  { id: 'psl', name: 'PSL', fullName: 'Pakistan Super League', icon: '🇵🇰', color: 'from-green-500 to-emerald-600', accent: '#10B981' },
  { id: 't20wc', name: 'T20 WC', fullName: 'T20 World Cup', icon: '🌍', color: 'from-indigo-500 to-blue-600', accent: '#6366F1' },
  { id: 'odiwc', name: 'ODI WC', fullName: 'ODI World Cup', icon: '🏆', color: 'from-amber-500 to-orange-600', accent: '#F59E0B' },
  { id: 'ct', name: 'CT', fullName: 'Champions Trophy', icon: '🥇', color: 'from-emerald-500 to-teal-600', accent: '#14B8A6' },
  { id: 'bbl', name: 'BBL', fullName: 'Big Bash League', icon: '🇦🇺', color: 'from-yellow-500 to-green-600', accent: '#EAB308' },
];

// Team Data with Logos and Colors
const teams = {
  MI: { name: 'Mumbai Indians', color: '#004BA0', gradient: 'from-blue-700 to-blue-900' },
  CSK: { name: 'Chennai Super Kings', color: '#FFFF3C', gradient: 'from-yellow-400 to-yellow-600' },
  RCB: { name: 'Royal Challengers', color: '#EC1C24', gradient: 'from-red-600 to-red-800' },
  KKR: { name: 'Kolkata Knight Riders', color: '#3A225D', gradient: 'from-purple-800 to-purple-950' },
  GT: { name: 'Gujarat Titans', color: '#1C2E4A', gradient: 'from-slate-700 to-slate-900' },
  RR: { name: 'Rajasthan Royals', color: '#EA1A85', gradient: 'from-pink-600 to-pink-800' },
  KK: { name: 'Karachi Kings', color: '#00A8E1', gradient: 'from-cyan-500 to-cyan-700' },
  LQ: { name: 'Lahore Qalandars', color: '#00A651', gradient: 'from-green-600 to-green-800' },
  MS: { name: 'Multan Sultans', color: '#FFD700', gradient: 'from-yellow-500 to-yellow-700' },
  PZ: { name: 'Peshawar Zalmi', color: '#FFD700', gradient: 'from-yellow-400 to-yellow-600' },
  IND: { name: 'India', color: '#0066CC', gradient: 'from-blue-600 to-blue-800' },
  PAK: { name: 'Pakistan', color: '#00A651', gradient: 'from-green-600 to-green-800' },
  ENG: { name: 'England', color: '#002D62', gradient: 'from-blue-800 to-blue-950' },
  AUS: { name: 'Australia', color: '#FFD700', gradient: 'from-yellow-500 to-yellow-700' },
};

// Live Matches Data
const liveMatchesData = [
  {
    id: 1,
    tournament: 'ipl',
    status: 'Live',
    team1: { short: 'MI', score: 178, wickets: 4, overs: 18.3, runRate: 9.65 },
    team2: { short: 'CSK', score: 165, wickets: 7, overs: 20, runRate: 8.25 },
    venue: 'Wankhede Stadium, Mumbai',
    result: 'MI need 13 runs in 9 balls',
    isLive: true,
    toss: 'CSK won the toss and elected to bat',
  },
  {
    id: 2,
    tournament: 'psl',
    status: 'Live',
    team1: { short: 'KK', score: 145, wickets: 6, overs: 16.2, runRate: 8.88 },
    team2: { short: 'LQ', score: 189, wickets: 5, overs: 20, runRate: 9.45 },
    venue: 'National Stadium, Karachi',
    result: 'KK need 45 runs in 22 balls',
    isLive: true,
    toss: 'LQ won the toss and elected to bat',
  },
  {
    id: 3,
    tournament: 'ipl',
    status: 'Live',
    team1: { short: 'RCB', score: 92, wickets: 2, overs: 11.4, runRate: 7.89 },
    team2: { short: 'KKR', score: 156, wickets: 8, overs: 20, runRate: 7.80 },
    venue: 'Chinnaswamy, Bangalore',
    result: 'RCB need 65 runs in 50 balls',
    isLive: true,
    toss: 'KKR won the toss and elected to bat',
  },
  {
    id: 4,
    tournament: 't20wc',
    status: 'Upcoming',
    team1: { short: 'IND' },
    team2: { short: 'PAK' },
    venue: 'Melbourne Cricket Ground',
    result: 'Today, 7:30 PM IST',
    isLive: false,
  },
  {
    id: 5,
    tournament: 'ct',
    status: 'Upcoming',
    team1: { short: 'ENG' },
    team2: { short: 'AUS' },
    venue: "Lord's, London",
    result: 'Mar 15, 2026 - 3:00 PM IST',
    isLive: false,
  },
];

// Points Table Data
const pointsTableData = {
  ipl: [
    { team: 'Gujarat Titans', short: 'GT', played: 10, won: 8, lost: 2, pts: 16, nrr: '+0.850', form: ['W', 'W', 'W', 'L', 'W'] },
    { team: 'Rajasthan Royals', short: 'RR', played: 10, won: 7, lost: 3, pts: 14, nrr: '+0.620', form: ['W', 'W', 'L', 'W', 'W'] },
    { team: 'Mumbai Indians', short: 'MI', played: 10, won: 6, lost: 4, pts: 12, nrr: '+0.450', form: ['W', 'L', 'W', 'W', 'L'] },
    { team: 'Chennai Super Kings', short: 'CSK', played: 10, won: 5, lost: 5, pts: 10, nrr: '+0.120', form: ['L', 'W', 'L', 'W', 'L'] },
    { team: 'Royal Challengers', short: 'RCB', played: 10, won: 4, lost: 6, pts: 8, nrr: '-0.230', form: ['L', 'L', 'W', 'L', 'W'] },
  ],
  psl: [
    { team: 'Lahore Qalandars', short: 'LQ', played: 8, won: 6, lost: 2, pts: 12, nrr: '+0.750', form: ['W', 'W', 'W', 'L', 'W'] },
    { team: 'Multan Sultans', short: 'MS', played: 8, won: 5, lost: 3, pts: 10, nrr: '+0.480', form: ['W', 'L', 'W', 'W', 'L'] },
    { team: 'Karachi Kings', short: 'KK', played: 8, won: 4, lost: 4, pts: 8, nrr: '+0.120', form: ['L', 'W', 'L', 'W', 'L'] },
    { team: 'Peshawar Zalmi', short: 'PZ', played: 8, won: 3, lost: 5, pts: 6, nrr: '-0.150', form: ['L', 'L', 'W', 'L', 'L'] },
  ],
};

// Top Performers
const topPerformers = {
  ipl: {
    runs: [
      { name: 'Virat Kohli', team: 'RCB', runs: 628, avg: 62.8, sr: 142.5 },
      { name: 'Rohit Sharma', team: 'MI', runs: 542, avg: 54.2, sr: 138.2 },
      { name: 'Shubman Gill', team: 'GT', runs: 518, avg: 57.5, sr: 135.8 },
    ],
    wickets: [
      { name: 'Rashid Khan', team: 'GT', wickets: 24, avg: 18.5, eco: 7.2 },
      { name: 'Jasprit Bumrah', team: 'MI', wickets: 22, avg: 19.8, eco: 6.8 },
      { name: 'Yuzvendra Chahal', team: 'RR', wickets: 20, avg: 21.2, eco: 7.5 },
    ],
  },
};

const LiveCricketScore = () => {
  const navigate = useNavigate();
  const [selectedTournament, setSelectedTournament] = useState('ipl');
  const [liveMatches, setLiveMatches] = useState(liveMatchesData);
  const [activeTab, setActiveTab] = useState('live');
  const [performerTab, setPerformerTab] = useState('runs');
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const filteredMatches = selectedTournament === 'all' 
    ? liveMatches 
    : liveMatches.filter(match => match.tournament === selectedTournament);

  const liveMatchesCount = liveMatches.filter(m => m.isLive).length;

  // Simulate live score updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMatches(prev => prev.map(match => {
        if (match.isLive && match.status === 'Live' && match.team1.score) {
          const randomRuns = Math.floor(Math.random() * 3);
          const randomBall = Math.random() > 0.7;
          if (randomBall) {
            const newOver = Math.floor(match.team1.overs * 10 + 1) / 10;
            return {
              ...match,
              team1: { 
                ...match.team1, 
                score: match.team1.score + randomRuns,
                overs: newOver > 20 ? 20 : newOver,
                runRate: ((match.team1.score + randomRuns) / newOver).toFixed(2)
              }
            };
          }
        }
        return match;
      }));
      setLastUpdate(new Date());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const getTournament = (id) => tournaments.find(t => t.id === id) || tournaments[0];
  const getTeam = (short) => teams[short] || { name: short, color: '#666', gradient: 'from-gray-600 to-gray-800' };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"></div>
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <motion.div 
              className="relative"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-green-400 via-emerald-500 to-green-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-green-500/50 border-4 border-green-400/30">
                <span className="text-5xl">🏏</span>
              </div>
              <motion.div 
                className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border-4 border-slate-950"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="text-white text-xs font-black">L</span>
              </motion.div>
            </motion.div>
            <div className="text-left">
              <h2 className="text-5xl font-black text-white tracking-tight leading-tight">
                LIVE CRICKET
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-green-400 font-bold text-sm uppercase tracking-wider">
                  {liveMatchesCount} Matches Live • Last updated: {lastUpdate.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { label: 'Live Matches', value: liveMatchesCount, icon: '🔴', color: 'from-red-500 to-red-600' },
              { label: 'Tournaments', value: tournaments.length, icon: '🏆', color: 'from-amber-500 to-orange-600' },
              { label: 'Teams', value: '14+', icon: '👥', color: 'from-blue-500 to-indigo-600' },
              { label: 'Updates/sec', value: '2s', icon: '⚡', color: 'from-green-500 to-emerald-600' },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all hover:scale-105"
              >
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-2xl font-black text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-3 mb-8"
        >
          {[
            { id: 'live', label: 'Live Scores', icon: FiActivity, gradient: 'from-green-500 to-emerald-500' },
            { id: 'points', label: 'Points Table', icon: FiAward, gradient: 'from-amber-500 to-orange-500' },
            { id: 'stats', label: 'Top Stats', icon: FiTrendingUp, gradient: 'from-blue-500 to-indigo-500' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`group px-6 py-4 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? `bg-gradient-to-r ${tab.gradient} text-white shadow-xl shadow-${tab.id === 'live' ? 'green' : tab.id === 'points' ? 'amber' : 'blue'}-500/30 scale-105`
                  : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-105'
              }`}
            >
              <tab.icon size={20} className={activeTab === tab.id ? 'animate-pulse' : ''} />
              {tab.label}
            </button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === 'live' ? (
            <motion.div
              key="live"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
            >
              {/* Tournament Filter */}
              <div className="flex gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar justify-center flex-wrap">
                <button
                  onClick={() => setSelectedTournament('all')}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
                    selectedTournament === 'all'
                      ? 'bg-white text-purple-900 shadow-xl scale-105'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-105'
                  }`}
                >
                  📊 All Tournaments
                </button>
                {tournaments.map((tournament) => (
                  <button
                    key={tournament.id}
                    onClick={() => setSelectedTournament(tournament.id)}
                    className={`px-5 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap transition-all ${
                      selectedTournament === tournament.id
                        ? `bg-gradient-to-r ${tournament.color} text-white shadow-xl scale-105 ring-2 ring-white/30`
                        : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:scale-105'
                    }`}
                  >
                    {tournament.icon} {tournament.name}
                  </button>
                ))}
              </div>

              {/* Match Cards */}
              <div className="grid gap-4">
                {filteredMatches.map((match, index) => {
                  const tournament = getTournament(match.tournament);
                  const team1Data = getTeam(match.team1.short);
                  const team2Data = getTeam(match.team2.short);
                  
                  return (
                    <motion.div
                      key={match.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => navigate(`/match/${match.id}`)}
                      className="group cursor-pointer"
                    >
                      <div className={`relative rounded-3xl overflow-hidden ${
                        match.isLive 
                          ? 'bg-gradient-to-r from-green-900/60 via-emerald-900/60 to-green-900/60 border border-green-500/40' 
                          : 'bg-gradient-to-r from-slate-800/60 to-slate-700/60 border border-slate-600/40'
                      } backdrop-blur-xl hover:border-green-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/20`}>
                        
                        {/* Tournament Header */}
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tournament.color}"></div>
                        
                        <div className="p-6">
                          {/* Top Bar */}
                          <div className="flex justify-between items-center mb-6">
                            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-white bg-gradient-to-r ${tournament.color} shadow-lg`}>
                              {tournament.icon} {tournament.fullName}
                            </span>
                            {match.isLive && (
                              <motion.span 
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-red-500 text-white shadow-lg shadow-red-500/40"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                              >
                                <span className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></span>
                                🔴 LIVE
                              </motion.span>
                            )}
                          </div>

                          {/* Teams & Scores */}
                          <div className="grid md:grid-cols-2 gap-6 mb-6">
                            {/* Team 1 */}
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${team1Data.gradient} flex items-center justify-center text-white font-black text-xl shadow-xl border-2 border-white/20`}>
                                  {match.team1.short}
                                </div>
                                <div>
                                  <p className="font-bold text-white text-lg">{team1Data.name}</p>
                                  {match.team1.score ? (
                                    <p className="text-gray-400 text-sm">{match.team1.overs} overs • CRR: {match.team1.runRate}</p>
                                  ) : (
                                    <p className="text-gray-500 text-sm">vs</p>
                                  )}
                                </div>
                              </div>
                              {match.team1.score ? (
                                <div className="text-right">
                                  <p className="font-black text-4xl text-white">
                                    {match.team1.score}<span className="text-red-400">/{match.team1.wickets}</span>
                                  </p>
                                </div>
                              ) : null}
                            </div>

                            {/* Team 2 */}
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${team2Data.gradient} flex items-center justify-center text-white font-black text-xl shadow-xl border-2 border-white/20`}>
                                  {match.team2.short}
                                </div>
                                <div>
                                  <p className="font-bold text-white text-lg">{team2Data.name}</p>
                                  {match.team2.score ? (
                                    <p className="text-gray-400 text-sm">{match.team2.overs} overs • CRR: {match.team2.runRate}</p>
                                  ) : (
                                    <p className="text-gray-500 text-sm">-</p>
                                  )}
                                </div>
                              </div>
                              {match.team2.score ? (
                                <div className="text-right">
                                  <p className="font-black text-4xl text-white">
                                    {match.team2.score}<span className="text-red-400">/{match.team2.wickets}</span>
                                  </p>
                                </div>
                              ) : null}
                            </div>
                          </div>

                          {/* Match Status Bar */}
                          <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                              <div className="flex items-center gap-4 text-sm">
                                <span className="flex items-center gap-2 text-gray-400">
                                  <FiMapPin size={16} className="text-green-400" />
                                  {match.venue}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <p className={`font-bold text-sm ${match.isLive ? 'text-green-400' : 'text-blue-400'}`}>
                                  {match.result}
                                </p>
                                <FiChevronRight className="text-gray-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
                              </div>
                            </div>
                          </div>

                          {/* Toss Info */}
                          {match.toss && (
                            <div className="mt-3 text-xs text-gray-500 text-center">
                              🪙 {match.toss}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : activeTab === 'points' ? (
            <motion.div
              key="points"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              {/* Points Table */}
              <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden">
                {/* Tournament Selector */}
                <div className="flex gap-3 p-6 border-b border-white/10 overflow-x-auto">
                  {['ipl', 'psl'].map((tourId) => {
                    const tour = getTournament(tourId);
                    return (
                      <button
                        key={tourId}
                        onClick={() => setSelectedTournament(tourId)}
                        className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                          selectedTournament === tourId
                            ? `bg-gradient-to-r ${tour.color} text-white shadow-xl ring-2 ring-white/30`
                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                        }`}
                      >
                        {tour.icon} {tour.name}
                      </button>
                    );
                  })}
                </div>

                {/* Table Header */}
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gradient-to-r from-white/10 to-white/5">
                        <th className="text-left py-4 px-4 text-gray-400 font-semibold text-sm">Pos</th>
                        <th className="text-left py-4 px-4 text-gray-400 font-semibold text-sm">Team</th>
                        <th className="text-center py-4 px-3 text-gray-400 font-semibold text-sm">P</th>
                        <th className="text-center py-4 px-3 text-gray-400 font-semibold text-sm">W</th>
                        <th className="text-center py-4 px-3 text-gray-400 font-semibold text-sm">L</th>
                        <th className="text-center py-4 px-3 text-gray-400 font-semibold text-sm">Pts</th>
                        <th className="text-center py-4 px-3 text-gray-400 font-semibold text-sm">NRR</th>
                        <th className="text-center py-4 px-4 text-gray-400 font-semibold text-sm">Form</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pointsTableData[selectedTournament]?.map((team, idx) => (
                        <tr 
                          key={idx} 
                          className="border-t border-white/10 hover:bg-white/5 transition-all group"
                        >
                          <td className="py-4 px-4">
                            <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                              idx === 0 ? 'bg-amber-500 text-white' :
                              idx === 1 ? 'bg-gray-400 text-white' :
                              idx === 2 ? 'bg-orange-600 text-white' :
                              'bg-white/10 text-gray-400'
                            }`}>
                              {idx + 1}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getTeam(team.short).gradient} flex items-center justify-center text-white font-black text-sm shadow-lg`}>
                                {team.short}
                              </div>
                              <span className="text-white font-semibold">{team.team}</span>
                            </div>
                          </td>
                          <td className="text-center text-gray-300">{team.played}</td>
                          <td className="text-center">
                            <span className="inline-block w-8 py-1 bg-green-500/20 text-green-400 font-bold rounded-full text-sm">{team.won}</span>
                          </td>
                          <td className="text-center">
                            <span className="inline-block w-8 py-1 bg-red-500/20 text-red-400 font-bold rounded-full text-sm">{team.lost}</span>
                          </td>
                          <td className="text-center">
                            <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold rounded-full text-sm shadow-lg shadow-amber-500/30">
                              {team.pts}
                            </span>
                          </td>
                          <td className="text-center text-gray-400 font-mono text-sm">{team.nrr}</td>
                          <td className="text-center">
                            <div className="flex justify-center gap-1">
                              {team.form.map((result, i) => (
                                <span 
                                  key={i}
                                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                                    result === 'W' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                                  }`}
                                >
                                  {result}
                                </span>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="stats"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              {/* Top Stats */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Most Runs */}
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden">
                  <div className="p-6 border-b border-white/10">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <FiStar className="text-amber-400" />
                        Most Runs
                      </h3>
                      <div className="flex gap-2">
                        {['runs', 'wickets'].map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setPerformerTab(tab)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                              performerTab === tab
                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white'
                                : 'bg-white/10 text-gray-300 hover:bg-white/20'
                            }`}
                          >
                            {tab.toUpperCase()}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    {topPerformers.ipl[performerTab].map((player, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all">
                        <div className="flex items-center gap-4">
                          <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            idx === 0 ? 'bg-amber-500 text-white' :
                            idx === 1 ? 'bg-gray-400 text-white' :
                            'bg-orange-600 text-white'
                          }`}>
                            {idx + 1}
                          </span>
                          <div>
                            <p className="font-bold text-white">{player.name}</p>
                            <p className="text-xs text-gray-400">{player.team}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-black text-white">
                            {performerTab === 'runs' ? player.runs : player.wickets}
                          </p>
                          <p className="text-xs text-gray-400">
                            {performerTab === 'runs' ? `Avg: ${player.avg} • SR: ${player.sr}` : `Avg: ${player.avg} • Eco: ${player.eco}`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Facts */}
                <div className="bg-gradient-to-br from-purple-900/50 to-indigo-900/50 backdrop-blur-xl rounded-3xl border border-purple-500/30 p-6">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <FiActivity className="text-purple-400" />
                    Tournament Facts
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Total Matches', value: '56', icon: '🏏' },
                      { label: 'Total Runs', value: '8,542', icon: '📊' },
                      { label: 'Total Wickets', value: '423', icon: '🎯' },
                      { label: 'Highest Score', value: '234/5', icon: '🔥' },
                      { label: 'Best Bowling', value: '5/18', icon: '⭐' },
                      { label: 'Sixes Hit', value: '892', icon: '💥' },
                    ].map((fact, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{fact.icon}</span>
                          <span className="text-gray-300">{fact.label}</span>
                        </div>
                        <span className="text-2xl font-black text-white">{fact.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => navigate('/cricket-scores')}
            className="group inline-flex items-center gap-3 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 hover:from-green-500 hover:via-emerald-500 hover:to-green-500 text-white px-10 py-5 rounded-full font-bold text-lg transition-all hover:scale-105 shadow-2xl shadow-green-500/40 bg-[length:200%_100%] animate-gradient"
          >
            View All Matches & Detailed Scores
            <FiChevronRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </motion.div>

        {/* WhatsApp Float */}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full shadow-2xl shadow-green-500/40 hover:scale-110 transition-all flex items-center gap-2 group"
        >
          <FaWhatsapp size={28} className="text-white" />
          <span className="max-w-0 group-hover:max-w-xs transition-all duration-300 overflow-hidden whitespace-nowrap font-bold text-white">Get Score Updates</span>
        </a>
      </div>

      <style jsx>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default LiveCricketScore;
