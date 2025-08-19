import React from 'react';
import { Curriculum } from '../types/curriculum';

interface SidebarProps {
  selectedView: string;
  onViewChange: (view: string) => void;
  curriculums: Curriculum[];
  selectedCurriculum: string | null;
  onCurriculumSelect: (curriculumId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  selectedView,
  onViewChange,
  curriculums,
  selectedCurriculum,
  onCurriculumSelect,
}) => {
  const menuItems = [
    { id: 'mindmap', label: 'Curriculum Mindmap', icon: '🗺️' },
    { id: 'grid', label: 'Curriculum Grid', icon: '📊' },
    { id: 'standards', label: 'Standards Management', icon: '📚' },
    { id: 'activity-types', label: 'Activity Types', icon: '🎯' },
    { id: 'content-editor', label: 'Content Editor', icon: '✏️' },
    { id: 'learning-objectives', label: 'Learning Objectives', icon: '🎓' },
    { id: 'standards-report', label: 'Standards Report', icon: '📈' },
    { id: 'logo-uploader', label: 'Logo Uploader', icon: '🖼️' },
    { id: 'shareable-links', label: 'Shareable Links', icon: '🔗' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-800">Curriculum Manager</h1>
        <p className="text-sm text-gray-600 mt-1">Educational Standards & Content</p>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                selectedView === item.id
                  ? 'bg-blue-100 text-blue-700 border border-blue-200'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-lg">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </div>
            </button>
          ))}
        </div>
      </nav>

      {/* Curriculum Selector */}
      <div className="p-4 border-t border-gray-200">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Select Curriculum</h3>
        <div className="space-y-2">
          {curriculums.length === 0 ? (
            <div className="text-sm text-gray-500 text-center py-2">
              No curriculums available
            </div>
          ) : (
            curriculums.map((curriculum) => (
              <button
                key={curriculum.id}
                onClick={() => onCurriculumSelect(curriculum.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                  selectedCurriculum === curriculum.id
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <span className="text-sm">📖</span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{curriculum.name}</div>
                    {curriculum.description && (
                      <div className="text-xs text-gray-500 truncate">
                        {curriculum.description}
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          <p>Teacher Curriculum Management System</p>
          <p className="mt-1">v1.0.0</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;