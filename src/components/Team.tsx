import React from 'react';
import { Award, Users, Star } from 'lucide-react';

const teamMembers = [
  {
    name: "Gorgui BA",
    role: "Ingénieur Réseau & IA",
    specialty: "Conception et déploiement d'infrastructures sécurisées avec IA",
    image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400",
    expertise: ["Réseaux Intelligents", "Sécurité IA", "Infrastructure Cloud"],
    experience: "10+ ans"
  },
  {
    name: "Adama Seck",
    role: "Technicien Spécialisé",
    specialty: "Maintenance prédictive et support technique avancé",
    image: "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=400",
    expertise: ["Diagnostic IA", "Maintenance Prédictive", "Support 24/7"],
    experience: "7+ ans"
  },
  {
    name: "Fatou Ndiaye",
    role: "Assistante Administrative",
    specialty: "Gestion de projet et relation client automatisée",
    image: "https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400",
    expertise: ["Gestion Projet", "CRM Intelligent", "Automatisation"],
    experience: "5+ ans"
  }
];

const stats = [
  { label: "Projets Terminés", value: "500+", icon: Award },
  { label: "Clients Satisfaits", value: "98%", icon: Star },
  { label: "Support 24/7", value: "365j", icon: Users }
];

const Team = () => {
  return (
    <section id="equipe" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre Équipe
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent"> d'Experts</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des professionnels passionnés, formés aux dernières technologies IA 
            pour vous accompagner dans votre transformation digitale.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                  {member.experience}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600 mb-4 leading-relaxed">{member.specialty}</p>
                
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Expertises:</p>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Expertise Reconnue et Service Client Exceptionnel
            </h3>
            <p className="text-blue-100 mb-6">
              Notre équipe d'experts dédiée vous accompagne avec des solutions personnalisées, 
              adaptées à vos objectifs et budget, avec une livraison sous 48h et un SAV inclus.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-colors transform hover:scale-105">
              Rencontrer l'équipe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;