
import React from 'react';
import { Screen } from '../../constants';
import { DashboardIcon, ScheduleIcon, ProgressIcon, EvaluationIcon, DocumentsIcon, GithubIcon } from '../common/Icons';

interface SidebarProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: DashboardIcon },
  { id: 'schedule', label: 'Schedule', icon: ScheduleIcon },
  { id: 'progress', label: 'Progress', icon: ProgressIcon },
  { id: 'evaluation', label: 'Evaluation', icon: EvaluationIcon },
  { id: 'documents', label: 'Documents', icon: DocumentsIcon },
  { id: 'github', label: 'GitHub Repo', icon: GithubIcon },
];

// FIX: Moved NavItem outside of Sidebar component to prevent re-creation on each render and improve performance.
const NavItem: React.FC<{
  item: typeof NAV_ITEMS[0];
  isActive: boolean;
  onClick: () => void;
}> = ({ item, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
        isActive
          ? 'bg-indigo-600 text-white shadow-lg'
          : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
      }`}
    >
      <item.icon className="w-6 h-6 mr-3" />
      <span className="hidden md:block">{item.label}</span>
    </button>
  );
};

// FIX: Moved MobileNavItem outside of Sidebar component to prevent re-creation on each render and improve performance.
const MobileNavItem: React.FC<{
  item: typeof NAV_ITEMS[0];
  isActive: boolean;
  onClick: () => void;
}> = ({ item, isActive, onClick }) => {
  return (
      <button
          onClick={onClick}
          className={`flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs transition-colors duration-200 ${
              isActive ? 'text-indigo-600' : 'text-gray-500 hover:text-indigo-500'
          }`}
      >
          <item.icon className="w-6 h-6 mb-1" />
          <span>{item.label}</span>
      </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ activeScreen, setActiveScreen }) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 p-4 bg-gray-100 border-r border-gray-200">
        <div className="flex items-center mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl mr-3">
                M
            </div>
            <h1 className="text-xl font-bold text-gray-800">Mindful Mentor</h1>
        </div>
        <nav className="flex flex-col space-y-2">
          {NAV_ITEMS.map((item) => (
            <NavItem 
                key={item.id} 
                item={item} 
                isActive={activeScreen === item.id}
                onClick={() => setActiveScreen(item.id as Screen)}
            />
          ))}
        </nav>
      </aside>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg flex justify-around">
        {NAV_ITEMS.map((item) => (
          <MobileNavItem 
            key={item.id} 
            item={item} 
            isActive={activeScreen === item.id}
            onClick={() => setActiveScreen(item.id as Screen)}
            />
        ))}
      </nav>
    </>
  );
};

export default Sidebar;
