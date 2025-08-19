import React from 'react';
import { Curriculum } from '../types/curriculum';
import { useCurriculum } from '../hooks/useCurriculum';

interface CurriculumMindmapProps {
  curriculums: Curriculum[];
  selectedCurriculum: string | null;
  onCurriculumSelect: (curriculumId: string) => void;
}

const CurriculumMindmap: React.FC<CurriculumMindmapProps> = ({
  curriculums,
  selectedCurriculum,
  onCurriculumSelect,
}) => {
  const { createCurriculum } = useCurriculum();
  const [isAddingCurriculum, setIsAddingCurriculum] = React.useState(false);
  const [newCurriculumName, setNewCurriculumName] = React.useState('');
  const [newCurriculumDescription, setNewCurriculumDescription] = React.useState('');

  const handleAddCurriculum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCurriculumName.trim()) return;

    const success = await createCurriculum({
      name: newCurriculumName,
      description: newCurriculumDescription,
    });

    if (success) {
      setNewCurriculumName('');
      setNewCurriculumDescription('');
      setIsAddingCurriculum(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Curriculum Mindmap</h2>
        <button
          onClick={() => setIsAddingCurriculum(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add Curriculum
        </button>
      </div>

      {curriculums.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🗺️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Curriculums Yet</h3>
          <p className="text-gray-600 mb-6">Create your first curriculum to get started</p>
          <button
            onClick={() => setIsAddingCurriculum(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create First Curriculum
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {curriculums.map((curriculum) => (
            <div
              key={curriculum.id}
              className={`bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg ${
                selectedCurriculum === curriculum.id
                  ? 'ring-2 ring-blue-500 bg-blue-50'
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => onCurriculumSelect(curriculum.id)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">📚</div>
                <div className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {curriculum.grades.length} grades
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {curriculum.name}
              </h3>
              {curriculum.description && (
                <p className="text-gray-600 text-sm mb-4">{curriculum.description}</p>
              )}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Grades:</span>
                  <span>{curriculum.grades.length}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Books:</span>
                  <span>
                    {curriculum.grades.reduce((sum, grade) => sum + grade.books.length, 0)}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Units:</span>
                  <span>
                    {curriculum.grades.reduce(
                      (sum, grade) =>
                        sum + grade.books.reduce((bookSum, book) => bookSum + book.units.length, 0),
                      0
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Lessons:</span>
                  <span>
                    {curriculum.grades.reduce(
                      (sum, grade) =>
                        sum +
                        grade.books.reduce((bookSum, book) =>
                          bookSum +
                          book.units.reduce(
                            (unitSum, unit) => unitSum + unit.lessons.length,
                            0
                          ),
                          0
                        ),
                      0
                    )}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Curriculum Modal */}
      {isAddingCurriculum && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Curriculum</h3>
              <form onSubmit={handleAddCurriculum}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={newCurriculumName}
                    onChange={(e) => setNewCurriculumName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter curriculum name"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newCurriculumDescription}
                    onChange={(e) => setNewCurriculumDescription(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    placeholder="Enter curriculum description"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsAddingCurriculum(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add Curriculum
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CurriculumMindmap;