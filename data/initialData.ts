
import { Category, WidgetType } from '../types';

export const initialData: Category[] = [
  {
    id: 'cspm',
    title: 'CSPM Executive Dashboard',
    widgets: [
      {
        id: 'cspm-1',
        title: 'Cloud Accounts',
        type: WidgetType.DonutChart,
        isVisible: true,
        data: {
          total: 2,
          unit: 'Total',
          series: [
            { name: 'Connected', value: 2, color: '#3b82f6' },
            { name: 'Not Connected', value: 0, color: '#e5e7eb' },
          ],
        },
      },
      {
        id: 'cspm-2',
        title: 'Cloud Account Risk Assessment',
        type: WidgetType.DonutChart,
        isVisible: true,
        data: {
          total: 9659,
          unit: 'Total',
          series: [
            { name: 'Failed', value: 689, color: '#ef4444' },
            { name: 'Warning', value: 681, color: '#f59e0b' },
            { name: 'Not available', value: 36, color: '#a1a1aa' },
            { name: 'Passed', value: 7253, color: '#22c55e' },
          ],
        },
      },
      {
        id: 'cspm-3',
        title: 'Security Posture',
        type: WidgetType.DonutChart,
        isVisible: true,
        data: {
          total: 95,
          unit: '%',
          series: [
            { name: 'Compliant', value: 95, color: '#22c55e' },
            { name: 'Non-Compliant', value: 5, color: '#f59e0b' },
          ],
        },
      },
       {
        id: 'cspm-4',
        title: 'Compliance Score',
        type: WidgetType.DonutChart,
        isVisible: true,
        data: {
          total: 98,
          unit: '%',
          series: [
            { name: 'Compliant', value: 98, color: '#3b82f6' },
            { name: 'Non-Compliant', value: 2, color: '#ef4444' },
          ],
        },
      },
       {
        id: 'cspm-5',
        title: 'Resource Health',
        type: WidgetType.DonutChart,
        isVisible: false,
        data: {
          total: 1520,
          unit: 'Resources',
          series: [
              { name: 'Healthy', value: 1515, color: '#22c55e' },
              { name: 'Unhealthy', value: 5, color: '#ef4444' },
          ],
        },
      },
    ],
  },
  {
    id: 'cwpp',
    title: 'CWPP Dashboard',
    widgets: [
      {
        id: 'cwpp-1',
        title: 'Top 5 Namespace Specific Alerts',
        type: WidgetType.Placeholder,
        isVisible: true,
        data: 'No Graph data available!',
      },
      {
        id: 'cwpp-2',
        title: 'Workload Alerts',
        type: WidgetType.Placeholder,
        isVisible: true,
        data: 'No Graph data available!',
      },
    ],
  },
  {
    id: 'registry',
    title: 'Registry Scan',
    widgets: [
      {
        id: 'registry-1',
        title: 'Image Risk Assessment',
        type: WidgetType.BarChart,
        isVisible: true,
        data: {
          total: 1470,
          unit: 'Vulnerabilities',
          series: [
            { name: 'Critical', value: 9, color: '#dc2626' },
            { name: 'High', value: 190, color: '#f97316' },
            { name: 'Medium', value: 540, color: '#facc15' },
            { name: 'Low', value: 731, color: '#a3e635' },
          ],
        },
      },
    ],
  },
    {
    id: 'image',
    title: 'Image Security',
    widgets: [
      {
        id: 'image-1',
        title: 'Image Security Issues',
        type: WidgetType.BarChart,
        isVisible: true,
        data: {
          total: 2,
          unit: 'Images',
          series: [
             { name: 'Critical', value: 2, color: '#dc2626' },
             { name: 'High', value: 0, color: '#f97316' },
          ],
        },
      },
    ],
  },
];
