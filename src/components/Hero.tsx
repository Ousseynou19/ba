import React from 'react';
import { ArrowRight, Zap, Shield, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <section id="accueil" className="min-h-screen flex items-center bg-gradient-to-br from-gray-800 via-gray-900 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800/20 via-gray-900/20 to-black/20"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/2 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6 border border-white/20">
              <Zap className="h-5 w-5 text-white mr-2" />
              <span className="text-sm font-medium text-white">Solution</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Connectez l'avenir 
              <span className="bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                {" "}dès aujourd'hui
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed">
              Solutions réseau intelligentes propulsées par l'IA pour transformer votre entreprise
            </p>

            <p className="text-lg text-gray-200 mb-12 max-w-3xl mx-auto">
              Notre mission est de fournir des solutions technologiques efficaces et personnalisées 
              qui simplifient les processus, renforcent la productivité et accompagnent votre transformation digitale.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="bg-white text-gray-800 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 flex items-center justify-center group shadow-lg">
              Découvrir nos Solutions IA
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-gray-800 transition-all duration-300 transform hover:scale-105">
              Consultation Gratuite
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-all duration-300 border border-white/20">
              <Shield className="h-8 w-8 text-white mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2 text-white">Sécurité Avancée</h3>
              <p className="text-gray-200">Protection IA contre les cyber-menaces</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-all duration-300 border border-white/20">
              <TrendingUp className="h-8 w-8 text-white mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2 text-white">Performance Optimisée</h3>
              <p className="text-gray-200">Analyse prédictive des performances réseau</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 transform hover:scale-105 transition-all duration-300 border border-white/20">
              <Zap className="h-8 w-8 text-white mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2 text-white">Automatisation Intelligente</h3>
              <p className="text-gray-200">Gestion autonome de l'infrastructure</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;