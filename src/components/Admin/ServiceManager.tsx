import React, { useState } from 'react';
import { Plus, Edit, Trash2, Settings, Zap } from 'lucide-react';
import { useApi, useApiMutation } from '../../hooks/useApi';
import { servicesApi } from '../../services';

interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  color: string;
  category: string;
  isActive: boolean;
  createdAt: string;
}

const ServiceManager = () => {
  const { data: services, loading, error, refetch } = useApi<Service[]>(servicesApi.getAll);
  const createMutation = useApiMutation(servicesApi.create);
  const updateMutation = useApiMutation(servicesApi.update);
  const deleteMutation = useApiMutation(servicesApi.delete);

  const [showForm, setShowForm] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    features: '',
    icon: '',
    color: '',
    category: '',
    isActive: true
  });

  const serviceCategories = [
    { id: 'network', name: 'Réseau' },
    { id: 'infrastructure', name: 'Infrastructure' },
    { id: 'security', name: 'Sécurité' },
    { id: 'communication', name: 'Communication' },
    { id: 'maintenance', name: 'Maintenance' },
    { id: 'consulting', name: 'Conseil' }
  ];

  const colorOptions = [
    { value: 'from-blue-500 to-cyan-500', label: 'Bleu vers Cyan' },
    { value: 'from-green-500 to-emerald-500', label: 'Vert vers Émeraude' },
    { value: 'from-purple-500 to-indigo-500', label: 'Violet vers Indigo' },
    { value: 'from-orange-500 to-red-500', label: 'Orange vers Rouge' },
    { value: 'from-teal-500 to-green-500', label: 'Sarcelle vers Vert' },
    { value: 'from-pink-500 to-rose-500', label: 'Rose vers Rose foncé' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const serviceData = {
        ...formData,
        features: formData.features.split(',').map(f => f.trim()).filter(f => f)
      };

      if (editingService) {
        await updateMutation.mutate([editingService.id, serviceData]);
      } else {
        await createMutation.mutate(serviceData);
      }
      
      await refetch();
      resetForm();
    } catch (error) {
      console.error('Error saving service:', error);
      alert('Erreur lors de la sauvegarde du service: ' + (error instanceof Error ? error.message : 'Erreur inconnue'));
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      features: '',
      icon: '',
      color: '',
      category: '',
      isActive: true
    });
    setShowForm(false);
    setEditingService(null);
  };

  const handleEdit = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      description: service.description,
      features: service.features.join(', '),
      icon: service.icon,
      color: service.color,
      category: service.category,
      isActive: service.isActive
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce service ?')) {
      try {
        await deleteMutation.mutate(id);
        await refetch();
      } catch (error) {
        console.error('Error deleting service:', error);
      }
    }
  };

  const toggleServiceStatus = async (id: string) => {
    const service = services?.find(s => s.id === id);
    if (service) {
      try {
        await updateMutation.mutate({ 
          id, 
          ...service, 
          isActive: !service.isActive 
        });
        await refetch();
      } catch (error) {
        console.error('Error toggling service status:', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-gray-600">Chargement des services...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg text-red-600">Erreur: {error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Services</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouveau Service
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl m-4">
            <h3 className="text-xl font-bold mb-4">
              {editingService ? 'Modifier le Service' : 'Nouveau Service'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Titre du service
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Catégorie
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  >
                    <option value="">Sélectionner une catégorie</option>
                    {serviceCategories.map(cat => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Icône (nom Lucide)
                  </label>
                  <input
                    type="text"
                    value={formData.icon}
                    onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="ex: Wifi, Server, Shield"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Caractéristiques (séparées par des virgules)
                </label>
                <input
                  type="text"
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="ex: Optimisation automatique, Détection IA, Gestion prédictive"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Couleur du dégradé
                </label>
                <select
                  value={formData.color}
                  onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Sélectionner une couleur</option>
                  {colorOptions.map(color => (
                    <option key={color.value} value={color.value}>{color.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    className="mr-2"
                  />
                  Service actif
                </label>
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {editingService ? 'Modifier' : 'Créer'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-400 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Services List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services?.map((service) => (
          <div key={service.id} className="bg-white rounded-xl p-6 shadow-lg">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center mr-4`}>
                  <Settings className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                  <p className="text-sm text-gray-500">
                    {serviceCategories.find(cat => cat.id === service.category)?.name} • 
                    Créé le {service.createdAt}
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleServiceStatus(service.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    service.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {service.isActive ? 'Actif' : 'Inactif'}
                </button>
                <button
                  onClick={() => handleEdit(service)}
                  className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => handleDelete(service.id)}
                  className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <p className="text-gray-600 mb-4">{service.description}</p>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Caractéristiques:</p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm text-gray-600">
                    <Zap className="h-3 w-3 text-green-500 mr-1" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between text-sm text-gray-500">
              <span>Icône: {service.icon}</span>
              <span className="w-4 h-4 rounded bg-gradient-to-r" style={{backgroundImage: `linear-gradient(to right, ${service.color.replace('from-', '').replace(' to-', ', ')})`}}></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceManager;