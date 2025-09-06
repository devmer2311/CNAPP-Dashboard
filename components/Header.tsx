
import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { HomeIcon, SearchIcon, ChevronDownIcon, PlusIcon, RefreshCwIcon, MoreVerticalIcon } from './Icons';

const Header: React.FC = () => {
  const { dispatch, state } = useDashboard();
  
  const handleAddWidget = () => {
    const defaultCategoryId = state.categories[0]?.id || 'cspm';
    dispatch({ type: 'OPEN_SIDEBAR', payload: { categoryId: defaultCategoryId } });
  }

  return (
    <header className="bg-white shadow-sm sticky top-0 z-20">
      <div className="mx-auto max-w-screen-2xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <HomeIcon />
            <span>&gt;</span>
            <span className="font-semibold text-brand-dark-blue">Dashboard V2</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
             <div className="relative hidden md:block">
                <input
                    type="text"
                    placeholder="Search anything..."
                    className="w-48 lg:w-64 rounded-md border-gray-200 py-2.5 pl-10 pr-4 shadow-sm sm:text-sm"
                />
                <span className="pointer-events-none absolute inset-y-0 left-0 grid w-10 place-content-center">
                    <SearchIcon />
                </span>
            </div>
            
            <button 
                onClick={handleAddWidget}
                className="inline-flex items-center gap-2 rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2"
            >
                <PlusIcon />
                <span className="hidden sm:block">Add Widget</span>
            </button>
            
            <button className="hidden sm:inline-block p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100">
                <RefreshCwIcon />
            </button>
            
            <button className="hidden sm:inline-block p-2 text-gray-500 hover:text-gray-700 rounded-md hover:bg-gray-100">
                <MoreVerticalIcon />
            </button>
            
            <button className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
                Last 2 days
                <ChevronDownIcon />
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
