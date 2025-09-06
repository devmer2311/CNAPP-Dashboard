
import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import Header from './Header';
import CategorySection from './CategorySection';
import AddWidgetSidebar from './AddWidgetSidebar';

const Dashboard: React.FC = () => {
  const { state } = useDashboard();

  return (
    <div className="relative min-h-screen">
        <Header />
        <main className={`p-4 sm:p-6 md:p-8 transition-filter duration-300 ${state.isSidebarOpen ? 'blur-sm' : ''}`}>
            <div className="space-y-8">
            {state.categories.map((category) => (
                <CategorySection key={category.id} category={category} />
            ))}
            </div>
        </main>
        <AddWidgetSidebar />
    </div>
  );
};

export default Dashboard;
