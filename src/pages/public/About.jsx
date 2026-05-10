import React from 'react'
import { motion } from 'framer-motion'
import { 
  Users, 
  Target, 
  Award, 
  Heart,
  Dumbbell,
  TrendingUp,
  Shield,
  Globe
} from 'lucide-react'

const About = () => {
  const teamMembers = [
    {
      name: 'Alex Johnson',
      role: 'CEO & Founder',
      bio: 'Fitness enthusiast with 10+ years of experience in health tech',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Sarah Chen',
      role: 'Head of Product',
      bio: 'Passionate about creating intuitive user experiences',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Lead Developer',
      bio: 'Full-stack developer focused on scalable fitness solutions',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Emily Davis',
      role: 'Fitness Expert',
      bio: 'Certified personal trainer and nutrition specialist',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    }
  ]

  const values = [
    {
      icon: Heart,
      title: 'User-Centered',
      description: 'We prioritize your needs and create features that truly matter for your fitness journey.'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Your data is secure and private. We never share your personal information.'
    },
    {
      icon: TrendingUp,
      title: 'Continuous Improvement',
      description: 'We constantly evolve our platform based on user feedback and new research.'
    },
    {
      icon: Globe,
      title: 'Global Community',
      description: 'Connecting fitness enthusiasts worldwide to support each other\'s goals.'
    }
  ]

  const stats = [
    { number: '1M+', label: 'Active Users' },
    { number: '50M+', label: 'Workouts Tracked' },
    { number: '100+', label: 'Countries' },
    { number: '4.8★', label: 'App Rating' }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-500/10 to-accent-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">FitTrack</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              We're on a mission to make fitness tracking simple, effective, and enjoyable for everyone.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Mission</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              To empower individuals to achieve their fitness goals through intelligent tracking, 
              personalized insights, and a supportive community. We believe that everyone deserves 
              access to tools that make healthy living easier and more enjoyable.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-2xl font-semibold text-white mb-4">What We Do</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Dumbbell className="h-6 w-6 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-medium text-white mb-2">Smart Workout Tracking</h4>
                    <p className="text-gray-300">
                      Advanced algorithms track your exercises, calories, and progress automatically.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Target className="h-6 w-6 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-medium text-white mb-2">Goal Management</h4>
                    <p className="text-gray-300">
                      Set, track, and achieve your fitness goals with intelligent reminders.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <TrendingUp className="h-6 w-6 text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="text-lg font-medium text-white mb-2">Progress Analytics</h4>
                    <p className="text-gray-300">
                      Visualize your journey with detailed charts and actionable insights.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-2xl font-semibold text-white mb-4">Why Choose Us</h3>
              <div className="space-y-4">
                <div className="glass-card p-4">
                  <h4 className="text-lg font-medium text-primary-400 mb-2">No Hidden Fees</h4>
                  <p className="text-gray-300 text-sm">
                    Premium features available to everyone, no subscriptions required.
                  </p>
                </div>
                <div className="glass-card p-4">
                  <h4 className="text-lg font-medium text-primary-400 mb-2">Privacy Focused</h4>
                  <p className="text-gray-300 text-sm">
                    Your data stays yours. We never sell or share your personal information.
                  </p>
                </div>
                <div className="glass-card p-4">
                  <h4 className="text-lg font-medium text-primary-400 mb-2">24/7 Support</h4>
                  <p className="text-gray-300 text-sm">
                    Get help whenever you need it from our dedicated support team.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our <span className="gradient-text">Values</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="stat-card text-center"
                >
                  <div className="p-4 rounded-full bg-primary-500/10 w-fit mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-gray-300 text-sm">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              The passionate people behind FitTrack
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-primary-500/20"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                <p className="text-primary-400 font-medium mb-3">{member.role}</p>
                <p className="text-gray-300 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
