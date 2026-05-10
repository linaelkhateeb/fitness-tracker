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
  Shield,
  Smartphone,
  BarChart3,
  Heart,
  Zap,
  CheckCircle,
  ArrowRight
} from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: Dumbbell,
      title: 'Workout Tracking',
      description: 'Track every aspect of your workouts with detailed logging, exercise libraries, and progress monitoring.',
      color: 'primary',
      features: [
        'Exercise database with 500+ exercises',
        'Custom workout creation',
        'Set, rep, and weight tracking',
        'Rest timer integration',
        'Workout history and analytics'
      ]
    },
    {
      icon: Target,
      title: 'Nutrition Tracking',
      description: 'Monitor your calorie intake and macronutrients with our comprehensive food database.',
      color: 'accent',
      features: [
        '100,000+ food database',
        'Barcode scanning',
        'Meal planning',
        'Recipe calculator',
        'Water intake tracking'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Goal Management',
      description: 'Set SMART goals and track your progress with intelligent reminders and milestones.',
      color: 'success',
      features: [
        'Custom goal creation',
        'Progress visualization',
        'Milestone celebrations',
        'Smart reminders',
        'Goal templates'
      ]
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Get detailed insights into your fitness journey with advanced analytics and reporting.',
      color: 'warning',
      features: [
        'Progress charts and graphs',
        'Performance trends',
        'Body composition tracking',
        'Exportable reports',
        'Comparative analysis'
      ]
    },
    {
      icon: Users,
      title: 'Community Features',
      description: 'Connect with fitness enthusiasts and share your journey with a supportive community.',
      color: 'info',
      features: [
        'Social feed',
        'Workout challenges',
        'Group activities',
        'Achievement sharing',
        'Expert advice'
      ]
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Your data is protected with enterprise-grade security and privacy controls.',
      color: 'purple',
      features: [
        'End-to-end encryption',
        'Data export tools',
        'Privacy controls',
        'GDPR compliant',
        'Secure authentication'
      ]
    }
  ]

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      features: [
        'Basic workout tracking',
        'Limited nutrition logging',
        '3 active goals',
        'Basic analytics',
        'Community access'
      ],
      highlighted: false,
      cta: 'Get Started'
    },
    {
      name: 'Pro',
      price: '$9.99',
      period: '/month',
      features: [
        'Unlimited workout tracking',
        'Full nutrition database',
        'Unlimited goals',
        'Advanced analytics',
        'Priority support',
        'Custom reports',
        'No ads'
      ],
      highlighted: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Team',
      price: '$19.99',
      period: '/month',
      features: [
        'Everything in Pro',
        'Up to 10 team members',
        'Team challenges',
        'Admin dashboard',
        'Bulk data export',
        'Custom branding',
        'API access'
      ],
      highlighted: false,
      cta: 'Contact Sales'
    }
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
              Features That <span className="gradient-text">Empower</span> Your Fitness
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              Everything you need to track, analyze, and achieve your fitness goals
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Discover the tools that will transform your fitness journey
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="stat-card group"
                >
                  <div className={`p-4 rounded-xl bg-${feature.color}-500/10 w-fit mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`h-8 w-8 text-${feature.color}-400`} />
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-primary-400 transition-colors duration-200">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6">
                    {feature.description}
                  </p>
                  
                  <ul className="space-y-3">
                    {feature.features.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              More <span className="gradient-text">Great Features</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Small details that make a big difference
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Smartphone, title: 'Mobile Apps', description: 'iOS and Android apps for on-the-go tracking' },
              { icon: Clock, title: 'Auto Backup', description: 'Your data is automatically backed up securely' },
              { icon: Heart, title: 'Health Integration', description: 'Sync with Apple Health and Google Fit' },
              { icon: Zap, title: 'Offline Mode', description: 'Track workouts even without internet connection' }
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="stat-card text-center"
                >
                  <div className="p-3 rounded-full bg-primary-500/10 w-fit mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Choose the plan that fits your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className={`stat-card relative ${
                  plan.highlighted ? 'border-2 border-primary-500' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold gradient-text">{plan.price}</span>
                    <span className="text-gray-400 ml-1">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link
                  to={plan.name === 'Free' ? '/signup' : '/signup'}
                  className={`w-full text-center py-3 rounded-lg font-medium transition-all duration-200 ${
                    plan.highlighted
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  {plan.cta}
                </Link>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your <span className="gradient-text">Fitness Journey?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join millions of users who have already achieved their goals with FitTrack
            </p>
            <Link
              to="/signup"
              className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Features
