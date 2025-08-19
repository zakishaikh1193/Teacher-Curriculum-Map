import { useState, useEffect } from 'react';
import { Curriculum, Grade, Book, Unit, Lesson, Stage, Activity } from '../types/curriculum';
import { API_ENDPOINTS, apiHelpers } from '../lib/axiosConfig';

export const useCurriculum = () => {
  const [curriculums, setCurriculums] = useState<Curriculum[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch all curriculums
  const fetchCurriculums = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiHelpers.get(API_ENDPOINTS.curriculums.getAll);
      
                   if (response.success) {
               // Transform the backend data to match our frontend types
               const transformedCurriculums = response.data.map((curriculum: any) => ({
                 id: (curriculum.id || '').toString(),
                 name: curriculum.name || '',
                 description: curriculum.description || '',
                 grades: [], // Will be populated when fetching individual curriculum
               }));
               
               setCurriculums(transformedCurriculums);
             } else {
        setError(response.error || 'Failed to fetch curriculums');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch curriculums');
    } finally {
      setLoading(false);
    }
  };

  // Fetch curriculum by ID with full hierarchy
  const fetchCurriculumById = async (id: string): Promise<Curriculum | null> => {
    try {
      setError(null);
      
      const response = await apiHelpers.get(API_ENDPOINTS.curriculums.getById(id));
      
                   if (response.success) {
               const curriculumData = response.data;
               
               // Transform the backend data to match our frontend types
               const curriculum: Curriculum = {
                 id: (curriculumData.id || '').toString(),
                 name: curriculumData.name || '',
                 description: curriculumData.description || '',
                 grades: curriculumData.grades ? curriculumData.grades.map((grade: any) => ({
                   id: (grade.id || '').toString(),
                   name: grade.name || '',
                   learningObjectives: grade.learning_objectives || [],
                   duration: grade.duration || '',
                   books: grade.books ? grade.books.map((book: any) => ({
                     id: (book.id || '').toString(),
                     name: book.name || '',
                     learningObjectives: book.learning_objectives || [],
                     duration: book.duration || '',
                     units: book.units ? book.units.map((unit: any) => ({
                       id: (unit.id || '').toString(),
                       name: unit.name || '',
                       learningObjectives: unit.learning_objectives || [],
                       totalTime: unit.total_time || '',
                       lessons: unit.lessons ? unit.lessons.map((lesson: any) => ({
                         id: (lesson.id || '').toString(),
                         name: lesson.name || '',
                         learningObjectives: lesson.learning_objectives || [],
                         duration: lesson.duration || '',
                         stages: lesson.stages ? lesson.stages.map((stage: any) => ({
                           id: (stage.id || '').toString(),
                           name: stage.name || '',
                           learningObjectives: stage.learning_objectives || [],
                           duration: stage.duration || '',
                           activities: stage.activities ? stage.activities.map((activity: any) => ({
                             id: (activity.id || '').toString(),
                             name: activity.name || '',
                             type: activity.type || '',
                             learningObjectives: activity.learning_objectives || [],
                             duration: activity.duration || '',
                           })) : [],
                         })) : [],
                       })) : [],
                     })) : [],
                   })) : [],
                 })) : [],
               };
               
               return curriculum;
             } else {
        setError(response.error || 'Failed to fetch curriculum');
        return null;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch curriculum');
      return null;
    }
  };

  // Create new curriculum
  const createCurriculum = async (curriculum: Omit<Curriculum, 'id'>): Promise<Curriculum | null> => {
    try {
      setError(null);
      
      const response = await apiHelpers.post(API_ENDPOINTS.curriculums.create, {
        name: curriculum.name,
        description: curriculum.description,
      });
      
      if (response.success) {
        const newCurriculum: Curriculum = {
          id: response.data.id.toString(),
          name: response.data.name,
          description: response.data.description,
          grades: [],
        };
        
        setCurriculums(prev => [...prev, newCurriculum]);
        return newCurriculum;
      } else {
        setError(response.error || 'Failed to create curriculum');
        return null;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to create curriculum');
      return null;
    }
  };

  // Update curriculum
  const updateCurriculum = async (id: string, updates: Partial<Curriculum>): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await apiHelpers.put(API_ENDPOINTS.curriculums.update(id), {
        name: updates.name,
        description: updates.description,
      });
      
      if (response.success) {
        setCurriculums(prev => prev.map(curriculum => 
          curriculum.id === id 
            ? { ...curriculum, ...updates }
            : curriculum
        ));
        return true;
      } else {
        setError(response.error || 'Failed to update curriculum');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to update curriculum');
      return false;
    }
  };

  // Delete curriculum
  const deleteCurriculum = async (id: string): Promise<boolean> => {
    try {
      setError(null);
      
      const response = await apiHelpers.delete(API_ENDPOINTS.curriculums.delete(id));
      
      if (response.success) {
        setCurriculums(prev => prev.filter(curriculum => curriculum.id !== id));
        return true;
      } else {
        setError(response.error || 'Failed to delete curriculum');
        return false;
      }
    } catch (err: any) {
      setError(err.message || 'Failed to delete curriculum');
      return false;
    }
  };

  // Load curriculums on mount
  useEffect(() => {
    fetchCurriculums();
  }, []);

  return {
    curriculums,
    loading,
    error,
    fetchCurriculums,
    fetchCurriculumById,
    createCurriculum,
    updateCurriculum,
    deleteCurriculum,
  };
};