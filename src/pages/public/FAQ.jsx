import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Search,
  Dumbbell,
  Target,
  Users,
  Shield,
  Smartphone
} from 'lucide-react'

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [openItems, setOpenItems] = useState(new Set())

  const faqCategories = [
    {
      name: 'Getting Started',
      icon: Dumbbell,
      color: 'primary',
      questions: [
        {
          question: 'How do I create an account?',
          answer: 'Click on the "Sign Up" button in the top navigation. Fill in your email, create a password, and follow the simple registration process. It only takes a minute!'
        },
        {
          question: 'Is FitTrack free to use?',
          answer: 'Yes! We offer a free tier with basic features including workout tracking, basic nutrition logging, and goal setting. Premium features are available with our Pro plan.'
        },
        {
          question: 'What devices are supported?',
          answer: 'FitTrack is available on iOS, Android, and web. You can sync your data across all devices for seamless tracking.'
        },
        {
          question: 'How do I track my first workout?',
          answer: 'After signing in, go to the "Workouts" section and click "Add Workout". Select your exercises, enter sets/reps/weights, and save. Your workout will be automatically tracked!'
        }
      ]
    },
    {
      name: 'Workouts & Training',
      icon: Target,
      color: 'accent',
      questions: [
        {
          question: 'How accurate is the calorie burn calculation?',
          answer: 'Our calorie calculations use proven formulas based on your weight, exercise type, duration, and intensity. While estimates, they\'re typically within 10% of actual burn.'
        },
        {
          question: 'Can I create custom workouts?',
          answer: 'Absolutely! You can create custom workouts by combining exercises from our library or adding your own. Save them as templates for quick access.'
        },
        {
          question: 'What\'s the difference between cardio and strength training?',
          answer: 'Cardio focuses on cardiovascular endurance (running, cycling), while strength training builds muscle through resistance exercises. Both are important for overall fitness.'
        },
        {
          question: 'How often should I work out?',
          answer: 'For most people, 3-5 workouts per week is ideal. Start with 3 days and gradually increase as you build fitness. Always include rest days for recovery.'
        }
      ]
    },
    {
      name: 'Nutrition & Diet',
      icon: Target,
      color: 'success',
      questions: [
        {
          question: 'How do I log my meals?',
          answer: 'Go to the "Nutrition" section and click "Add Meal". Search for foods in our database or scan barcodes. Enter portions and save to your daily log.'
        },
        {
          question: 'How large is your food database?',
          answer: 'Our database contains over 100,000 foods including restaurant items, packaged foods, and fresh ingredients. We update it monthly with new additions.'
        },
        {
          question: 'Can I track macronutrients?',
          answer: 'Yes! Premium users can track protein, carbs, and fats for each meal. We provide daily macro goals and breakdowns to help optimize your nutrition.'
        },
        {
          question: 'What about dietary restrictions?',
          answer: 'You can filter foods by dietary preferences including vegetarian, vegan, gluten-free, keto, and more. We also provide allergen information when available.'
        }
      ]
    },
    {
      name: 'Goals & Progress',
      icon: TrendingUp,
      color: 'warning',
      questions: [
        {
          question: 'How do I set realistic goals?',
          answer: 'Use the SMART framework: Specific, Measurable, Achievable, Relevant, Time-bound. Our goal wizard helps you create effective goals step by step.'
        },
        {
          question: 'How is progress calculated?',
          answer: 'Progress is automatically calculated based on your logged activities. For weight goals, we track changes over time. For workout goals, we count completed sessions.'
        },
        {
          question: 'Can I adjust my goals?',
          answer: 'Yes! You can modify goals anytime from the Goals section. We\'ll recalculate your progress and adjust deadlines accordingly.'
        },
        {
          question: 'What happens when I reach a goal?',
          answer: 'Celebrate! You\'ll earn achievements and unlock new features. We\'ll also suggest next steps to continue your fitness journey.'
        }
      ]
    },
    {
      name: 'Account & Privacy',
      icon: Shield,
      color: 'purple',
      questions: [
        {
          question: 'How do I reset my password?',
          answer: 'Click "Forgot Password" on the login page. Enter your email, and we\'ll send reset instructions. The link expires after 24 hours for security.'
        },
        {
          question: 'Can I export my data?',
          answer: 'Yes! Go to Settings > Data & Storage to export all your fitness data in JSON format. You can import this into other apps or keep for your records.'
        },
        {
          question: 'Is my data secure?',
          answer: 'Absolutely! We use industry-standard encryption, secure servers, and regular security audits. Your data is never shared with third parties without your consent.'
        },
        {
          question: 'How do I delete my account?',
          answer: 'Go to Settings > Data & Storage > Delete Account. This permanently removes all your data. You can also request data deletion via email for GDPR compliance.'
        }
      ]
    },
    {
      name: 'Technical Support',
      icon: Smartphone,
      color: 'info',
      questions: [
        {
          question: 'The app isn\'t syncing. What should I do?',
          answer: 'First, check your internet connection. Try logging out and back in. If issues persist, clear the app cache or reinstall. Contact support if problems continue.'
        },
        {
          question: 'How do I report bugs or request features?',
          answer: 'Use the in-app feedback button or email support@fittrack.com. We review all submissions and prioritize based on user impact.'
        },
        {
          question: 'Is there an API available?',
          answer: 'Yes! Our API is available for Team and Enterprise plans. Check our developer documentation at api.fittrack.com for integration details.'
        },
        {
          question: 'What browsers are supported?',
          answer: 'FitTrack web works best on Chrome, Firefox, Safari, and Edge latest versions. Mobile browsers are fully supported for on-the-go access.'
        }
      ]
    }
  ]

  const toggleItem = (categoryIndex, questionIndex) => {
    const key = `${categoryIndex}-${questionIndex}`
    const newOpenItems = new Set(openItems)
    
    if (newOpenItems.has(key)) {
      newOpenItems.delete(key)
    } else {
      newOpenItems.add(key)
    }
    
    setOpenItems(newOpenItems)
  }

  const filteredCategories = faqCategories.map(category => ({
    ...category,
    questions: category.questions.filter(q => 
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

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
              Frequently Asked <span className="gradient-text">Questions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              Everything you need to know about FitTrack
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="mb-12"
              >
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`p-3 rounded-xl bg-${category.color}-500/10`}>
                    <Icon className={`h-6 w-6 text-${category.color}-400`} />
                  </div>
                  <h2 className="text-2xl font-bold text-white">{category.name}</h2>
                </div>

                <div className="space-y-4">
                  {category.questions.map((faq, questionIndex) => {
                    const isOpen = openItems.has(`${categoryIndex}-${questionIndex}`)
                    
                    return (
                      <motion.div
                        key={questionIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: categoryIndex * 0.1 + questionIndex * 0.05 }}
                        className="glass-card overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(categoryIndex, questionIndex)}
                          className="w-full text-left p-6 hover:bg-dark-card/50 transition-colors duration-200"
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-medium text-white pr-4">
                              {faq.question}
                            </h3>
                            <div className="flex-shrink-0">
                              {isOpen ? (
                                <ChevronUp className="h-5 w-5 text-primary-400" />
                              ) : (
                                <ChevronDown className="h-5 w-5 text-primary-400" />
                              )}
                            </div>
                          </div>
                        </button>
                        
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ 
                            height: isOpen ? 'auto' : 0, 
                            opacity: isOpen ? 1 : 0 
                          }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6">
                            <p className="text-gray-300 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      </motion.div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}

          {filteredCategories.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <HelpCircle className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                No FAQs found
              </h3>
              <p className="text-gray-400 mb-6">
                Try searching with different keywords
              </p>
              <button
                onClick={() => setSearchTerm('')}
                className="btn-primary"
              >
                Clear Search
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Still Need Help Section */}
      <section className="py-20 bg-dark-card/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Still Have <span className="gradient-text">Questions?</span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Our support team is here to help you succeed
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="stat-card">
                <div className="p-4 rounded-full bg-primary-500/10 w-fit mx-auto mb-4">
                  <Mail className="h-6 w-6 text-primary-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Email Support</h3>
                <p className="text-gray-300 text-sm mb-3">
                  Get help within 24 hours
                </p>
                <a 
                  href="mailto:support@fittrack.com"
                  className="text-primary-400 hover:text-primary-300 transition-colors duration-200"
                >
                  support@fittrack.com
                </a>
              </div>
              
              <div className="stat-card">
                <div className="p-4 rounded-full bg-accent-500/10 w-fit mx-auto mb-4">
                  <Users className="h-6 w-6 text-accent-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Community Forum</h3>
                <p className="text-gray-300 text-sm mb-3">
                  Get help from other users
                </p>
                <a 
                  href="#"
                  className="text-accent-400 hover:text-accent-300 transition-colors duration-200"
                >
                  Visit Forum
                </a>
              </div>
              
              <div className="stat-card">
                <div className="p-4 rounded-full bg-success-500/10 w-fit mx-auto mb-4">
                  <HelpCircle className="h-6 w-6 text-success-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Help Center</h3>
                <p className="text-gray-300 text-sm mb-3">
                  Detailed guides and tutorials
                </p>
                <a 
                  href="#"
                  className="text-success-400 hover:text-success-300 transition-colors duration-200"
                >
                  Browse Articles
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default FAQ
