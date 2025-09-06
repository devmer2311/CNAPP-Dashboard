
import React, { useState, useMemo, useEffect } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Category } from '../types';
import { CloseIcon } from './Icons';

const CATEGORY_CHART_MAP: { [key: string]: string } = {
    cspm: 'Doughnut Chart',
    cwpp: 'Placeholder',
    registry: 'Bar Chart',
    image: 'Bar Chart',
};

const AddWidgetSidebar: React.FC = () => {
    const { state, dispatch } = useDashboard();
    const { isSidebarOpen, editingCategoryId, categories } = state;

    const [view, setView] = useState<'list' | 'create'>('list');
    const [activeTabId, setActiveTabId] = useState(editingCategoryId);
    
    const [newWidgetName, setNewWidgetName] = useState('');
    const [newWidgetDesc, setNewWidgetDesc] = useState('');

    useEffect(() => {
        if (isSidebarOpen) {
            setActiveTabId(editingCategoryId);
            setView('list');
        }
    }, [isSidebarOpen, editingCategoryId]);

    const activeCategory: Category | undefined = useMemo(() =>
        categories.find(cat => cat.id === activeTabId),
        [activeTabId, categories]
    );

    const handleClose = () => {
        dispatch({ type: 'CLOSE_SIDEBAR' });
        setNewWidgetName('');
        setNewWidgetDesc('');
    };
    
    const handleCreateWidget = (e: React.FormEvent) => {
        e.preventDefault();
        if (newWidgetName.trim() && activeTabId) {
            dispatch({ 
                type: 'ADD_WIDGET', 
                payload: { 
                    categoryId: activeTabId, 
                    title: newWidgetName.trim(),
                    description: newWidgetDesc.trim() || `This is a new ${activeCategory?.title} widget.`,
                } 
            });
            setNewWidgetName('');
            setNewWidgetDesc('');
            setView('list');
        }
    };

    if (!isSidebarOpen) return null;

    const renderListView = () => (
        <>
            <div className="p-6 flex-grow overflow-y-auto">
                <p className="text-gray-600 mb-6">Personalise your dashboard by adding the following widget</p>
                <div className="space-y-4">
                    {activeCategory?.widgets.map(widget => (
                        <div key={widget.id} className="flex items-center p-3 border rounded-md">
                            <input
                                type="checkbox"
                                id={`widget-toggle-${widget.id}`}
                                checked={widget.isVisible}
                                onChange={() => dispatch({ type: 'TOGGLE_WIDGET_VISIBILITY', payload: { categoryId: activeCategory!.id, widgetId: widget.id }})}
                                className="h-5 w-5 rounded border-gray-300 text-brand-blue focus:ring-brand-blue cursor-pointer"
                            />
                             <label htmlFor={`widget-toggle-${widget.id}`} className="ml-3 text-gray-700 select-none cursor-pointer flex-grow">
                                {widget.title}
                            </label>
                        </div>
                    ))}
                </div>
                <button
                    onClick={() => setView('create')}
                    className="mt-6 text-brand-blue font-semibold hover:underline"
                >
                    + Create New Widget
                </button>
            </div>
            <footer className="p-4 border-t bg-gray-50">
                <div className="flex justify-end gap-3">
                    <button onClick={handleClose} className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleClose} className="px-6 py-2 border border-transparent rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                        Confirm
                    </button>
                </div>
            </footer>
        </>
    );

    const renderCreateView = () => (
        <>
            <div className="p-6 flex-grow overflow-y-auto">
                 <form onSubmit={handleCreateWidget} className="space-y-6">
                    <div>
                        <label htmlFor="widgetName" className="block text-sm font-medium text-gray-700 mb-1">Widget Name</label>
                        <input
                            id="widgetName"
                            type="text"
                            placeholder="Enter widget name"
                            value={newWidgetName}
                            onChange={e => setNewWidgetName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="widgetDesc" className="block text-sm font-medium text-gray-700 mb-1">Widget Text</label>
                        <textarea
                            id="widgetDesc"
                            placeholder="Enter widget description"
                            value={newWidgetDesc}
                            onChange={e => setNewWidgetDesc(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue h-24 resize-none"
                        />
                    </div>
                     <div>
                        <label htmlFor="widgetCategory" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            id="widgetCategory"
                            disabled
                            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
                        >
                            <option>{activeCategory?.title} ({CATEGORY_CHART_MAP[activeCategory?.id || '']})</option>
                        </select>
                        <p className="text-xs text-gray-500 mt-1">Category is auto-selected based on where you clicked "Add Widget".</p>
                    </div>
                    <div className="flex items-center gap-4 pt-4">
                        <button type="button" onClick={() => setView('list')} className="text-gray-600 hover:underline">Back</button>
                        <button type="submit" className="px-6 py-2 border border-transparent rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors">
                            Create Widget
                        </button>
                    </div>
                </form>
            </div>
        </>
    );

    return (
        <>
            <div
                className="fixed inset-0 bg-black/30 z-30 transition-opacity duration-300"
                onClick={handleClose}
                aria-hidden="true"
            ></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <header className="flex items-center justify-between p-4 border-b">
                        <h2 className="text-xl font-semibold text-gray-800">Add Widget</h2>
                        <button onClick={handleClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-100">
                            <CloseIcon className="h-6 w-6" />
                        </button>
                    </header>
                    
                     <div className="border-b border-gray-200">
                        <nav className="-mb-px flex gap-6 px-6" aria-label="Tabs">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => { setActiveTabId(cat.id); setView('list'); }}
                                    className={`shrink-0 border-b-2 px-1 py-4 text-sm font-medium ${
                                        activeTabId === cat.id
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                                    }`}
                                >
                                    {cat.title.split(' ')[0]}
                                </button>
                            ))}
                        </nav>
                    </div>
                    
                    {view === 'list' ? renderListView() : renderCreateView()}
                </div>
            </div>
        </>
    );
};

export default AddWidgetSidebar;
