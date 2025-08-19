import React from 'react';
import { Curriculum } from '../types/curriculum';

interface CurriculumGridViewProps {
  curriculums: Curriculum[];
  selectedCurriculum: string | null;
  onCurriculumSelect: (curriculumId: string) => void;
}

const CurriculumGridView: React.FC<CurriculumGridViewProps> = ({
  curriculums,
  selectedCurriculum,
  onCurriculumSelect,
}) => {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Curriculum Grid View</h2>
        <p className="text-gray-600 mt-1">Overview of all curriculums and their structure</p>
      </div>

      {curriculums.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📊</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Curriculums Available</h3>
          <p className="text-gray-600">Create curriculums to see them in grid view</p>
        </div>
      ) : (
        <div className="space-y-6">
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
              {/* Curriculum Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">📚</div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900">{curriculum.name}</h3>
                    {curriculum.description && (
                      <p className="text-gray-600 text-sm">{curriculum.description}</p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">
                    {curriculum.grades.length} grades
                  </div>
                  <div className="text-xs text-gray-400">
                    {curriculum.grades.reduce((sum, grade) => sum + grade.books.length, 0)} books
                  </div>
                </div>
              </div>

              {/* Grades Grid */}
              {curriculum.grades.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {curriculum.grades.map((grade) => (
                    <div key={grade.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <div className="text-xl">🎓</div>
                          <h4 className="font-semibold text-gray-900">{grade.name}</h4>
                        </div>
                        <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          {grade.books.length} books
                        </div>
                      </div>

                      {/* Books List */}
                      {grade.books.length > 0 ? (
                        <div className="space-y-2">
                          {grade.books.map((book) => (
                            <div key={book.id} className="bg-white rounded p-3 border border-gray-200">
                              <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center space-x-2">
                                  <div className="text-sm">📖</div>
                                  <h5 className="font-medium text-gray-900 text-sm">{book.name}</h5>
                                </div>
                                <div className="text-xs text-gray-500">
                                  {book.units.length} units
                                </div>
                              </div>

                              {/* Units List */}
                              {book.units.length > 0 && (
                                <div className="ml-6 space-y-1">
                                  {book.units.map((unit) => (
                                    <div key={unit.id} className="flex items-center justify-between text-xs">
                                      <div className="flex items-center space-x-1">
                                        <div className="text-xs">📄</div>
                                        <span className="text-gray-700">{unit.name}</span>
                                      </div>
                                      <div className="flex items-center space-x-2 text-gray-500">
                                        <span>{unit.lessons.length} lessons</span>
                                        {unit.totalTime && (
                                          <span className="bg-gray-100 px-1 rounded">
                                            {unit.totalTime}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-4 text-gray-500 text-sm">
                          No books in this grade
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-2xl mb-2">📚</div>
                  <p>No grades added to this curriculum yet</p>
                </div>
              )}

              {/* Statistics */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-blue-600">
                      {curriculum.grades.length}
                    </div>
                    <div className="text-xs text-gray-500">Grades</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">
                      {curriculum.grades.reduce((sum, grade) => sum + grade.books.length, 0)}
                    </div>
                    <div className="text-xs text-gray-500">Books</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">
                      {curriculum.grades.reduce(
                        (sum, grade) =>
                          sum + grade.books.reduce((bookSum, book) => bookSum + book.units.length, 0),
                        0
                      )}
                    </div>
                    <div className="text-xs text-gray-500">Units</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-purple-600">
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
                    </div>
                    <div className="text-xs text-gray-500">Lessons</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CurriculumGridView;