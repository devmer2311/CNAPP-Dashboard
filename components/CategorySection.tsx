
import React from 'react';
import { Category } from '../types';
import WidgetCard from './WidgetCard';
import { useDashboard } from '../context/DashboardContext';
import { PlusIcon } from './Icons';

interface CategorySectionProps {
  category: Category;
}

const AddWidgetButton: React.FC<{ categoryId: string }> = ({ categoryId }) => {
    const { dispatch } = useDashboard();
    return (
        <button
            onClick={() => dispatch({ type: 'OPEN_SIDEBAR', payload: { categoryId } })}
            className="flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-white text-gray-400 hover:border-brand-blue hover:text-brand-blue transition-colors duration-200"
        >
            <div className="text-center">
                <PlusIcon className="mx-auto h-8 w-8" />
                <span className="mt-2 block text-sm font-medium">Add Widget</span>
            </div>
        </button>
    );
};

const CategorySection: React.FC<CategorySectionProps> = ({ category }) => {
  const visibleWidgets = category.widgets.filter(widget => widget.isVisible);

  return (
    <section>
      <h2 className="text-xl font-bold text-brand-dark-gray mb-4">{category.title}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {visibleWidgets.map((widget) => (
          <WidgetCard key={widget.id} widget={widget} categoryId={category.id} />
        ))}
        <div className="min-h-[250px] sm:min-h-[300px]">
            <AddWidgetButton categoryId={category.id} />
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
