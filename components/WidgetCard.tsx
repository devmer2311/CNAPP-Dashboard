
import React from 'react';
import { Widget, WidgetType } from '../types';
import { useDashboard } from '../context/DashboardContext';
import DonutChart from './charts/DonutChart';
import BarChart from './charts/BarChart';
import Placeholder from './charts/Placeholder';
import { CloseIcon } from './Icons';

interface WidgetCardProps {
  widget: Widget;
  categoryId: string;
}

const renderWidgetContent = (widget: Widget) => {
    switch (widget.type) {
        case WidgetType.DonutChart:
            return <DonutChart data={widget.data} />;
        case WidgetType.BarChart:
            return <BarChart data={widget.data} />;
        case WidgetType.Placeholder:
            return <Placeholder text={widget.data as string} />;
        case WidgetType.Text:
             return <div className="p-4 text-center text-gray-600 flex items-center justify-center h-full">{widget.data}</div>;
        default:
            return <div className="p-4">Invalid widget type</div>;
    }
};

const WidgetCard: React.FC<WidgetCardProps> = ({ widget, categoryId }) => {
  const { dispatch } = useDashboard();

  const handleRemove = () => {
    dispatch({ type: 'TOGGLE_WIDGET_VISIBILITY', payload: { categoryId, widgetId: widget.id } });
  };

  return (
    <div className="flex flex-col rounded-lg bg-white shadow-md transition-shadow hover:shadow-lg h-full min-h-[250px] sm:min-h-[300px]">
      <div className="flex items-center justify-between border-b border-gray-200 p-4">
        <h3 className="text-base font-semibold text-brand-dark-gray">{widget.title}</h3>
        <button
          onClick={handleRemove}
          className="text-gray-400 hover:text-red-500 transition-colors"
          aria-label={`Remove ${widget.title} widget`}
        >
            <CloseIcon />
        </button>
      </div>
      <div className="flex-grow">
        {renderWidgetContent(widget)}
      </div>
    </div>
  );
};

export default WidgetCard;
