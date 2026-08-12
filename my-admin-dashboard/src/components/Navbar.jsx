        import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {

  const { theme, toggleTheme } = useTheme();
  const { user, toggleRole, isAdmin } = useAuth();

  return (
    <nav className="h-16 bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 px-6 flex items-center justify-between transition-colors duration-200 shadow-sm">
      
      {/*  */}
      <div>
        <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          System Panel
        </span>
        <h2 className="text-sm font-bold text-slate-700 dark:text-slate-200">
          Welcome back, <span className="text-indigo-600 dark:text-indigo-400">{user.name}</span>
        </h2>
      </div>

      {/*  */}
      <div className="flex items-center gap-4">
        
        {/*  */}
        <button
          onClick={toggleRole}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 border ${
            isAdmin 
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/30 dark:border-emerald-800 dark:text-emerald-400' 
              : 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-400'
          }`}
        >
          <span>{isAdmin ? '🛡️ Mode: Admin' : '👁️ Mode: Viewer'}</span>
        </button>

        {/* */}
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700" />

        {/*  */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-600 dark:text-slate-300 transition-all shadow-sm"
          title="Toggle UI Theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {/**/}
        <div className="flex items-center gap-2 ml-1">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-indigo-500/20">
            {user.name.charAt(0)}
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;