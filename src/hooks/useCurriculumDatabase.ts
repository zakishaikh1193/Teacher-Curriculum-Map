import { useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { CurriculumData, Curriculum, Grade, Book, Unit, Lesson, Stage, Activity } from '../types/curriculum';

export function useCurriculumDatabase() {
  const [data, setData] = useState<CurriculumData>({ curriculums: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load all curriculum data
  const loadCurriculums = async () => {
    try {
      setLoading(true);
      setError(null);

      // Check if Supabase is configured
      if (!isSupabaseConfigured || !supabase) {
        setError('Missing Supabase environment variables. Please connect to Supabase first.');
        return;
      }

      // Validate Supabase URL format
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      if (supabaseUrl && !supabaseUrl.includes('supabase.co')) {
        setError('Invalid Supabase URL format. Please check your VITE_SUPABASE_URL environment variable.');
        return;
      }

      // Load all data with relationships
      const { data: curriculumsData, error: curriculumsError } = await supabase
        .from('curriculums')
        .select('*')
        .order('created_at', { ascending: true });

      if (curriculumsError) throw curriculumsError;

      const { data: gradesData, error: gradesError } = await supabase
        .from('grades')
        .select('*')
        .order('created_at', { ascending: true });

      if (gradesError) throw gradesError;

      const { data: booksData, error: booksError } = await supabase
        .from('books')
        .select('*')
        .order('created_at', { ascending: true });

      if (booksError) throw booksError;

      const { data: unitsData, error: unitsError } = await supabase
        .from('units')
        .select('*')
        .order('created_at', { ascending: true });

      if (unitsError) throw unitsError;

      const { data: lessonsData, error: lessonsError } = await supabase
        .from('lessons')
        .select('*')
        .order('created_at', { ascending: true });

      if (lessonsError) throw lessonsError;

      const { data: stagesData, error: stagesError } = await supabase
        .from('stages')
        .select('*')
        .order('created_at', { ascending: true });

      if (stagesError) throw stagesError;

      const { data: activitiesData, error: activitiesError } = await supabase
        .from('activities')
        .select('*')
        .order('created_at', { ascending: true });

      if (activitiesError) throw activitiesError;

      // Build nested structure
      const curriculums: Curriculum[] = curriculumsData.map(curriculum => ({
        id: curriculum.id,
        name: curriculum.name,
        description: curriculum.description,
        standards: [],
        grades: gradesData
          .filter(grade => grade.curriculum_id === curriculum.id)
          .map(grade => ({
            id: grade.id,
            name: grade.name,
            books: booksData
              .filter(book => book.grade_id === grade.id)
              .map(book => ({
                id: book.id,
                name: book.name,
                units: unitsData
                  .filter(unit => unit.book_id === book.id)
                  .map(unit => ({
                    id: unit.id,
                    name: unit.name,
                    learningObjectives: unit.learning_objectives || [],
                    totalTime: unit.total_time || '',
                    lessons: lessonsData
                      .filter(lesson => lesson.unit_id === unit.id)
                      .map(lesson => ({
                        id: lesson.id,
                        name: lesson.name,
                        learningObjectives: lesson.learning_objectives || [],
                        duration: lesson.duration || '',
                        stages: stagesData
                          .filter(stage => stage.lesson_id === lesson.id)
                          .map(stage => ({
                            id: stage.id,
                            name: stage.name,
                            learningObjectives: stage.learning_objectives || [],
                            duration: stage.duration || '',
                            activities: activitiesData
                              .filter(activity => activity.stage_id === stage.id)
                              .map(activity => ({
                                id: activity.id,
                                name: activity.name,
                                type: activity.type,
                                learningObjectives: activity.learning_objectives || [],
                                duration: activity.duration || ''
                              }))
                          }))
                      }))
                  }))
              }))
          }))
      }));

      setData({ curriculums });
    } catch (err) {
      console.error('Error loading curriculums:', err);
      if (err instanceof TypeError && err.message.includes('Failed to fetch')) {
        setError('Unable to connect to Supabase. Please check your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables, then restart the development server.');
      } else {
        setError(err instanceof Error ? err.message : 'Failed to load curriculums');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCurriculums();
  }, []);

  // Curriculum operations
  const addCurriculum = async (name: string, description?: string) => {
    try {
      const { data: newCurriculum, error } = await supabase
        .from('curriculums')
        .insert({ name, description: description || '' })
        .select()
        .single();

      if (error) throw error;

      await loadCurriculums();
      return newCurriculum.id;
    } catch (err) {
      console.error('Error adding curriculum:', err);
      setError(err instanceof Error ? err.message : 'Failed to add curriculum');
    }
  };

  const updateCurriculum = async (curriculumId: string, updates: Partial<Curriculum>) => {
    try {
      const { error } = await supabase
        .from('curriculums')
        .update({ 
          name: updates.name,
          description: updates.description,
          updated_at: new Date().toISOString()
        })
        .eq('id', curriculumId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating curriculum:', err);
      setError(err instanceof Error ? err.message : 'Failed to update curriculum');
    }
  };

  const deleteCurriculum = async (curriculumId: string) => {
    try {
      const { error } = await supabase
        .from('curriculums')
        .delete()
        .eq('id', curriculumId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting curriculum:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete curriculum');
    }
  };

  // Grade operations
  const addGrade = async (curriculumId: string, name: string) => {
    try {
      const { error } = await supabase
        .from('grades')
        .insert({ curriculum_id: curriculumId, name });

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error adding grade:', err);
      setError(err instanceof Error ? err.message : 'Failed to add grade');
    }
  };

  const updateGrade = async (curriculumId: string, gradeId: string, updates: Partial<Grade>) => {
    try {
      const { error } = await supabase
        .from('grades')
        .update({ 
          name: updates.name,
          updated_at: new Date().toISOString()
        })
        .eq('id', gradeId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating grade:', err);
      setError(err instanceof Error ? err.message : 'Failed to update grade');
    }
  };

  const deleteGrade = async (curriculumId: string, gradeId: string) => {
    try {
      const { error } = await supabase
        .from('grades')
        .delete()
        .eq('id', gradeId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting grade:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete grade');
    }
  };

  // Book operations
  const addBook = async (curriculumId: string, gradeId: string, name: string) => {
    try {
      const { error } = await supabase
        .from('books')
        .insert({ grade_id: gradeId, name });

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error adding book:', err);
      setError(err instanceof Error ? err.message : 'Failed to add book');
    }
  };

  const updateBook = async (curriculumId: string, gradeId: string, bookId: string, updates: Partial<Book>) => {
    try {
      const { error } = await supabase
        .from('books')
        .update({ 
          name: updates.name,
          updated_at: new Date().toISOString()
        })
        .eq('id', bookId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating book:', err);
      setError(err instanceof Error ? err.message : 'Failed to update book');
    }
  };

  const deleteBook = async (curriculumId: string, gradeId: string, bookId: string) => {
    try {
      const { error } = await supabase
        .from('books')
        .delete()
        .eq('id', bookId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting book:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete book');
    }
  };

  // Unit operations
  const addUnit = async (curriculumId: string, gradeId: string, bookId: string, name: string) => {
    try {
      const { error } = await supabase
        .from('units')
        .insert({ book_id: bookId, name });

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error adding unit:', err);
      setError(err instanceof Error ? err.message : 'Failed to add unit');
    }
  };

  const updateUnit = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, updates: Partial<Unit>) => {
    try {
      const { error } = await supabase
        .from('units')
        .update({ 
          name: updates.name,
          learning_objectives: updates.learningObjectives,
          total_time: updates.totalTime,
          updated_at: new Date().toISOString()
        })
        .eq('id', unitId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating unit:', err);
      setError(err instanceof Error ? err.message : 'Failed to update unit');
    }
  };

  const deleteUnit = async (curriculumId: string, gradeId: string, bookId: string, unitId: string) => {
    try {
      const { error } = await supabase
        .from('units')
        .delete()
        .eq('id', unitId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting unit:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete unit');
    }
  };

  // Lesson operations
  const addLesson = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, name: string) => {
    try {
      const { error } = await supabase
        .from('lessons')
        .insert({ unit_id: unitId, name });

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error adding lesson:', err);
      setError(err instanceof Error ? err.message : 'Failed to add lesson');
    }
  };

  const updateLesson = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, updates: Partial<Lesson>) => {
    try {
      const { error } = await supabase
        .from('lessons')
        .update({ 
          name: updates.name,
          learning_objectives: updates.learningObjectives,
          duration: updates.duration,
          updated_at: new Date().toISOString()
        })
        .eq('id', lessonId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating lesson:', err);
      setError(err instanceof Error ? err.message : 'Failed to update lesson');
    }
  };

  const deleteLesson = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string) => {
    try {
      const { error } = await supabase
        .from('lessons')
        .delete()
        .eq('id', lessonId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting lesson:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete lesson');
    }
  };

  // Stage operations
  const addStage = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, stageName: string) => {
    try {
      const { error } = await supabase
        .from('stages')
        .insert({ lesson_id: lessonId, name: stageName });

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error adding stage:', err);
      setError(err instanceof Error ? err.message : 'Failed to add stage');
    }
  };

  const updateStage = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, stageId: string, updates: Partial<Stage>) => {
    try {
      const { error } = await supabase
        .from('stages')
        .update({ 
          name: updates.name,
          learning_objectives: updates.learningObjectives,
          duration: updates.duration,
          updated_at: new Date().toISOString()
        })
        .eq('id', stageId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating stage:', err);
      setError(err instanceof Error ? err.message : 'Failed to update stage');
    }
  };

  const deleteStage = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, stageId: string) => {
    try {
      const { error } = await supabase
        .from('stages')
        .delete()
        .eq('id', stageId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting stage:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete stage');
    }
  };

  // Activity operations
  const addActivity = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, stageId: string, name: string, type: string) => {
    try {
      const { error } = await supabase
        .from('activities')
        .insert({ stage_id: stageId, name, type });

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error adding activity:', err);
      setError(err instanceof Error ? err.message : 'Failed to add activity');
    }
  };

  const updateActivity = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, stageId: string, activityId: string, updates: Partial<Activity>) => {
    try {
      const { error } = await supabase
        .from('activities')
        .update({ 
          name: updates.name,
          type: updates.type,
          learning_objectives: updates.learningObjectives,
          duration: updates.duration,
          updated_at: new Date().toISOString()
        })
        .eq('id', activityId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error updating activity:', err);
      setError(err instanceof Error ? err.message : 'Failed to update activity');
    }
  };

  const deleteActivity = async (curriculumId: string, gradeId: string, bookId: string, unitId: string, lessonId: string, stageId: string, activityId: string) => {
    try {
      const { error } = await supabase
        .from('activities')
        .delete()
        .eq('id', activityId);

      if (error) throw error;
      await loadCurriculums();
    } catch (err) {
      console.error('Error deleting activity:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete activity');
    }
  };

  return {
    data,
    loading,
    error,
    refresh: loadCurriculums,
    addCurriculum,
    updateCurriculum,
    deleteCurriculum,
    addGrade,
    updateGrade,
    deleteGrade,
    addBook,
    updateBook,
    deleteBook,
    addUnit,
    updateUnit,
    deleteUnit,
    addLesson,
    updateLesson,
    deleteLesson,
    addStage,
    updateStage,
    deleteStage,
    addActivity,
    updateActivity,
    deleteActivity
  };
}