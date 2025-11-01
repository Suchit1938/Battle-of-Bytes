import { motion } from 'motion/react';
import { Gavel, Target, Users, Award } from 'lucide-react';

export function AboutSection() {
  const team = {
    coordinators: [
      { name: 'Alex Thompson', role: 'Lead Event Coordinator' },
      { name: 'Sarah Chen', role: 'Technical Coordinator' },
    ],
    facultyCoordinator: { name: 'Dr. Michael Roberts', role: 'Faculty Coordinator' },
    specialFaculty: [
      { name: 'Prof. Emily Johnson', role: 'Web Development Mentor' },
      { name: 'Prof. David Kumar', role: 'Technical Advisor' },
    ],
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  // Inline Card component (replaces ./ui/card)
  const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
    <div
      className={`rounded-2xl border shadow-sm hover:shadow-md transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-blue-900 mb-4 text-3xl font-bold">About the Event</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Battle of Bytes is an innovative web development auction where teams compete for the best
            developers and resources to build exceptional web applications within 24 hours.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Gavel className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-blue-900 mb-3 text-xl font-semibold">English Auction Format</h3>
              <p className="text-gray-600">
                Traditional ascending-bid auction where participants openly bid against each other,
                with each subsequent bid required to be higher than the previous.
              </p>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white border-yellow-100">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-yellow-600" />
              </div>
              <h3 className="text-blue-900 mb-3 text-xl font-semibold">The Purpose</h3>
              <p className="text-gray-600">
                To create balanced, competitive teams by auctioning skilled developers, designers, and
                resources. The goal is to foster collaboration and strategic team building.
              </p>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white border-purple-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-blue-900 mb-3 text-xl font-semibold">The Participants</h3>
              <p className="text-gray-600">
                <strong>Bidders:</strong> Team captains from 8 competing squads.
                <br />
                <strong>Auctioneer:</strong> Prof. Rachel Martinez, ensuring fair play.
                <br />
                <strong>Players:</strong> 40+ talented developers.
              </p>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-6 h-full bg-white border-green-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-blue-900 mb-3 text-xl font-semibold">The Challenge</h3>
              <p className="text-gray-600">
                Teams have 24 hours to build a fully functional web application. Judged on creativity,
                functionality, design, and code quality.
              </p>
            </Card>
          </motion.div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-8 bg-white border-blue-100">
            <h3 className="text-blue-900 mb-8 text-center text-2xl font-semibold">Event Team</h3>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h4 className="text-blue-700 mb-4 font-semibold">Event Coordinators</h4>
                {team.coordinators.map((coordinator, index) => (
                  <div key={index} className="mb-3">
                    <p className="text-gray-900 font-medium">{coordinator.name}</p>
                    <p className="text-gray-600 text-sm">{coordinator.role}</p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="text-blue-700 mb-4 font-semibold">Faculty Coordinator</h4>
                <div className="mb-3">
                  <p className="text-gray-900 font-medium">{team.facultyCoordinator.name}</p>
                  <p className="text-gray-600 text-sm">{team.facultyCoordinator.role}</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-blue-700 mb-4 font-semibold">Special Faculty Members</h4>
              <div className="grid md:grid-cols-2 gap-4">
                {team.specialFaculty.map((faculty, index) => (
                  <div key={index} className="mb-3">
                    <p className="text-gray-900 font-medium">{faculty.name}</p>
                    <p className="text-gray-600 text-sm">{faculty.role}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
