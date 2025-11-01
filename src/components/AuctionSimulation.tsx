import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Trophy, Clock, DollarSign } from 'lucide-react';

interface Player {
  id: number;
  name: string;
  specialty: string;
  basePrice: number;
  currentBid: number;
  highestBidder: string;
  skills: string[];
}

export function AuctionSimulation() {
  const [players] = useState<Player[]>([
    {
      id: 1,
      name: 'Emma Davis',
      specialty: 'Full Stack Developer',
      basePrice: 1000,
      currentBid: 1000,
      highestBidder: 'No bids yet',
      skills: ['React', 'Node.js', 'TypeScript'],
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      specialty: 'UI/UX Designer',
      basePrice: 800,
      currentBid: 1200,
      highestBidder: 'Team Alpha',
      skills: ['Figma', 'Design Systems', 'Animation'],
    },
    {
      id: 3,
      name: 'Priya Patel',
      specialty: 'Backend Specialist',
      basePrice: 900,
      currentBid: 1500,
      highestBidder: 'Team Phoenix',
      skills: ['Python', 'PostgreSQL', 'API Design'],
    },
    {
      id: 4,
      name: 'James Wilson',
      specialty: 'Frontend Expert',
      basePrice: 850,
      currentBid: 850,
      highestBidder: 'No bids yet',
      skills: ['Vue.js', 'CSS', 'Performance'],
    },
  ]);

  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);
  const [bidAmount, setBidAmount] = useState('');
  const [teamName, setTeamName] = useState('');
  const [timeLeft, setTimeLeft] = useState({ days: 2, hours: 23, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleBid = () => {
    if (!selectedPlayer) return;

    const bid = parseInt(bidAmount);
    if (!teamName.trim()) {
      alert('⚠️ Please enter your team name');
      return;
    }
    if (isNaN(bid) || bid <= selectedPlayer.currentBid) {
      alert(`⚠️ Bid must be higher than $${selectedPlayer.currentBid}`);
      return;
    }

    alert(`✅ Bid placed successfully! $${bid} by ${teamName}`);
    selectedPlayer.currentBid = bid;
    selectedPlayer.highestBidder = teamName;
    setSelectedPlayer(null);
    setBidAmount('');
  };

  return (
    <section id="auction" className="py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-white text-3xl font-semibold mb-4">Live Auction Simulation</h2>
          <p className="text-blue-100 max-w-2xl mx-auto text-lg">
            Place your bids on talented developers and build your dream team
          </p>
        </motion.div>

        {/* Countdown Timer */}
        <motion.div
          className="max-w-3xl mx-auto mb-12"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-lg">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Clock className="w-6 h-6 text-yellow-400" />
              <h3 className="text-white text-lg font-medium">Bidding Closes In</h3>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[
                { label: 'Days', value: timeLeft.days },
                { label: 'Hours', value: timeLeft.hours },
                { label: 'Minutes', value: timeLeft.minutes },
                { label: 'Seconds', value: timeLeft.seconds },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <div className="bg-white/20 rounded-lg p-4 mb-2">
                    <span className="text-white text-3xl font-bold">{item.value.toString().padStart(2, '0')}</span>
                  </div>
                  <span className="text-blue-200 text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Players Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {players.map((player, index) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 bg-white rounded-xl shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-semibold">{player.name[0]}</span>
                </div>
                {player.highestBidder !== 'No bids yet' && <Trophy className="w-5 h-5 text-yellow-500" />}
              </div>

              <h3 className="text-gray-900 font-semibold mb-1">{player.name}</h3>
              <p className="text-blue-600 text-sm mb-4">{player.specialty}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {player.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Base Price:</span>
                  <span className="text-gray-900">${player.basePrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-900">Current Bid:</span>
                  <span className="text-green-600 font-semibold">${player.currentBid}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{
                      width: `${((player.currentBid - player.basePrice) / player.basePrice) * 100 + 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="mb-4 p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Highest Bidder</p>
                <p className="text-sm text-gray-900">{player.highestBidder}</p>
              </div>

              <button
                onClick={() => setSelectedPlayer(player)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                <TrendingUp className="w-4 h-4" /> Place Bid
              </button>
            </motion.div>
          ))}
        </div>

        {/* Bid Modal */}
        <AnimatePresence>
          {selectedPlayer && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlayer(null)}
            >
              <motion.div
                className="bg-white rounded-xl p-8 max-w-md w-full shadow-lg"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-gray-900 text-lg font-semibold mb-2">Place Your Bid</h3>
                <p className="text-gray-600 mb-6">
                  {selectedPlayer.name} - {selectedPlayer.specialty}
                </p>

                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Team Name</label>
                    <input
                      type="text"
                      placeholder="Enter your team name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      Bid Amount (Current: ${selectedPlayer.currentBid})
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="number"
                        placeholder={`Minimum: $${selectedPlayer.currentBid + 1}`}
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-8 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedPlayer(null)}
                    className="flex-1 border border-gray-300 rounded-lg py-2 hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleBid}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2 transition-all"
                  >
                    Confirm Bid
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
