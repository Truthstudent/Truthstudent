
import React from 'react';
import { Topic } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface TopicDetailProps {
    topic: Topic;
    content: string;
    isLoading: boolean;
    error: string | null;
    onBack: () => void;
}

const TopicDetail: React.FC<TopicDetailProps> = ({ topic, content, isLoading, error, onBack }) => {
    const Icon = topic.icon;
    
    // A simple markdown-to-html renderer
    const renderContent = (text: string) => {
        const lines = text.split('\n');
        return lines.map((line, index) => {
            if (line.startsWith('# ')) {
                return <h2 key={index} className="text-2xl font-bold mt-6 mb-3 text-gray-800">{line.substring(2)}</h2>;
            }
            if (line.startsWith('## ')) {
                return <h3 key={index} className="text-xl font-semibold mt-4 mb-2 text-gray-700">{line.substring(3)}</h3>;
            }
            if (line.startsWith('* ')) {
                return <li key={index} className="ml-6 list-disc text-lg leading-relaxed">{line.substring(2)}</li>;
            }
            if (/^\d+\.\s/.test(line)) {
                return <li key={index} className="ml-6 list-decimal text-lg leading-relaxed">{line.replace(/^\d+\.\s/, '')}</li>;
            }
            if(line.trim() === '') {
                return <br key={index} />;
            }
            return <p key={index} className="text-lg leading-relaxed my-2">{line}</p>;
        });
    };

    return (
        <div className="bg-white p-6 sm:p-8 rounded-lg shadow-lg w-full">
            <button
                onClick={onBack}
                className="mb-6 bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors duration-300 flex items-center"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
                Back to Topics
            </button>
            <div className="flex items-center mb-6 border-b pb-4">
                <Icon className="h-12 w-12 text-sky-600 mr-4" />
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">{topic.title}</h1>
            </div>

            {isLoading && <LoadingSpinner />}
            {error && <p className="text-red-500 bg-red-100 p-4 rounded-md">{error}</p>}
            {!isLoading && !error && (
                <div className="prose prose-lg max-w-none text-gray-700">
                    {renderContent(content)}
                </div>
            )}
        </div>
    );
};

export default TopicDetail;
