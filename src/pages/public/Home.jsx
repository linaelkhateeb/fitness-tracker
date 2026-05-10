import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Dumbbell, 
  Target, 
  TrendingUp, 
  Users, 
  Award, 
  Clock,
  Play,
  ArrowRight,
  Check,
  Star
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Dumbbell,
      title: 'Workout Tracking',
      description: 'Track your exercises, sets, reps, and progress with detailed analytics.',
      color: 'primary'
    },
    {
      icon: Target,
      title: 'Goal Management',
      description: 'Set and achieve your fitness goals with smart tracking and reminders.',
      color: 'accent'
    },
    {
      icon: TrendingUp,
      title: 'Progress Analytics',
      description: 'Visualize your progress with charts and insights to optimize your routine.',
      color: 'success'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Connect with fitness enthusiasts and share your journey.',
      color: 'warning'
    },
    {
      icon: Award,
      title: 'Achievements',
      description: 'Earn badges and rewards for reaching milestones and staying consistent.',
      color: 'info'
    },
    {
      icon: Clock,
      title: 'Smart Scheduling',
      description: 'Plan your workouts and meals with intelligent scheduling.',
      color: 'purple'
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Fitness Enthusiast',
      content: 'FitTrack completely transformed my fitness journey. The analytics and goal tracking keep me motivated every day!',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Mike Chen',
      role: 'Personal Trainer',
      content: 'I recommend FitTrack to all my clients. It\'s the most comprehensive fitness tracking app available.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face'
    },
    {
      name: 'Emily Davis',
      role: 'Marathon Runner',
      content: 'The progress tracking features are incredible. I can see exactly how I\'m improving week by week.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face'
    }
  ]

  const stats = [
    { number: '1M+', label: 'Active Users' },
    { number: '50M+', label: 'Workouts Tracked' },
    { number: '4.8', label: 'App Rating' },
    { number: '150+', label: 'Countries' }
  ]

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-accent-500/10"></div>
        <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-primary-500/5 to-accent-500/5"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Transform Your</span>
              <br />
              <span className="text-white">Fitness Journey</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Track workouts, monitor nutrition, set goals, and achieve your best self with FitTrack - 
              your personal fitness companion.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/signup" className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2">
                <span>Get Started Free</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/features" className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center space-x-2">
                <Play className="h-5 w-5" />
                <span>Learn More</span>
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything You Need to <span className="gradient-text">Succeed</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Powerful features designed to help you reach your fitness goals faster and stay motivated.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="stat-card group cursor-pointer"
                >
                  <div className={`p-4 rounded-xl bg-${feature.color}-500/10 w-fit mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-8 w-8 text-${feature.color}-400`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by <span className="gradient-text">Millions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See what our users have to say about their fitness transformation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="stat-card"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-500/10 to-accent-500/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Ready to Start Your <span className="gradient-text">Fitness Journey?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join millions of users who have transformed their lives with FitTrack.
            </p>
            <Link to="/signup" className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2">
              <span>Start Free Trial</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
