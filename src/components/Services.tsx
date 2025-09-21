import React from 'react';
import { Wifi, Server, Phone, Cable, Router, Printer, Bot, Zap, Monitor, Camera, HardDrive, Shield } from 'lucide-react';
import { useApi } from '../hooks/useApi';
import { servicesApi } from '../services';

// Icon mapping for dynamic icons
const iconMap: { [key: string]: any } = {
  Wifi, Server, Phone, Cable, Router, Printer, Monitor, Camera, HardDrive, Shield, Bot, Zap
};

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  color: string;
  category: string;
  isActive: boolean;
}

const Services = () => {
  const { data: services, loading, error } = useApi<Service[]>(servicesApi.getAll);

  if (loading) {
    return (
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Chargement des services...</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <p className="text-red-600 mb-4">Erreur lors du chargement des services</p>
              <p className="text-gray-500">{error}</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Filter only active services
  const activeServices = services?.filter(service => service.isActive) || [];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 rounded-full px-6 py-3 mb-6">
            <Bot className="h-5 w-5 text-blue-600 mr-2" />
            <span className="text-blue-800 font-medium">Services Propulsés par l'IA</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Solutions Technologiques
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"> Intelligentes</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre gamme complète de services IT enrichis par l'intelligence artificielle 
            pour une performance et une fiabilité exceptionnelles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activeServices.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Bot;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      <Zap className="h-4 w-4 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <button 
                  className={`w-full mt-8 bg-gradient-to-r ${service.color} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                >
                  En savoir plus
                </button>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-700 transition-colors transform hover:scale-105">
            Voir tous nos services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;