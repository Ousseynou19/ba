 import React, { useState } from 'react';
import { Plus, Edit, Trash2, Package, Tag, Settings, Users, BarChart3, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import CategoryManager from './CategoryManager';
import ProductManager from './ProductManager';
import ServiceManager from './ServiceManager';

type AdminSection = 'overview' | 'categories' | 'products' | 'services';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const { user, logout } = useAuth();

  const menuItems = [
    { id: 'overview' as AdminSection, label: 'Vue d\'ensemble', icon: BarChart3 },
    { id: 'categories' as AdminSection, label: 'Catégories', icon: Tag },
    { id: 'products' as AdminSection, label: 'Produits', icon: Package },
    { id: 'services' as AdminSection, label: 'Services', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'categories':
        return <CategoryManager />;
      case 'products':
        return <ProductManager />;
      case 'services':
        return <ServiceManager />;
      default:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Produits</p>
                  <p className="text-2xl font-bold text-gray-900">156</p>
                </div>
                <Package className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Catégories</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <Tag className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Services</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                </div>
                <Settings className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Commandes</p>
                  <p className="text-2xl font-bold text-gray-900">89</p>
                </div>
                <Users className="h-8 w-8 text-orange-600" />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="/cropped-BCS-T-1.png" 
                alt="BCS Logo" 
                className="w-10 h-10 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold text-blue-900">Admin BCS</h2>
                <p className="text-xs text-gray-600">Panneau d'administration</p>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-sm font-medium text-gray-900">{user?.username}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
              <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium mt-1">
                {user?.role === 'ROLE_ADMIN' ? 'Administrateur' : 'Utilisateur'}
              </span>
            </div>
          </div>
          
          <nav className="mt-6">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center px-6 py-3 text-left hover:bg-blue-50 transition-colors ${
                    activeSection === item.id ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600' : 'text-gray-700'
                  }`}
                >
                  <IconComponent className="h-5 w-5 mr-3" />
                  {item.label}
                </button>
              );
            })}
            
            <div className="mt-8 px-6">
              <button
                onClick={logout}
                className="w-full flex items-center px-3 py-2 text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="h-5 w-5 mr-3" />
                Déconnexion
              </button>
            </div>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 capitalize">
              {activeSection === 'overview' ? 'Vue d\'ensemble' : menuItems.find(item => item.id === activeSection)?.label}
            </h1>
          </div>
          
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;