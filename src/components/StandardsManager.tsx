import React, { useState } from 'react';
import { Standard, StandardCode } from '../types/curriculum';
import { useStandards } from '../hooks/useStandards';

const StandardsManager: React.FC = () => {
  const {
    standards,
    loading,
    error,
    createStandard,
    updateStandard,
    deleteStandard,
    addStandardCode,
    updateStandardCode,
    deleteStandardCode,
  } = useStandards();

  const [selectedStandard, setSelectedStandard] = useState<Standard | null>(null);
  const [isAddingStandard, setIsAddingStandard] = useState(false);
  const [isAddingCode, setIsAddingCode] = useState(false);
  const [editingStandard, setEditingStandard] = useState<Standard | null>(null);
  const [editingCode, setEditingCode] = useState<StandardCode | null>(null);

  // Form states for adding/editing standards
  const [standardForm, setStandardForm] = useState({
    name: '',
    description: '',
  });

  // Form states for adding/editing codes
  const [codeForm, setCodeForm] = useState({
    code: '',
    title: '',
    description: '',
    level: '',
  });

  const handleAddStandard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!standardForm.name.trim()) return;

    const success = await createStandard({
      name: standardForm.name,
      description: standardForm.description,
    });

    if (success) {
      setStandardForm({ name: '', description: '' });
      setIsAddingStandard(false);
    }
  };

  const handleUpdateStandard = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStandard || !standardForm.name.trim()) return;

    const success = await updateStandard(editingStandard.id, {
      name: standardForm.name,
      description: standardForm.description,
    });

    if (success) {
      setStandardForm({ name: '', description: '' });
      setEditingStandard(null);
    }
  };

  const handleDeleteStandard = async (standardId: string) => {
    if (window.confirm('Are you sure you want to delete this standard?')) {
      await deleteStandard(standardId);
      if (selectedStandard?.id === standardId) {
        setSelectedStandard(null);
      }
    }
  };

  const handleAddCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStandard || !codeForm.code.trim() || !codeForm.title.trim()) return;

    const success = await addStandardCode(selectedStandard.id, {
      code: codeForm.code,
      title: codeForm.title,
      description: codeForm.description,
      level: codeForm.level,
    });

    if (success) {
      setCodeForm({ code: '', title: '', description: '', level: '' });
      setIsAddingCode(false);
    }
  };

  const handleUpdateCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStandard || !editingCode || !codeForm.code.trim() || !codeForm.title.trim()) return;

    const success = await updateStandardCode(selectedStandard.id, editingCode.id, {
      code: codeForm.code,
      title: codeForm.title,
      description: codeForm.description,
      level: codeForm.level,
    });

    if (success) {
      setCodeForm({ code: '', title: '', description: '', level: '' });
      setEditingCode(null);
    }
  };

  const handleDeleteCode = async (codeId: string) => {
    if (!selectedStandard) return;
    
    if (window.confirm('Are you sure you want to delete this standard code?')) {
      await deleteStandardCode(selectedStandard.id, codeId);
    }
  };

  const startEditStandard = (standard: Standard) => {
    setEditingStandard(standard);
    setStandardForm({
      name: standard.name,
      description: standard.description || '',
    });
  };

  const startEditCode = (code: StandardCode) => {
    setEditingCode(code);
    setCodeForm({
      code: code.code,
      title: code.title,
      description: code.description || '',
      level: code.level || '',
    });
  };

  const cancelEdit = () => {
    setEditingStandard(null);
    setEditingCode(null);
    setStandardForm({ name: '', description: '' });
    setCodeForm({ code: '', title: '', description: '', level: '' });
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Error loading standards</h3>
              <div className="mt-2 text-sm text-red-700">{error}</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Standards Management</h2>
        <button
          onClick={() => setIsAddingStandard(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add Standard
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Standards List */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow">
            <div className="px-4 py-5 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Standards</h3>
            </div>
            <div className="divide-y divide-gray-200">
              {standards.map((standard) => (
                <div
                  key={standard.id}
                  className={`px-4 py-3 cursor-pointer hover:bg-gray-50 ${
                    selectedStandard?.id === standard.id ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                  }`}
                  onClick={() => setSelectedStandard(standard)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900">{standard.name}</h4>
                      {standard.description && (
                        <p className="text-sm text-gray-500 mt-1">{standard.description}</p>
                      )}
                      <p className="text-xs text-gray-400 mt-1">{standard.codes.length} codes</p>
                    </div>
                    <div className="flex space-x-2 ml-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          startEditStandard(standard);
                        }}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteStandard(standard.id);
                        }}
                        className="text-gray-400 hover:text-red-600"
                      >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Standard Codes */}
        <div className="lg:col-span-2">
          {selectedStandard ? (
            <div className="bg-white rounded-lg shadow">
              <div className="px-4 py-5 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{selectedStandard.name}</h3>
                    {selectedStandard.description && (
                      <p className="text-sm text-gray-500 mt-1">{selectedStandard.description}</p>
                    )}
                  </div>
                  <button
                    onClick={() => setIsAddingCode(true)}
                    className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors text-sm"
                  >
                    Add Code
                  </button>
                </div>
              </div>
              <div className="p-4">
                <div className="space-y-3">
                  {selectedStandard.codes.map((code) => (
                    <div key={code.id} className="border border-gray-200 rounded-md p-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-medium text-gray-900">{code.code}</span>
                            {code.level && (
                              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                {code.level}
                              </span>
                            )}
                          </div>
                          <h4 className="text-sm font-medium text-gray-900 mt-1">{code.title}</h4>
                          {code.description && (
                            <p className="text-sm text-gray-500 mt-1">{code.description}</p>
                          )}
                        </div>
                        <div className="flex space-x-2 ml-2">
                          <button
                            onClick={() => startEditCode(code)}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDeleteCode(code.id)}
                            className="text-gray-400 hover:text-red-600"
                          >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                  {selectedStandard.codes.length === 0 && (
                    <div className="text-center py-8 text-gray-500">
                      No standard codes yet. Click "Add Code" to get started.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <h3 className="mt-2 text-sm font-medium text-gray-900">No standard selected</h3>
              <p className="mt-1 text-sm text-gray-500">Select a standard from the list to view its codes.</p>
            </div>
          )}
        </div>
      </div>

      {/* Add Standard Modal */}
      {isAddingStandard && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Standard</h3>
              <form onSubmit={handleAddStandard}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={standardForm.name}
                    onChange={(e) => setStandardForm({ ...standardForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={standardForm.description}
                    onChange={(e) => setStandardForm({ ...standardForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsAddingStandard(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Add Standard
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Standard Modal */}
      {editingStandard && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Standard</h3>
              <form onSubmit={handleUpdateStandard}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    value={standardForm.name}
                    onChange={(e) => setStandardForm({ ...standardForm, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={standardForm.description}
                    onChange={(e) => setStandardForm({ ...standardForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Update Standard
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Code Modal */}
      {isAddingCode && selectedStandard && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Standard Code</h3>
              <form onSubmit={handleAddCode}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Code</label>
                  <input
                    type="text"
                    value={codeForm.code}
                    onChange={(e) => setCodeForm({ ...codeForm, code: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={codeForm.title}
                    onChange={(e) => setCodeForm({ ...codeForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={codeForm.description}
                    onChange={(e) => setCodeForm({ ...codeForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                  <input
                    type="text"
                    value={codeForm.level}
                    onChange={(e) => setCodeForm({ ...codeForm, level: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., K-2, 3-5"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsAddingCode(false)}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    Add Code
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Edit Code Modal */}
      {editingCode && selectedStandard && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Edit Standard Code</h3>
              <form onSubmit={handleUpdateCode}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Code</label>
                  <input
                    type="text"
                    value={codeForm.code}
                    onChange={(e) => setCodeForm({ ...codeForm, code: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={codeForm.title}
                    onChange={(e) => setCodeForm({ ...codeForm, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={codeForm.description}
                    onChange={(e) => setCodeForm({ ...codeForm, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Level</label>
                  <input
                    type="text"
                    value={codeForm.level}
                    onChange={(e) => setCodeForm({ ...codeForm, level: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., K-2, 3-5"
                  />
                </div>
                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="px-4 py-2 text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Update Code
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

export default StandardsManager;