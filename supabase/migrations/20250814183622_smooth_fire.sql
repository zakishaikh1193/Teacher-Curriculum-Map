/*
  # Create curriculum management tables

  1. New Tables
    - `curriculums`
      - `id` (uuid, primary key)
      - `name` (text)
      - `description` (text, optional)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `grades`
      - `id` (uuid, primary key)
      - `curriculum_id` (uuid, foreign key)
      - `name` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `books`
      - `id` (uuid, primary key)
      - `grade_id` (uuid, foreign key)
      - `name` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `units`
      - `id` (uuid, primary key)
      - `book_id` (uuid, foreign key)
      - `name` (text)
      - `learning_objectives` (text array)
      - `total_time` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `lessons`
      - `id` (uuid, primary key)
      - `unit_id` (uuid, foreign key)
      - `name` (text)
      - `learning_objectives` (text array)
      - `duration` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `stages`
      - `id` (uuid, primary key)
      - `lesson_id` (uuid, foreign key)
      - `name` (text)
      - `learning_objectives` (text array)
      - `duration` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    - `activities`
      - `id` (uuid, primary key)
      - `stage_id` (uuid, foreign key)
      - `name` (text)
      - `type` (text)
      - `learning_objectives` (text array)
      - `duration` (text)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read/write access (since this is an educational tool)
*/

-- Create curriculums table
CREATE TABLE IF NOT EXISTS curriculums (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create grades table
CREATE TABLE IF NOT EXISTS grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  curriculum_id uuid REFERENCES curriculums(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create books table
CREATE TABLE IF NOT EXISTS books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  grade_id uuid REFERENCES grades(id) ON DELETE CASCADE,
  name text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create units table
CREATE TABLE IF NOT EXISTS units (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  book_id uuid REFERENCES books(id) ON DELETE CASCADE,
  name text NOT NULL,
  learning_objectives text[] DEFAULT '{}',
  total_time text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create lessons table
CREATE TABLE IF NOT EXISTS lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id uuid REFERENCES units(id) ON DELETE CASCADE,
  name text NOT NULL,
  learning_objectives text[] DEFAULT '{}',
  duration text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create stages table
CREATE TABLE IF NOT EXISTS stages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid REFERENCES lessons(id) ON DELETE CASCADE,
  name text NOT NULL CHECK (name IN ('Play', 'Lead', 'Apply', 'Yield')),
  learning_objectives text[] DEFAULT '{}',
  duration text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create activities table
CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  stage_id uuid REFERENCES stages(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text NOT NULL,
  learning_objectives text[] DEFAULT '{}',
  duration text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE curriculums ENABLE ROW LEVEL SECURITY;
ALTER TABLE grades ENABLE ROW LEVEL SECURITY;
ALTER TABLE books ENABLE ROW LEVEL SECURITY;
ALTER TABLE units ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE stages ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (educational tool)
CREATE POLICY "Allow public read access on curriculums"
  ON curriculums FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on curriculums"
  ON curriculums FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access on grades"
  ON grades FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on grades"
  ON grades FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access on books"
  ON books FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on books"
  ON books FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access on units"
  ON units FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on units"
  ON units FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access on lessons"
  ON lessons FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on lessons"
  ON lessons FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access on stages"
  ON stages FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on stages"
  ON stages FOR ALL
  TO public
  USING (true);

CREATE POLICY "Allow public read access on activities"
  ON activities FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public write access on activities"
  ON activities FOR ALL
  TO public
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_grades_curriculum_id ON grades(curriculum_id);
CREATE INDEX IF NOT EXISTS idx_books_grade_id ON books(grade_id);
CREATE INDEX IF NOT EXISTS idx_units_book_id ON units(book_id);
CREATE INDEX IF NOT EXISTS idx_lessons_unit_id ON lessons(unit_id);
CREATE INDEX IF NOT EXISTS idx_stages_lesson_id ON stages(lesson_id);
CREATE INDEX IF NOT EXISTS idx_activities_stage_id ON activities(stage_id);

-- Insert sample data
INSERT INTO curriculums (id, name, description) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'KG Curriculum', 'Kindergarten educational program')
ON CONFLICT (id) DO NOTHING;

INSERT INTO grades (id, curriculum_id, name) VALUES 
('550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440000', 'KG 1')
ON CONFLICT (id) DO NOTHING;

INSERT INTO books (id, grade_id, name) VALUES 
('550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'Seasons and Weather - Book 3')
ON CONFLICT (id) DO NOTHING;

INSERT INTO units (id, book_id, name, learning_objectives, total_time) VALUES 
('550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', 'Unit 1', 
 ARRAY['Identify different seasons', 'Understand weather patterns'], '4 weeks')
ON CONFLICT (id) DO NOTHING;

INSERT INTO lessons (id, unit_id, name, learning_objectives, duration) VALUES 
('550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440003', 'Lesson 1', 
 ARRAY['Recognize seasonal changes', 'Name weather conditions'], '45 minutes')
ON CONFLICT (id) DO NOTHING;

INSERT INTO stages (id, lesson_id, name, learning_objectives, duration) VALUES 
('550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440004', 'Play', 
 ARRAY['Engage with weather concepts through play'], '15 minutes'),
('550e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440004', 'Lead', 
 ARRAY['Learn weather vocabulary'], '15 minutes'),
('550e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440004', 'Apply', 
 ARRAY['Apply weather knowledge'], '10 minutes'),
('550e8400-e29b-41d4-a716-446655440008', '550e8400-e29b-41d4-a716-446655440004', 'Yield', 
 ARRAY['Consolidate weather understanding'], '5 minutes')
ON CONFLICT (id) DO NOTHING;

INSERT INTO activities (id, stage_id, name, type, learning_objectives, duration) VALUES 
('550e8400-e29b-41d4-a716-446655440009', '550e8400-e29b-41d4-a716-446655440005', 'Weather Dance', 'Movement Activity', 
 ARRAY['Express weather through movement'], '10 minutes'),
('550e8400-e29b-41d4-a716-446655440010', '550e8400-e29b-41d4-a716-446655440006', 'Weather Chart', 'Visual Learning', 
 ARRAY['Identify weather symbols'], '15 minutes'),
('550e8400-e29b-41d4-a716-446655440011', '550e8400-e29b-41d4-a716-446655440007', 'Weather Matching', 'Hands-on Activity', 
 ARRAY['Match weather to seasons'], '10 minutes'),
('550e8400-e29b-41d4-a716-446655440012', '550e8400-e29b-41d4-a716-446655440008', 'Weather Journal', 'Reflection Activity', 
 ARRAY['Reflect on weather learning'], '5 minutes')
ON CONFLICT (id) DO NOTHING;