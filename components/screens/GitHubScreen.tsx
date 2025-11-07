
import React, { useState, useEffect, useCallback } from 'react';
import { AppData } from '../../types';
import Card from '../common/Card';
import { GithubFile, fetchRepoContents, fetchFileContent } from '../../services/githubService';

// Reusable Modal component
const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode; }> = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-full flex flex-col">
                <div className="flex justify-between items-center p-4 border-b">
                    <h3 className="text-lg font-semibold text-gray-800 truncate">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-bold text-2xl">&times;</button>
                </div>
                <div className="p-5 overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

const FolderIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-sky-500" viewBox="0 0 20 20" fill="currentColor"><path d="M2 6a2 2 0 012-2h5l2 2h5a2 2 0 012 2v6a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" /></svg>;
const FileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>;

interface GitHubScreenProps {
  data: AppData;
  setData: React.Dispatch<React.SetStateAction<AppData>>;
}

const GitHubScreen: React.FC<GitHubScreenProps> = ({ data, setData }) => {
  const [repoInput, setRepoInput] = useState(data.githubRepo || '');
  const [files, setFiles] = useState<GithubFile[]>([]);
  const [currentPath, setCurrentPath] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [viewingFile, setViewingFile] = useState<GithubFile | null>(null);
  const [fileContent, setFileContent] = useState('');
  const [isModalLoading, setIsModalLoading] = useState(false);

  const handleSetRepo = () => {
    setData(prev => ({ ...prev, githubRepo: repoInput }));
    setCurrentPath(''); // Reset path when repo changes
  };

  const loadContents = useCallback(async () => {
    if (!data.githubRepo) return;
    setIsLoading(true);
    setError(null);
    try {
      const contents = await fetchRepoContents(data.githubRepo, currentPath);
      setFiles(contents);
    } catch (err) {
      setError('Could not fetch repository. Please check the path and ensure it is a public repository.');
    } finally {
      setIsLoading(false);
    }
  }, [data.githubRepo, currentPath]);

  useEffect(() => {
    loadContents();
  }, [loadContents]);

  const handleItemClick = async (item: GithubFile) => {
    if (item.type === 'dir') {
      setCurrentPath(item.path);
    } else {
      setViewingFile(item);
      setIsModalLoading(true);
      try {
        const content = await fetchFileContent(data.githubRepo!, item.path);
        setFileContent(content);
      } catch (e) {
        setFileContent('Error loading file content.');
      } finally {
        setIsModalLoading(false);
      }
    }
  };

  const navigateToPath = (path: string) => {
      setCurrentPath(path);
  }

  const breadcrumbs = ['root', ...currentPath.split('/')].filter(Boolean);

  if (!data.githubRepo) {
    return (
      <div className="p-4 sm:p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Connect GitHub Repository</h1>
        <Card>
          <div className="max-w-md mx-auto">
            <p className="text-gray-600 mb-4">Enter the path to a public GitHub repository to use as a file database for your course materials.</p>
            <div className="flex flex-col space-y-3">
              <label htmlFor="repo-path" className="font-medium text-gray-700">Repository Path</label>
              <input
                id="repo-path"
                type="text"
                value={repoInput}
                onChange={(e) => setRepoInput(e.target.value)}
                placeholder="e.g., openai/gym"
                className="p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <button
                onClick={handleSetRepo}
                className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 transition-colors"
              >
                Save Repository
              </button>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">GitHub: {data.githubRepo}</h1>
        <button
            onClick={() => setData(prev => ({...prev, githubRepo: null}))}
            className="text-sm text-indigo-600 hover:underline"
        >
            Change Repository
        </button>
      </div>
      <Card>
        <div className="mb-4 text-gray-500 text-sm">
            {breadcrumbs.map((crumb, index) => {
                const path = breadcrumbs.slice(1, index + 1).join('/');
                return (
                    <span key={index}>
                        <button onClick={() => navigateToPath(path)} className="hover:underline">{crumb}</button>
                        {index < breadcrumbs.length -1 && <span className="mx-1">/</span>}
                    </span>
                );
            })}
        </div>
        {isLoading && <p>Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {!isLoading && !error && (
            <ul className="space-y-2">
                {files.map(item => (
                    <li key={item.sha}>
                        <button onClick={() => handleItemClick(item)} className="w-full flex items-center p-2 text-left rounded-md hover:bg-gray-100">
                            {item.type === 'dir' ? <FolderIcon /> : <FileIcon />}
                            <span className="ml-3 font-medium text-gray-700">{item.name}</span>
                        </button>
                    </li>
                ))}
            </ul>
        )}
      </Card>

      <Modal isOpen={!!viewingFile} onClose={() => setViewingFile(null)} title={viewingFile?.name || ''}>
        {isModalLoading ? <p>Loading content...</p> : <pre className="whitespace-pre-wrap bg-gray-100 p-4 rounded-md text-sm font-mono">{fileContent}</pre>}
      </Modal>
    </div>
  );
};

export default GitHubScreen;
