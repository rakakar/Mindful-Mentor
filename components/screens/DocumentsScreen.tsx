
import React from 'react';
import { AppData, DocumentNote } from '../../types';
import Card from '../common/Card';
import { SUBJECT_MAP } from '../../constants';

interface DocumentsScreenProps {
  data: AppData;
}

const FileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const VideoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);

const NoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
);


const DocumentItem: React.FC<{ doc: DocumentNote }> = ({ doc }) => {
    const getIcon = () => {
        switch(doc.type) {
            case 'document': return <FileIcon />;
            case 'video': return <VideoIcon />;
            case 'note': return <NoteIcon />;
            default: return <FileIcon />;
        }
    };

    return (
        <a href={doc.url || '#'} target="_blank" rel="noopener noreferrer" className="block p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center">
                {getIcon()}
                <div className="ml-4 flex-grow">
                    <p className="font-semibold text-gray-800">{doc.title}</p>
                    {doc.isPrivate && <p className="text-xs text-gray-500">Private note</p>}
                    {doc.type === 'note' && !doc.isPrivate && <p className="text-sm text-gray-600 truncate">{doc.content}</p>}
                </div>
                {doc.isPrivate && <LockIcon />}
            </div>
        </a>
    );
};

const DocumentsScreen: React.FC<DocumentsScreenProps> = ({ data }) => {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Notes & Documents</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.subjects.map(subject => (
            <Card key={subject.id} title={subject.name} className="flex flex-col">
                <div className="space-y-3 flex-grow">
                    {data.documents.filter(doc => doc.subjectId === subject.id && !doc.isPrivate).map(doc => (
                       <DocumentItem key={doc.id} doc={doc} />
                    ))}
                </div>
            </Card>
        ))}
      </div>
      
      <div className="mt-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Private Teacher Notes</h2>
           <Card>
              <div className="space-y-3">
                  {data.documents.filter(doc => doc.isPrivate).map(doc => (
                      <DocumentItem key={doc.id} doc={doc} />
                  ))}
              </div>
           </Card>
      </div>

    </div>
  );
};

export default DocumentsScreen;
