import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from '../../components/layouts/navigation';

export const ErrorBoundary = () => {
  return <div>Something went wrong!</div>;
};

const AppRoot: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
};

export default AppRoot;
