import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './Auth/AuthModal';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-white/10 backdrop-blur-md'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src="/cropped-BCS-T-1.png" 
              alt="BCS Logo" 
              className="w-12 h-12 object-contain"
            />
            <div>
              <h1 className="text-2xl font-bold text-blue-800">BCS</h1>
              <p className="text-xs text-blue-600 font-medium">Ba Computer Services</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('accueil')} className="text-blue-700 hover:text-blue-900 transition-colors font-medium">
              Accueil
            </button>
            <button onClick={() => scrollToSection('services')} className="text-blue-700 hover:text-blue-900 transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('boutique')} className="text-blue-700 hover:text-blue-900 transition-colors font-medium flex items-center">
              <ShoppingBag className="h-4 w-4 mr-1" />
              Boutique
            </button>
            <button onClick={() => scrollToSection('processus')} className="text-blue-700 hover:text-blue-900 transition-colors font-medium">
              Processus
            </button>
            <button onClick={() => scrollToSection('equipe')} className="text-blue-700 hover:text-blue-900 transition-colors font-medium">
              Équipe
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-blue-700 hover:text-blue-900 transition-colors font-medium">
              Contact
            </button>
            
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition-all duration-300 font-medium"
                >
                  <User className="h-4 w-4" />
                  <span>{user?.username}</span>
                </button>
                
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-2">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                      <p className="text-xs text-gray-500">{user?.email}</p>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                        user?.role === 'ROLE_ADMIN' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {user?.role === 'ROLE_ADMIN' ? 'Administrateur' : 'Utilisateur'}
                      </span>
                    </div>
                    {user?.role === 'ROLE_ADMIN' && (
                      <a
                        href="/admin"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        Panneau Admin
                      </a>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center"
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Déconnexion
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button 
                onClick={() => setShowAuthModal(true)}
                className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105 font-medium"
              >
                Connexion
              </button>
            )}
          </nav>

          <button 
            className="md:hidden text-blue-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 bg-white/95 backdrop-blur-md rounded-lg shadow-lg p-4">
            <nav className="flex flex-col space-y-3">
              <button onClick={() => scrollToSection('accueil')} className="text-left text-blue-700 hover:text-blue-900 transition-colors font-medium">
                Accueil
              </button>
              <button onClick={() => scrollToSection('services')} className="text-left text-blue-700 hover:text-blue-900 transition-colors font-medium">
                Services
              </button>
              <button onClick={() => scrollToSection('boutique')} className="text-left text-blue-700 hover:text-blue-900 transition-colors font-medium flex items-center">
                <ShoppingBag className="h-4 w-4 mr-1" />
                Boutique
              </button>
              <button onClick={() => scrollToSection('processus')} className="text-left text-blue-700 hover:text-blue-900 transition-colors font-medium">
                Processus
              </button>
              <button onClick={() => scrollToSection('equipe')} className="text-left text-blue-700 hover:text-blue-900 transition-colors font-medium">
                Équipe
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-left text-blue-700 hover:text-blue-900 transition-colors font-medium">
                Contact
              </button>
              
              {isAuthenticated ? (
                <div className="space-y-3 pt-3 border-t border-gray-200">
                  <div className="px-3">
                    <p className="text-sm font-medium text-gray-900">{user?.username}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                      user?.role === 'ROLE_ADMIN' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user?.role === 'ROLE_ADMIN' ? 'Administrateur' : 'Utilisateur'}
                    </span>
                  </div>
                  {user?.role === 'ROLE_ADMIN' && (
                    <a
                      href="/admin"
                      className="block text-left text-blue-700 hover:text-blue-900 transition-colors font-medium"
                    >
                      Panneau Admin
                    </a>
                  )}
                  <button
                    onClick={handleLogout}
                    className="w-full text-left text-red-600 hover:text-red-800 transition-colors font-medium flex items-center"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Déconnexion
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowAuthModal(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center font-medium"
                >
                  Connexion
                </button>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
    
    <AuthModal
      isOpen={showAuthModal}
      onClose={() => setShowAuthModal(false)}
    />
    </>
  );
};

export default Header;