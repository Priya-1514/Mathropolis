import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  Building2, 
  Zap, 
  Users, 
  Award, 
  BarChart3,
  CheckCircle,
  ArrowRight,
  Play,
  BookOpen,
  Target,
  Globe
} from 'lucide-react';
import LoginModal from '../components/LoginModal';
import RegisterModal from '../components/RegisterModal';

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const features = [
    {
      icon: Calculator,
      title: 'Interactive Mathematics',
      description: 'Engage with geometry, algebra, and calculus through hands-on problem solving',
      color: 'bg-blue-500'
    },
    {
      icon: Building2,
      title: 'City Building Mechanics',
      description: 'Design and construct virtual cities while mastering mathematical concepts',
      color: 'bg-green-500'
    },
    {
      icon: BarChart3,
      title: 'Progress Analytics',
      description: 'Track learning progress with detailed performance metrics and insights',
      color: 'bg-purple-500'
    },
    {
      icon: Award,
      title: 'Achievement System',
      description: 'Earn badges and rewards for completing challenges and reaching milestones',
      color: 'bg-yellow-500'
    }
  ];

  const benefits = [
    'Aligned with K-12 mathematics curriculum standards',
    'Adaptive difficulty based on student performance',
    'Real-time progress tracking and reporting',
    'Collaborative classroom features for teachers',
    'Comprehensive analytics dashboard',
    'Mobile-responsive design for any device'
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">MathTropolis</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowLogin(true)}
                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => setShowRegister(true)}
                className="btn-primary"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Build Cities,
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {' '}Master Math
                  </span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Professional mathematics learning platform that transforms K-12 education through 
                  interactive city-building experiences. Students master geometry, algebra, and calculus 
                  while constructing their virtual metropolis.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setShowRegister(true)}
                  className="btn-primary flex items-center justify-center space-x-2 text-lg"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Learning</span>
                </button>
                <button className="btn-secondary flex items-center justify-center space-x-2 text-lg">
                  <BookOpen className="w-5 h-5" />
                  <span>View Demo</span>
                </button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">50K+</div>
                  <div className="text-sm text-gray-600">Active Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">2.5K+</div>
                  <div className="text-sm text-gray-600">Schools</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">98%</div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 shadow-2xl">
                <div className="bg-white rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">City Progress</h3>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      Level 12
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="bg-yellow-100 p-3 rounded-lg mb-2">
                        <Calculator className="w-6 h-6 text-yellow-600 mx-auto" />
                      </div>
                      <div className="text-sm font-medium text-gray-700">Geometry</div>
                      <div className="text-xs text-gray-500">85% Complete</div>
                    </div>
                    <div className="text-center">
                      <div className="bg-blue-100 p-3 rounded-lg mb-2">
                        <Target className="w-6 h-6 text-blue-600 mx-auto" />
                      </div>
                      <div className="text-sm font-medium text-gray-700">Algebra</div>
                      <div className="text-xs text-gray-500">72% Complete</div>
                    </div>
                    <div className="text-center">
                      <div className="bg-purple-100 p-3 rounded-lg mb-2">
                        <Zap className="w-6 h-6 text-purple-600 mx-auto" />
                      </div>
                      <div className="text-sm font-medium text-gray-700">Calculus</div>
                      <div className="text-xs text-gray-500">45% Complete</div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Recent Achievement</span>
                      <Award className="w-4 h-4 text-yellow-500" />
                    </div>
                    <div className="text-sm text-gray-600">Master Builder - Completed 50 geometry problems</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Comprehensive Learning Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Designed for educators and students, MathTropolis provides everything needed 
              for effective mathematics instruction and engagement.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center hover:shadow-lg transition-all duration-300"
              >
                <div className={`${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose MathTropolis?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Our platform is built specifically for educational institutions, 
                providing comprehensive tools for both teachers and students.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl shadow-xl p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Ready to Get Started?</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="font-semibold text-gray-900">For Teachers</div>
                    <div className="text-sm text-gray-600">Classroom management and analytics</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <Globe className="w-6 h-6 text-green-600" />
                  <div>
                    <div className="font-semibold text-gray-900">For Students</div>
                    <div className="text-sm text-gray-600">Interactive learning experience</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-purple-600" />
                  <div>
                    <div className="font-semibold text-gray-900">For Schools</div>
                    <div className="text-sm text-gray-600">District-wide implementation</div>
                  </div>
                </div>
              </div>
              
              <button
                onClick={() => setShowRegister(true)}
                className="w-full btn-primary mt-6 flex items-center justify-center space-x-2"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">MathTropolis</span>
              </div>
              <p className="text-gray-400">
                Professional mathematics learning platform for K-12 education.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 MathTropolis. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showLogin && <LoginModal onClose={() => setShowLogin(false)} />}
      {showRegister && <RegisterModal onClose={() => setShowRegister(false)} />}
    </div>
  );
}