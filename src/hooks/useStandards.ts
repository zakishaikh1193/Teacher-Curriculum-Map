import { useState, useEffect } from 'react';
import { Standard, StandardCode } from '../types/curriculum';
import { API_ENDPOINTS, apiHelpers } from '../lib/axiosConfig';

export const useStandards = () => {
  const [standards, setStandards] = useState<Standard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all standards with their codes
  const fetchStandards = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiHelpers.get(API_ENDPOINTS.standards.getAll);
      
      if (response.success) {
        // Transform the backend data to match our frontend types
        const transformedStandards = response.data.map((standard: any) => ({
          id: (standard.id || '').toString(),
          name: standard.name || '',
          description: standard.description || '',
          codes: standard.codes ? standard.codes.map((code: any) => ({
            id: (code.id || '').toString(),
            code: code.code || '',
            title: code.title || '',
            description: code.description || '',
            level: code.level || '',
          })) : [],
        }));
        
        setStandards(transformedStandards);
      } else {
        setError(response.error || 'Failed to fetch standards');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch standards');
    } finally {
      setLoading(false);
    }
  };

  // Create new standard
  const createStandard = async (standard: Omit<Standard, 'id'>): Promise<Standard | null> => {
    try {
      setError(null);
      
      const response = await apiHelpers.post(API_ENDPOINTS.standards.create, {
        name: standard.name,
        description: standard.description,
      });
      
      if (response.success) {
        const newStandard: Standard = {
          id: response.data.id.toString(),
          name: response.data.name,
          description: response.data.description,
          codes: [],
        };
        
        setStandards(prev => [...prev, newStandard]);
        return newStandard;
      } else {
        setError(response.error || 'Failed to create standard');
        return null;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create standard');
      return null;
    }
  };

  // Update standard
  const updateStandard = async (id: string, updates: Partial<Standard>): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await apiHelpers.put(API_ENDPOINTS.standards.update(id), {
        name: updates.name,
        description: updates.description,
      });
      
      if (response.success) {
        setStandards(prev => prev.map(standard => 
          standard.id === id 
            ? { ...standard, ...updates }
            : standard
        ));
        return true;
      } else {
        setError(response.error || 'Failed to update standard');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update standard');
      return false;
    }
  };

  // Delete standard
  const deleteStandard = async (id: string): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await apiHelpers.delete(API_ENDPOINTS.standards.delete(id));
      
      if (response.success) {
        setStandards(prev => prev.filter(standard => standard.id !== id));
        return true;
      } else {
        setError(response.error || 'Failed to delete standard');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete standard');
      return false;
    }
  };

  // Add standard code
  const addStandardCode = async (standardId: string, code: Omit<StandardCode, 'id'>): Promise<StandardCode | null> => {
    try {
      setError(null);
      
      const response = await apiHelpers.post(API_ENDPOINTS.standards.addCode(standardId), {
        code: code.code,
        title: code.title,
        description: code.description,
        level: code.level,
      });
      
      if (response.success) {
        const newCode: StandardCode = {
          id: response.data.id.toString(),
          code: response.data.code,
          title: response.data.title,
          description: response.data.description,
          level: response.data.level,
        };
        
        setStandards(prev => prev.map(standard => 
          standard.id === standardId
            ? { ...standard, codes: [...standard.codes, newCode] }
            : standard
        ));
        
        return newCode;
      } else {
        setError(response.error || 'Failed to add standard code');
        return null;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to add standard code');
      return null;
    }
  };

  // Update standard code
  const updateStandardCode = async (standardId: string, codeId: string, updates: Partial<StandardCode>): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await apiHelpers.put(API_ENDPOINTS.standards.updateCode(standardId, codeId), {
        code: updates.code,
        title: updates.title,
        description: updates.description,
        level: updates.level,
      });
      
      if (response.success) {
        setStandards(prev => prev.map(standard => 
          standard.id === standardId
            ? {
                ...standard,
                codes: standard.codes.map(code =>
                  code.id === codeId ? { ...code, ...updates } : code
                )
              }
            : standard
        ));
        return true;
      } else {
        setError(response.error || 'Failed to update standard code');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update standard code');
      return false;
    }
  };

  // Delete standard code
  const deleteStandardCode = async (standardId: string, codeId: string): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await apiHelpers.delete(API_ENDPOINTS.standards.deleteCode(standardId, codeId));
      
      if (response.success) {
        setStandards(prev => prev.map(standard => 
          standard.id === standardId
            ? {
                ...standard,
                codes: standard.codes.filter(code => code.id !== codeId)
              }
            : standard
        ));
        return true;
      } else {
        setError(response.error || 'Failed to delete standard code');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete standard code');
      return false;
    }
  };

  // Get standards mapping
  const getStandardsMapping = async () => {
    try {
      setError(null);
      
      const response = await apiHelpers.get(API_ENDPOINTS.standards.getMapping);
      
      if (response.success) {
        return response.data;
      } else {
        setError(response.error || 'Failed to fetch standards mapping');
        return [];
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch standards mapping');
      return [];
    }
  };

  // Load standards on mount
  useEffect(() => {
    fetchStandards();
  }, []);

  return {
    standards,
    loading,
    error,
    fetchStandards,
    createStandard,
    updateStandard,
    deleteStandard,
    addStandardCode,
    updateStandardCode,
    deleteStandardCode,
    getStandardsMapping,
  };
};
