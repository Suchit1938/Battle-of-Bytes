import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, TrendingUp } from 'lucide-react';

interface Team {
  id: number;
  name: string;
  votes: number;
  color: string;
}

export function PollSection() {
  const [teams, setTeams] = useState<Team[]>([
    { id: 1, name: 'Team Alpha', votes: 0, color: 'from-blue-500 to-blue-600' },
    { id: 2, name: 'Team Phoenix', votes: 0, color: 'from-red-500 to-orange-600' },
    { id: 3, name: 'Team Quantum', votes: 0, color: 'from-purple-500 to-purple-600' },
    { id: 4, name: 'Team Nexus', votes: 0, color: 'from-green-500 to-emerald-600' },
    { id: 5, name: 'Team Velocity', votes: 0, color: 'from-yellow-500 to-yellow-600' },
    { id: 6, name: 'Team Zenith', votes: 0, color: 'from-pink-500 to-pink-600' },
  ]);

  const [hasVoted, setHasVoted] = useState(false);
  const [totalVotes, setTotalVotes] = useState(0);
  const [timeUntilReset, setTimeUntilReset] = useState({ hours: 23, minutes: 59, seconds: 59 });
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const savedVote = localStorage.getItem('hasVoted');
    if (savedVote) setHasVoted(true);

    const savedTeams = localStorage.getItem('pollTeams');
    if (savedTeams) {
      const parsedTeams = JSON.parse(savedTeams);
      setTeams(parsedTeams);
      setTotalVotes(parsedTeams.reduce((sum: number, team: Team) => sum + team.votes, 0));
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeUntilReset((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        else if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        else if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        else {
          setHasVoted(false);
          localStorage.removeItem('hasVoted');
          const resetTeams = teams.map(team => ({ ...team, votes: 0 }));
          setTeams(resetTeams);
          localStorage.setItem('pollTeams', JSON.stringify(resetTeams));
          setTotalVotes(0);
          setMessage('Poll has been reset for the new day!');
          return { hours: 23, minutes: 59, seconds: 59 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [teams]);

  const handleVote = (teamId: number) => {
    if (hasVoted) {
      setMessage('⚠️ You have already voted today!');
      return;
    }

    const updatedTeams = teams.map((team) =>
      team.id === teamId ? { ...team, votes: team.votes + 1 } : team
    );

    setTeams(updatedTeams);
    setTotalVotes(totalVotes + 1);
    setHasVoted(true);
    localStorage.setItem('hasVoted', 'true');
    localStorage.setItem('pollTeams', JSON.stringify(updatedTeams));

    const votedTeam = updatedTeams.find((t) => t.id === teamId);
    setMessage(`✅ Vote submitted for ${votedTeam?.name}!`);
  };

  const sortedTeams = [...teams].sort((a, b) => b.votes - a.votes);

  return (
    <section id="poll" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-blue-900 text-3xl font-bold mb-4">Vote for Your Favorite Team</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Cast your vote to predict which team will win the Battle of Bytes challenge!
          </p>
        </motion.div>

        {message && (
          <div className="max-w-3xl mx-auto mb-6 text-center bg-yellow-100 text-yellow-800 p-3 rounded-lg">
            {message}
          </div>
        )}

        <div className="max-w-4xl mx-auto">
          {/* Timer Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="p-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl mb-8 shadow-lg">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-purple-100 mb-1">Poll resets in:</p>
                  <p className="text-2xl font-mono">
                    {timeUntilReset.hours.toString().padStart(2, '0')}:
                    {timeUntilReset.minutes.toString().padStart(2, '0')}:
                    {timeUntilReset.seconds.toString().padStart(2, '0')}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-purple-100 mb-1">Total Votes</p>
                  <p className="text-2xl font-semibold">{totalVotes}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Teams */}
          <div className="grid md:grid-cols-2 gap-6">
            {sortedTeams.map((team, index) => {
              const percentage = totalVotes > 0 ? (team.votes / totalVotes) * 100 : 0;
              return (
                <motion.div
                  key={team.id}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="p-6 bg-white border border-blue-100 rounded-xl hover:shadow-xl transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {index === 0 && team.votes > 0 && (
                          <Trophy className="w-6 h-6 text-yellow-500" />
                        )}
                        <div>
                          <h3 className="text-gray-900 font-semibold">{team.name}</h3>
                          <p className="text-gray-600 text-sm">{team.votes} votes</p>
                        </div>
                      </div>
                      <div className={`w-12 h-12 bg-gradient-to-br ${team.color} rounded-lg`}></div>
                    </div>

                    {/* Progress bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Vote Share</span>
                        <span className="text-blue-600">{percentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className={`h-3 bg-gradient-to-r ${team.color} transition-all`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleVote(team.id)}
                      disabled={hasVoted}
                      className={`w-full py-2 rounded-lg font-medium flex justify-center items-center gap-2 transition-all ${
                        hasVoted
                          ? 'bg-gray-300 cursor-not-allowed text-gray-700'
                          : 'bg-gradient-to-r ' + team.color + ' text-white hover:opacity-90'
                      }`}
                    >
                      <TrendingUp className="w-4 h-4" />
                      {hasVoted ? 'Already Voted' : 'Vote for this Team'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {hasVoted && (
            <motion.div
              className="mt-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="p-6 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-green-800">
                  ✅ Thank you for voting! You can vote again after the poll resets.
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
