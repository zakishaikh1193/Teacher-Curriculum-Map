import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import CurriculumMindmap from './components/CurriculumMindmap';
import CurriculumGridView from './components/CurriculumGridView';
import StandardsManager from './components/StandardsManager';
import { ActivityTypesManager } from './components/ActivityTypesManager';
import { LearningObjectivesEditor } from './components/LearningObjectivesEditor';
import { StandardsReport } from './components/StandardsReport';
import { LogoUploader } from './components/LogoUploader';
import { ShareableLinks } from './components/ShareableLinks';
import { useCurriculum } from './hooks/useCurriculum';
import { useStandards } from './hooks/useStandards';

function App() {
  const [selectedView, setSelectedView] = useState('mindmap');
  const [selectedCurriculum, setSelectedCurriculum] = useState<string | null>(null);
  
  const { curriculums, loading: curriculumLoading, error: curriculumError } = useCurriculum();
  const { standards, loading: standardsLoading, error: standardsError } = useStandards();

  const handleCurriculumSelect = (curriculumId: string) => {
    setSelectedCurriculum(curriculumId);
  };



  const renderContent = () => {
    if (curriculumLoading || standardsLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
        </div>
      );
    }

    if (curriculumError || standardsError) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-red-600 mb-2">Error Loading Data</h2>
            <p className="text-gray-600">
              {curriculumError || standardsError}
            </p>
          </div>
        </div>
      );
    }

    switch (selectedView) {
      case 'mindmap':
        return (
          <CurriculumMindmap
            curriculums={curriculums}
            selectedCurriculum={selectedCurriculum}
            onCurriculumSelect={handleCurriculumSelect}
          />
        );
      case 'grid':
        return (
          <CurriculumGridView
            curriculums={curriculums}
            selectedCurriculum={selectedCurriculum}
            onCurriculumSelect={handleCurriculumSelect}
          />
        );
      case 'standards':
        return <StandardsManager />;
      case 'activity-types':
        return <ActivityTypesManager activityTypes={[]} onAddActivityType={() => {}} onUpdateActivityType={() => {}} onDeleteActivityType={() => {}} />;
      case 'content-editor':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className="text-xl font-semibold text-gray-600 mb-2">Content Editor</h2>
              <p className="text-gray-500">This component is being updated for backend integration</p>
            </div>
          </div>
        );
      case 'learning-objectives':
        return <LearningObjectivesEditor objectives={[]} onUpdate={() => {}} />;
      case 'standards-report':
        return <StandardsReport curriculums={curriculums} />;
      case 'logo-uploader':
        return <LogoUploader onLogoChange={() => {}} />;
      case 'shareable-links':
        return <ShareableLinks />;
      default:
        return (
          <CurriculumMindmap
            curriculums={curriculums}
            selectedCurriculum={selectedCurriculum}
            onCurriculumSelect={handleCurriculumSelect}
          />
        );
    }
  };

  return (
    <Router>
      <div className="flex h-screen bg-gray-100">
        <Sidebar
          selectedView={selectedView}
          onViewChange={setSelectedView}
          curriculums={curriculums}
          selectedCurriculum={selectedCurriculum}
          onCurriculumSelect={handleCurriculumSelect}
        />
        <main className="flex-1 overflow-auto">
          <div className="h-full">
            {renderContent()}
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;