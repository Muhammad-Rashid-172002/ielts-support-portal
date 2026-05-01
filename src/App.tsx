/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  ChevronDown, 
  Mail, 
  MessageSquare, 
  User, 
  CreditCard, 
  Settings, 
  ShieldCheck, 
  Lightbulb, 
  ExternalLink,
  ArrowRight,
  Menu,
  X,
  Send,
  MessageCircle,
  HelpCircle,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FAQItem {
  question: string;
  answer: string;
}

interface Category {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const CATEGORIES: Category[] = [
  {
    title: 'Account Issues',
    description: 'Manage your profile, password resets, and login troubleshooting.',
    icon: <User className="w-6 h-6" />,
    color: 'bg-blue-50 text-blue-600'
  },
  {
    title: 'App Usage',
    description: 'Learn how to navigate the app and use practice tools effectively.',
    icon: <Settings className="w-6 h-6" />,
    color: 'bg-purple-50 text-purple-600'
  },
  {
    title: 'Payments & Subs',
    description: 'Information about premium plans, receipts, and refund policies.',
    icon: <CreditCard className="w-6 h-6" />,
    color: 'bg-green-50 text-green-600'
  },
  {
    title: 'Technical Support',
    description: 'Fix bugs, sync issues, and performance-related problems.',
    icon: <ShieldCheck className="w-6 h-6" />,
    color: 'bg-orange-50 text-orange-600'
  }
];

const FAQS: FAQItem[] = [
  {
    question: 'How do I reset my password?',
    answer: 'You can reset your password by going to the Login screen and clicking "Forgot Password". We will send a secure link to your registered email address to help you create a new one.'
  },
  {
    question: 'How to track my IELTS progress?',
    answer: 'Your detailed progress is available in the "Dashboard" tab. You can see your band score estimates for Speaking, Listening, Reading, and Writing, along with daily completion streaks.'
  },
  {
    question: 'How can I contact support directly?',
    answer: 'You can reach out to us via the contact form at the bottom of this page, or email us directly at muhammadrashid172002@gmail.com. We typically respond within 24 hours.'
  },
  {
    question: 'Can I use the app offline?',
    answer: 'Yes! You can download practice tests and lessons for offline use. Look for the download icon next to the study material in your library.'
  },
  {
    question: 'What premium features are included?',
    answer: 'Premium users get access to unlimited mock tests, professional AI evaluation for Speaking & Writing, and a personalized study plan tailored to their target band score.'
  }
];

const TIPS = [
  {
    title: 'Daily Practice',
    text: 'Spend at least 15 minutes daily on Listening to improve your ear for different accents.'
  },
  {
    title: 'Time Management',
    text: 'Use the in-app timer during mock tests to simulate real exam pressure.'
  },
  {
    title: 'Vocabulary expansion',
    text: 'Learn 5 new high-impact words every day using our specialized IELTS flashcards.'
  }
];

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onClick: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({ item, isOpen, onClick }) => {
  return (
    <div className="border-b border-slate-100 last:border-0">
      <button 
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group focus:outline-none"
      >
        <span className={`text-lg font-medium transition-colors ${isOpen ? 'text-indigo-600' : 'text-slate-800'}`}>
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className={`p-1 rounded-full transition-colors ${isOpen ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'}`}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-6 text-slate-600 leading-relaxed max-w-2xl">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => setFormStatus('sent'), 1500);
  };

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-violet-500 rounded-lg flex items-center justify-center shadow-sm">
              <Zap className="text-white w-5 h-5 fill-white" />
            </div>
            <span className="text-xl font-display font-bold tracking-tight text-slate-900">
              IELTS <span className="text-indigo-600">Prep</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#categories" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">Practice</a>
            <a href="#faq" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">Courses</a>
            <a href="#faq" className="text-sm font-medium text-indigo-600">Help Center</a>
            <a href="#contact" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">Profile</a>
          </div>

          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-b border-slate-100 p-6 flex flex-col gap-4 shadow-xl"
            >
              <a href="#categories" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-800">Categories</a>
              <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-800">FAQ</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-slate-800">Contact</a>
              <a href="mailto:muhammadrashid172002@gmail.com" className="w-full py-4 bg-indigo-600 text-white text-center font-bold rounded-xl mt-2">Get Support</a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-gradient-to-b from-white to-slate-50">
        <div className="absolute inset-0 radial-glow" />

        <div className="max-w-7xl mx-auto px-10 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-slate-900 mb-2">
              Help & Support
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto mb-8 leading-relaxed">
              We’re here to help you succeed in your IELTS journey. Search our database or contact us below.
            </p>

            <div className="relative max-w-md mx-auto group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search for articles, guides, and more..."
                className="w-full h-12 pl-12 pr-6 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 text-sm transition-all shadow-sm"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="py-8 bg-slate-50">
        <div className="max-w-7xl mx-auto px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((category, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl ${category.color.replace('bg-', 'bg-').replace('text-', 'text-')} group-hover:bg-indigo-600 group-hover:text-white flex items-center justify-center mb-3 transition-colors`}>
                  {React.cloneElement(category.icon as React.ReactElement, { className: 'w-5 h-5' })}
                </div>
                <h3 className="text-sm font-bold text-slate-800">{category.title}</h3>
                <p className="text-xs text-slate-500 mt-1">
                  {category.description.split('.')[0]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content: FAQ & Sidebar */}
      <main className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-12 gap-8">
        {/* FAQ Section */}
        <section id="faq" className="col-span-12 lg:col-span-8">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-indigo-600 rounded-full"></span>
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div 
                key={idx}
                className={`bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 ${openFAQ === idx ? 'border-l-4 border-l-indigo-600' : ''}`}
              >
                <button 
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full p-5 flex items-center justify-between text-left group focus:outline-none"
                >
                  <span className={`text-sm font-semibold transition-colors ${openFAQ === idx ? 'text-indigo-600' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${openFAQ === idx ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFAQ === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-slate-50/50 px-5 pb-5 text-xs leading-relaxed text-slate-600"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          <div className="mt-8 p-6 bg-indigo-600 rounded-2xl text-white flex items-center justify-between shadow-xl shadow-indigo-100">
            <div>
              <p className="font-bold">Still have questions?</p>
              <p className="text-xs text-indigo-100">Our specialists are ready to assist you anytime.</p>
            </div>
            <a 
              href="#contact"
              className="bg-white text-indigo-600 px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-indigo-50 transition-colors shadow-sm"
            >
              Talk to us
            </a>
          </div>
        </section>

        {/* Sidebar */}
        <aside className="col-span-12 lg:col-span-4 space-y-6">
          {/* Contact Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xl relative overflow-hidden group">
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-indigo-50 rounded-full blur-2xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
            <h3 className="font-bold text-slate-900 mb-4">Contact Support</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <Mail className="w-4 h-4 text-slate-600" />
              </div>
              <a href="mailto:muhammadrashid172002@gmail.com" className="text-sm text-indigo-600 font-medium truncate hover:underline transition-all">
                muhammadrashid172002@gmail.com
              </a>
            </div>
            <p className="text-[11px] text-slate-400 italic leading-relaxed">
              “We usually reply within 24 hours to help you keep moving forward.”
            </p>
          </div>

          {/* Quick Tip Box */}
          <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100">
            <h3 className="font-bold text-amber-900 flex items-center gap-2 text-sm mb-3">
              <Lightbulb className="w-4 h-4" />
              Quick IELTS Tip
            </h3>
            <p className="text-[11px] text-amber-800 leading-relaxed">
              Spend at least 15 minutes a day listening to English podcasts. Immersion is key to a Band 7+ score!
            </p>
          </div>
        </aside>
      </main>

      {/* Form Section */}
      <section id="contact" className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-10">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-display font-bold text-slate-900">Send us a message</h2>
            <p className="text-slate-500 text-sm mt-1">We'll get back to you as soon as possible.</p>
          </div>
          
          <div className="bg-white p-8 md:p-10 rounded-[32px] border border-slate-100 shadow-2xl shadow-indigo-100/50 relative overflow-hidden">
            {formStatus === 'sent' && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 bg-white z-10 flex flex-col items-center justify-center text-center p-12"
              >
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message Sent!</h3>
                <p className="text-slate-500 text-sm mb-8">We've received your request.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm hover:bg-indigo-700 transition-colors"
                >
                  Send another
                </button>
              </motion.div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-600 focus:outline-none transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email</label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-600 focus:outline-none transition-all text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Message</label>
                <textarea 
                  required
                  rows={4}
                  placeholder="How can we help?" 
                  className="w-full p-4 rounded-xl bg-slate-50 border border-transparent focus:bg-white focus:border-indigo-600 focus:outline-none transition-all resize-none text-sm"
                />
              </div>
              <button 
                type="submit"
                disabled={formStatus === 'sending'}
                className="w-full py-3.5 bg-indigo-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-md disabled:bg-indigo-400 text-sm"
              >
                {formStatus === 'sending' ? (
                  'Sending...'
                ) : (
                  <>
                    Send Message <Send className="w-3 h-3 ml-1" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-brand-50 border-y border-brand-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="mb-8 inline-flex items-center justify-center w-16 h-16 bg-white rounded-3xl shadow-sm text-indigo-600">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6 italic leading-tight">
            “Your learning matters to us. We’re committed to providing the best tools—and the best support—every step of the way.”
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="text-left leading-tight">
              <p className="font-bold text-slate-900">Muhammad Rashid</p>
              <p className="text-sm text-slate-500 font-medium">Founder & Lead Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="h-16 px-10 border-t border-slate-100 bg-white flex items-center justify-between text-[11px] text-slate-400">
        <div>
          Developed with ❤️ by <span className="font-semibold text-slate-600">Muhammad Rashid</span>
        </div>
        <div className="hidden sm:flex gap-6">
          <span>© {new Date().getFullYear()} IELTS Preparation App</span>
          <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
        </div>
      </footer>
    </div>
  );
}
