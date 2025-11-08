
import React from 'react';
import { Topic } from '../types';

interface TopicCardProps {
    topic: Topic;
    onSelect: (topic: Topic) => void;
}

const TopicCard: React.FC<TopicCardProps> = ({ topic, onSelect }) => {
    const Icon = topic.icon;

    return (
        <div 
            onClick={() => onSelect(topic)}
            className="bg-white rounded-xl shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 cursor-pointer border border-slate-200 hover:shadow-lg hover:border-sky-500"
        >
            <div className="p-6">
                <div className="flex items-center space-x-4">
                    <div className="flex-shrink-0">
                        <Icon className="h-10 w-10 text-sky-600" />
                    </div>
                    <div>
                        <div className="text-xl font-semibold text-gray-800">{topic.title}</div>
                        <p className="text-gray-500 mt-1">{topic.description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopicCard;
