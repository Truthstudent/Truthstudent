
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import TopicCard from './components/TopicCard';
import TopicDetail from './components/TopicDetail';
import { generateTopicGuide } from './services/geminiService';
import { TOPICS } from './constants';
import { Topic } from './types';

const App: React.FC = () => {
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
    const [topicContent, setTopicContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSelectTopic = useCallback((topic: Topic) => {
        setSelectedTopic(topic);
        setTopicContent('');
        setError(null);
    }, []);

    const handleBack = () => {
        setSelectedTopic(null);
        setTopicContent('');
        setError(null);
    };
    
    useEffect(() => {
        if (!selectedTopic) return;

        const fetchGuide = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const content = await generateTopicGuide(selectedTopic.title);
                setTopicContent(content);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
                setError(`Failed to load guide. ${errorMessage}`);
                console.error(err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchGuide();
    }, [selectedTopic]);

    return (
        <div className="min-h-screen bg-slate-100 font-sans text-gray-800">
            <Header />
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    {selectedTopic ? (
                        <TopicDetail
                            topic={selectedTopic}
                            content={topicContent}
                            isLoading={isLoading}
                            error={error}
                            onBack={handleBack}
                        />
                    ) : (
                        <>
                            <h2 className="text-2xl font-semibold text-center mb-8 text-gray-700">What would you like to learn about today?</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {TOPICS.map((topic) => (
                                    <TopicCard key={topic.id} topic={topic} onSelect={handleSelectTopic} />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </main>
             <footer className="text-center py-6 text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Senior Smartphone Guide. Powered by AI.</p>
            </footer>
        </div>
    );
};

export default App;
