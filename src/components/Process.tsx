import React from 'react';
import { MessageSquare, Search, Package, ArrowRight } from 'lucide-react';

const processSteps = [
  {
    icon: MessageSquare,
    title: "Proposition Commerciale IA",
    description: "Notre système IA analyse vos besoins et génère une proposition personnalisée en temps réel",
    details: "Conseil intelligent sur vos besoins et budget avec recommandations optimisées",
    color: "from-blue-500 to-cyan-500"
  },
  {
    icon: Search,
    title: "Étude de Projet Avancée",
    description: "Analyse approfondie de votre environnement technique avec outils d'IA diagnostiques",
    details: "Cartographie réseau automatique et analyse prédictive des performances",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Package,
    title: "Fourniture & Déploiement",
    description: "Livraison sous 48h avec installation automatisée et configuration intelligente",
    details: "Stock disponible en temps réel et logistique optimisée par IA",
    color: "from-purple-500 to-indigo-500"
  }
];

const Process = () => {
  return (
    <section id="processus" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre Processus
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Intelligent</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Un processus optimisé par l'IA pour vous garantir des solutions sur mesure, 
            livrées rapidement avec un suivi personnalisé.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {processSteps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                    <div className="text-center mb-6">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mx-auto mb-6 transform hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="h-10 w-10 text-white" />
                      </div>
                      
                      <div className="mb-4">
                        <span className={`inline-block w-8 h-8 rounded-full bg-gradient-to-r ${step.color} text-white font-bold text-lg flex items-center justify-center`}>
                          {index + 1}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{step.title}</h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed text-center">{step.description}</p>
                    
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="text-sm text-gray-700 font-medium">{step.details}</p>
                    </div>
                  </div>
                  
                  {/* Arrow connector for desktop */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-6 transform -translate-y-1/2">
                      <ArrowRight className="h-8 w-8 text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Prêt à transformer votre infrastructure IT ?
            </h3>
            <p className="text-gray-600 mb-6">
              Commencez dès maintenant avec notre assistant IA pour une évaluation gratuite de vos besoins.
            </p>
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              Lancer l'Assistant IA
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;