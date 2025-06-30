import React from 'react';
import { NavLink } from 'react-router-dom';

export const Navigation: React.FC = () => {
  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">Cat Lovers App</h1>
        <nav className="space-x-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? 'text-white bg-blue-600'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/breeds"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? 'text-white bg-blue-600'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
              }`
            }
          >
            Breeds
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? 'text-white bg-blue-600'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-200'
              }`
            }
          >
            Favorites
          </NavLink>
        </nav>
      </div>
    </header>
  );
};
