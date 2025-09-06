
import React, { createContext, useReducer, useContext, ReactNode } from 'react';
import { DashboardState, Action, WidgetType, Widget } from '../types';
import { initialData } from '../data/initialData';

const initialState: DashboardState = {
  categories: initialData,
  isSidebarOpen: false,
  editingCategoryId: null,
};

const DashboardContext = createContext<{ state: DashboardState; dispatch: React.Dispatch<Action> } | undefined>(undefined);

const WIDGET_TYPE_MAP: { [key: string]: WidgetType } = {
    cspm: WidgetType.DonutChart,
    cwpp: WidgetType.Placeholder,
    registry: WidgetType.BarChart,
    image: WidgetType.BarChart,
};

const generateRandomData = (categoryId: string, description: string): any => {
    const randomBetween = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1) + min);
    
    switch (categoryId) {
        case 'cspm': {
            const compliant = randomBetween(80, 100);
            return {
                total: compliant,
                unit: '%',
                series: [
                    { name: 'Compliant', value: compliant, color: '#22c55e' },
                    { name: 'Non-Compliant', value: 100 - compliant, color: '#ef4444' },
                ],
            };
        }
        case 'registry':
        case 'image': {
             const critical = randomBetween(5, 50);
             const high = randomBetween(50, 200);
             const medium = randomBetween(100, 500);
             return {
                total: critical + high + medium,
                unit: categoryId === 'registry' ? 'Vulnerabilities' : 'Images',
                series: [
                    { name: 'Critical', value: critical, color: '#dc2626' },
                    { name: 'High', value: high, color: '#f97316' },
                    { name: 'Medium', value: medium, color: '#facc15' },
                ],
             }
        }
        case 'cwpp':
        default:
            return description;
    }
}

function dashboardReducer(state: DashboardState, action: Action): DashboardState {
  switch (action.type) {
    case 'TOGGLE_WIDGET_VISIBILITY': {
      const { categoryId, widgetId } = action.payload;
      return {
        ...state,
        categories: state.categories.map((category) => {
          if (category.id === categoryId) {
            return {
              ...category,
              widgets: category.widgets.map((widget) =>
                widget.id === widgetId ? { ...widget, isVisible: !widget.isVisible } : widget
              ),
            };
          }
          return category;
        }),
      };
    }
    case 'ADD_WIDGET': {
      const { categoryId, title, description } = action.payload;
      
      const widgetType = WIDGET_TYPE_MAP[categoryId] ?? WidgetType.Text;
      
      const newWidget: Widget = {
        id: `widget-${Date.now()}`,
        title,
        type: widgetType,
        isVisible: true,
        data: widgetType === WidgetType.Text || widgetType === WidgetType.Placeholder 
              ? description 
              : generateRandomData(categoryId, description),
      };
      
      return {
        ...state,
        categories: state.categories.map((category) => {
          if (category.id === categoryId) {
            return {
              ...category,
              widgets: [...category.widgets, newWidget],
            };
          }
          return category;
        }),
      };
    }
    case 'OPEN_SIDEBAR':
      return { ...state, isSidebarOpen: true, editingCategoryId: action.payload.categoryId };
    case 'CLOSE_SIDEBAR':
      return { ...state, isSidebarOpen: false, editingCategoryId: null };
    default:
      return state;
  }
}

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);

  return (
    <DashboardContext.Provider value={{ state, dispatch }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};
