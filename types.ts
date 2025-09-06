
export enum WidgetType {
  DonutChart = 'DonutChart',
  BarChart = 'BarChart',
  Placeholder = 'Placeholder',
  Text = 'Text',
}

export interface Widget {
  id: string;
  title: string;
  type: WidgetType;
  data?: any;
  isVisible: boolean;
}

export interface Category {
  id: string;
  title: string;
  widgets: Widget[];
}

export type DashboardState = {
  categories: Category[];
  isSidebarOpen: boolean;
  editingCategoryId: string | null;
};

export type Action =
  | { type: 'TOGGLE_WIDGET_VISIBILITY'; payload: { categoryId: string; widgetId: string } }
  | { type: 'ADD_WIDGET'; payload: { categoryId: string; title: string; description: string } }
  | { type: 'OPEN_SIDEBAR'; payload: { categoryId: string } }
  | { type: 'CLOSE_SIDEBAR' };
