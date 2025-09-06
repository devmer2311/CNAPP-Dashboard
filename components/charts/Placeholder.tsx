
import React from 'react';
import { ChartIcon } from '../Icons';

interface PlaceholderProps {
    text: string;
}

const Placeholder: React.FC<PlaceholderProps> = ({ text }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-gray-400 p-4">
            <ChartIcon />
            <p className="text-sm font-medium">{text}</p>
        </div>
    );
};

export default Placeholder;
