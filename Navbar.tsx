
import React from 'react';
import { ViewMode, User } from '../types';

interface NavbarProps {
  view: ViewMode;
  setView: (view: ViewMode) => void;
  cartCount: number;
  onCartToggle: () => void;
  onShareToggle: () => void;
  currentUser: User | null;
  onLogout: () => void;
  onAuthToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  view, setView, cartCount, onCartToggle, onShareToggle, currentUser, onLogout, onAuthToggle 
}) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[60] bg-white/80 backdrop-blur-xl border-b border-slate-100 px-4 md:px-8 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setView(ViewMode.STOREFRONT)}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200">HI</div>
          <h1 className="hidden md:block text-xl font-bold tracking-tight text-slate-900 uppercase">Hussain Innovat</h1>
        </div>

        <div className="flex items-center space-x-2 md:space-x-4">
          {currentUser ? (
            <div className="flex items-center space-x-2">
               <button 
                onClick={() => setView(view === ViewMode.STOREFRONT ? ViewMode.ADMIN : ViewMode.STOREFRONT)}
                className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-bold transition-all bg-slate-900 text-white hover:bg-slate-800"
              >
                <span>{view === ViewMode.STOREFRONT ? 'Admin Hub' : 'Shop'}</span>
              </button>
              <button 
                onClick={onLogout}
                className="p-2.5 text-slate-400 hover:text-red-500 transition-colors"
                title="Log Out"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
              </button>
            </div>
          ) : (
            <button 
              onClick={onAuthToggle}
              className="px-4 py-2 rounded-xl text-sm font-bold transition-all bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
            >
              Reseller Sign In
            </button>
          )}

          <div className="h-6 w-px bg-slate-100"></div>

          <button onClick={onShareToggle} className="p-2.5 text-slate-500 hover:text-indigo-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>

          <button onClick={onCartToggle} className="relative p-2.5 bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200 transition-all hover:scale-105 active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-slate-900 text-white text-[10px] font-black px-1.5 py-0.5 rounded-full border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
