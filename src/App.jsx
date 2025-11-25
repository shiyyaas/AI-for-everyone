import React, { useState } from 'react';
import { 
  BookOpen, 
  Users, 
  Lightbulb, 
  Cpu, 
  Heart, 
  Handshake, 
  Megaphone, 
  Box, 
  MapPin, 
  ArrowRight,
  Menu,
  X,
  CheckCircle2
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('kutty');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Data from PDF
  const tracks = {
    kutty: {
      title: "KuttyMakers",
      age: "Ages 10-17",
      icon: <Lightbulb className="w-6 h-6" />,
      desc: "Developing curiosity and familiarity with foundational AI concepts.",
      details: [
        "Pattern recognition games",
        "Sorting exercises",
        "Teachable Machine & Scratch",
        "AI storybooks"
      ],
      color: "bg-orange-100 text-orange-700 border-orange-200"
    },
    young: {
      title: "Young Makers",
      age: "College & Early Pros",
      icon: <Cpu className="w-6 h-6" />,
      desc: "Moving from consumers to creators and decision-makers.",
      details: [
        "Study jams & Hackathons",
        "Building with GenAI & LLMs",
        "Contributing to Kerala-specific models",
        "Understanding AI ethics"
      ],
      color: "bg-blue-100 text-blue-700 border-blue-200"
    },
    friends: {
      title: "Friends of the Movement",
      age: "General Public",
      icon: <Users className="w-6 h-6" />,
      desc: "Gaining awareness to identify misinformation and deepfakes.",
      details: [
        "Learning circles in workplaces",
        "Public discussions",
        "Deepfake awareness",
        "Privacy & Security workshops"
      ],
      color: "bg-emerald-100 text-emerald-700 border-emerald-200"
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Navigation */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Cpu className="text-white w-5 h-5" />
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">AI for Everyone</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#vision" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Vision</a>
              <a href="#programs" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Programs</a>
              <a href="#partners" className="text-slate-600 hover:text-emerald-600 font-medium transition-colors">Partners</a>
              <button className="bg-emerald-600 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                Join Initiative
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={toggleMenu} className="text-slate-600 hover:text-slate-900">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#vision" className="block px-3 py-2 text-slate-600 font-medium">Vision</a>
              <a href="#programs" className="block px-3 py-2 text-slate-600 font-medium">Programs</a>
              <a href="#partners" className="block px-3 py-2 text-slate-600 font-medium">Partners</a>
              <button className="w-full mt-2 text-left bg-emerald-50 text-emerald-700 px-3 py-2 font-medium rounded-md">
                Join Initiative
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
              A Statewide Initiative by TinkerHub
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
              Democratizing <span className="text-emerald-600">AI Knowledge</span> Across Kerala
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              "We have a historical opportunity to establish a human-centred framework for AI research, education, practice and policy."
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-slate-900 text-white rounded-full font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                Partner With Us <ArrowRight className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold hover:bg-slate-50 transition-all">
                Learn More
              </button>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 pointer-events-none opacity-40">
           <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
           <div className="absolute top-20 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
           <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>
      </section>

      {/* Why Kerala Needs This (Grid) */}
      <section id="vision" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Kerala needs AI literacy now?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Building on Kerala's digital literacy legacy to model responsible AI for the world.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <BookOpen className="text-blue-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Literacy for All</h3>
              <p className="text-slate-600 leading-relaxed">
                Equitable AI education empowering every citizen. Reaching 1 Lakh learners in Phase 1 to position Kerala as a global model.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-6">
                <Lightbulb className="text-orange-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Creators, Not Consumers</h3>
              <p className="text-slate-600 leading-relaxed">
                Enabling Keralites to innovate and build AI-driven solutions, moving beyond just passive usage of technology.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                <Heart className="text-emerald-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Knowledge as Public Good</h3>
              <p className="text-slate-600 leading-relaxed">
                Open, grassroots-first, and multilingual. Every individual becomes both a learner and a teacher.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience (Tabs/Interactive) */}
      <section id="programs" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Who is this for?</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {Object.keys(tracks).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  activeTab === key 
                    ? 'bg-emerald-600 text-white shadow-lg' 
                    : 'bg-white text-slate-600 hover:bg-slate-100'
                }`}
              >
                {tracks[key].title}
              </button>
            ))}
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 transition-all">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className={`p-4 rounded-2xl ${tracks[activeTab].color}`}>
                  {tracks[activeTab].icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-slate-900">{tracks[activeTab].title}</h3>
                    <span className="text-sm font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">
                      {tracks[activeTab].age}
                    </span>
                  </div>
                  <p className="text-lg text-slate-600 mb-6">{tracks[activeTab].desc}</p>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    {tracks[activeTab].details.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Partner With Us</h2>
            <p className="text-slate-600">
              AI for Everyone is designed to be collaborative. TinkerHub acts as the enabler, but we need partners to lead, learn, and build.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 border border-slate-100 rounded-xl hover:border-emerald-200 hover:shadow-md transition-all group">
              <div className="mb-4 text-blue-600 group-hover:scale-110 transition-transform origin-left">
                <Lightbulb className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">Knowledge Partners</h4>
              <p className="text-sm text-slate-600">Tech companies for expertise, mentorship, and educators for curriculum design.</p>
            </div>

            <div className="p-6 border border-slate-100 rounded-xl hover:border-emerald-200 hover:shadow-md transition-all group">
              <div className="mb-4 text-green-600 group-hover:scale-110 transition-transform origin-left">
                <Handshake className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">Financial Partners</h4>
              <p className="text-sm text-slate-600">Funding for facilitator training, venues, and resource distribution kits.</p>
            </div>

            <div className="p-6 border border-slate-100 rounded-xl hover:border-emerald-200 hover:shadow-md transition-all group">
              <div className="mb-4 text-purple-600 group-hover:scale-110 transition-transform origin-left">
                <Megaphone className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">Media Partners</h4>
              <p className="text-sm text-slate-600">Amplify reach through digital media, local language content, and stories.</p>
            </div>

            <div className="p-6 border border-slate-100 rounded-xl hover:border-emerald-200 hover:shadow-md transition-all group">
              <div className="mb-4 text-orange-600 group-hover:scale-110 transition-transform origin-left">
                <Box className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">Resource Partners</h4>
              <p className="text-sm text-slate-600">Provide hardware (laptops, tablets), course licenses, and technical maintenance.</p>
            </div>

            <div className="p-6 border border-slate-100 rounded-xl hover:border-emerald-200 hover:shadow-md transition-all group">
              <div className="mb-4 text-red-600 group-hover:scale-110 transition-transform origin-left">
                <MapPin className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">Community Partners</h4>
              <p className="text-sm text-slate-600">Schools, libraries, NGOs, and individuals hosting learning circles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Ready to shape the future?</h2>
              <p className="text-lg text-slate-400 mb-6">
                "Kerala can either be a consumer or a creator. With your partnership, we can ensure every Keralite learns, builds, and creates responsibly with AI."
              </p>
              <button className="bg-emerald-600 text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition-colors">
                Become a Partner
              </button>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-slate-800 rounded-lg">
                <h5 className="text-white font-bold mb-1">TinkerHub Foundation</h5>
                <p className="text-sm">Enabler and host of the AI for Everyone campaign.</p>
              </div>
              <div className="flex gap-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">Instagram</a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-center md:text-left">
            <p>&copy; 2025 AI for Everyone. A TinkerHub Initiative.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;