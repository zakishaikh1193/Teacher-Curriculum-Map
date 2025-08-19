import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Check if Supabase is configured
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Only create client if properly configured
export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database types
export interface Database {
  public: {
    Tables: {
      curriculums: {
        Row: {
          id: string;
          name: string;
          description: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          updated_at?: string;
        };
      };
      grades: {
        Row: {
          id: string;
          curriculum_id: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          curriculum_id: string;
          name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          curriculum_id?: string;
          name?: string;
          updated_at?: string;
        };
      };
      books: {
        Row: {
          id: string;
          grade_id: string;
          name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          grade_id: string;
          name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          grade_id?: string;
          name?: string;
          updated_at?: string;
        };
      };
      units: {
        Row: {
          id: string;
          book_id: string;
          name: string;
          learning_objectives: string[];
          total_time: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          book_id: string;
          name: string;
          learning_objectives?: string[];
          total_time?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          book_id?: string;
          name?: string;
          learning_objectives?: string[];
          total_time?: string;
          updated_at?: string;
        };
      };
      lessons: {
        Row: {
          id: string;
          unit_id: string;
          name: string;
          learning_objectives: string[];
          duration: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          unit_id: string;
          name: string;
          learning_objectives?: string[];
          duration?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          unit_id?: string;
          name?: string;
          learning_objectives?: string[];
          duration?: string;
          updated_at?: string;
        };
      };
      stages: {
        Row: {
          id: string;
          lesson_id: string;
          name: string;
          learning_objectives: string[];
          duration: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          lesson_id: string;
          name: string;
          learning_objectives?: string[];
          duration?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          lesson_id?: string;
          name?: string;
          learning_objectives?: string[];
          duration?: string;
          updated_at?: string;
        };
      };
      activities: {
        Row: {
          id: string;
          stage_id: string;
          name: string;
          type: string;
          learning_objectives: string[];
          duration: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          stage_id: string;
          name: string;
          type: string;
          learning_objectives?: string[];
          duration?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          stage_id?: string;
          name?: string;
          type?: string;
          learning_objectives?: string[];
          duration?: string;
          updated_at?: string;
        };
      };
    };
  };
}