
import React, { useState, useCallback } from 'react';
import { AppData, Subject, SubjectId, TopicStatus, CourseTopic } from '../../types';
import Card from '../common/Card';
import { generateTopicIdeas } from '../../services/geminiService';
import { LightbulbIcon } from '../common/Icons';

// Reusable ProgressBar component
const ProgressBar: React.FC<{ progress: number; colorClass: string }> = ({ progress, colorClass }) => (
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div className={`${colorClass} h-2.5 rounded-full`} style={{ width: `${progress}%` }}></div>
  </div>
);

// Reusable Modal component
const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; }> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-md m-4">
                <div className="flex justify-between items-center p-5 border-b">
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-bold text-2xl">&times;</button>
                </div>
                <div className="p-5">{children}</div>
            </div>
        </div>
    );
};


interface ProgressScreenProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

const ProgressScreen: React.FC<ProgressScreenProps> = ({ data, setData }) => {
  const [activeSubject, setActiveSubject] = useState<Subject>(data.subjects[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [ideaSubject, setIdeaSubject] = useState<Subject | null>(null);
  const [generatedIdeas, setGeneratedIdeas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleUpdateStatus = (topicId: string, status: TopicStatus) => {
    setData(prevData => ({
      ...prevData,
      topics: prevData.topics.map(t => t.id === topicId ? { ...t, status } : t)
    }));
  };
  
  const handleGenerateIdeas = useCallback(async (subject: Subject) => {
    setIdeaSubject(subject);
    setIsModalOpen(true);
    setIsLoading(true);
    setGeneratedIdeas([]);
    const ideas = await generateTopicIdeas(subject.name);
    setGeneratedIdeas(ideas);
    setIsLoading(false);
  }, []);

  const addTopicFromIdea = (idea: string) => {
      if (!ideaSubject) return;
      const newTopic: CourseTopic = {
          id: `t${Date.now()}`,
          subjectId: ideaSubject.id,
          title: idea,
          status: TopicStatus.NOT_STARTED
      };
      setData(prevData => ({
          ...prevData,
          topics: [...prevData.topics, newTopic]
      }));
  };

  const subjectTopics = data.topics.filter(t => t.subjectId === activeSubject.id);
  const completedTopics = subjectTopics.filter(t => t.status === TopicStatus.COMPLETED).length;
  const progress = subjectTopics.length > 0 ? (completedTopics / subjectTopics.length) * 100 : 0;
  
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Course Progress Tracker</h1>
      
      <div className="mb-6 bg-white p-2 rounded-lg shadow-sm flex space-x-2">
        {data.subjects.map(subject => (
          <button 
            key={subject.id}
            onClick={() => setActiveSubject(subject)}
            className={`w-full py-2 px-4 rounded-md text-sm font-semibold transition-colors ${
              activeSubject.id === subject.id ? `${subject.color} text-white` : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {subject.name}
          </button>
        ))}
      </div>

      <Card>
        <div className="flex justify-between items-center mb-4">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">{activeSubject.name}</h2>
                <p className="text-gray-500">{completedTopics} of {subjectTopics.length} topics completed</p>
            </div>
            <button
                onClick={() => handleGenerateIdeas(activeSubject)}
                className="flex items-center bg-amber-500 text-white px-4 py-2 rounded-lg hover:bg-amber-600 transition-colors shadow"
            >
                <LightbulbIcon className="w-5 h-5 mr-2" />
                Generate Ideas
            </button>
        </div>
        <ProgressBar progress={progress} colorClass={activeSubject.color} />

        <div className="mt-6 space-y-3">
          {subjectTopics.map(topic => (
            <div key={topic.id} className="p-4 bg-gray-50 rounded-lg flex justify-between items-center">
              <p className="font-medium text-gray-700">{topic.title}</p>
              <select 
                value={topic.status}
                onChange={(e) => handleUpdateStatus(topic.id, e.target.value as TopicStatus)}
                className="border-gray-300 rounded-md shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 text-sm"
              >
                {Object.values(TopicStatus).map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </Card>
      
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Topic Ideas for ${ideaSubject?.name}`}>
        {isLoading ? (
            <div className="flex justify-center items-center h-48">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-500"></div>
            </div>
        ) : (
            <ul className="space-y-3">
                {generatedIdeas.map((idea, index) => (
                    <li key={index} className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
                        <span className="text-gray-800">{idea}</span>
                        <button 
                            onClick={() => addTopicFromIdea(idea)}
                            className="text-sm bg-indigo-500 text-white px-3 py-1 rounded-md hover:bg-indigo-600"
                        >
                            Add
                        </button>
                    </li>
                ))}
            </ul>
        )}
      </Modal>

    </div>
  );
};

export default ProgressScreen;
