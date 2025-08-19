-- Teacher Curriculum Management System Database Schema
-- MySQL Database Schema for replacing Supabase

-- Create database
CREATE DATABASE IF NOT EXISTS teacher_curriculum_db;
USE teacher_curriculum_db;

-- =====================================================
-- CORE CURRICULUM HIERARCHY TABLES
-- =====================================================

-- Curriculums table
CREATE TABLE curriculums (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_curriculum_name (name(100))
);

-- Grades table
CREATE TABLE grades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    curriculum_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    learning_objectives JSON,
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (curriculum_id) REFERENCES curriculums(id) ON DELETE CASCADE,
    INDEX idx_grade_curriculum (curriculum_id),
    INDEX idx_grade_name (name(100))
);

-- Books table
CREATE TABLE books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    grade_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    learning_objectives JSON,
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (grade_id) REFERENCES grades(id) ON DELETE CASCADE,
    INDEX idx_book_grade (grade_id),
    INDEX idx_book_name (name(100))
);

-- Units table
CREATE TABLE units (
    id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    learning_objectives JSON,
    total_time VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    INDEX idx_unit_book (book_id),
    INDEX idx_unit_name (name(100))
);

-- Lessons table
CREATE TABLE lessons (
    id INT AUTO_INCREMENT PRIMARY KEY,
    unit_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    learning_objectives JSON,
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE,
    INDEX idx_lesson_unit (unit_id),
    INDEX idx_lesson_name (name(100))
);

-- Stages table
CREATE TABLE stages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lesson_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    learning_objectives JSON,
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    INDEX idx_stage_lesson (lesson_id),
    INDEX idx_stage_name (name(100))
);

-- Activities table
CREATE TABLE activities (
    id INT AUTO_INCREMENT PRIMARY KEY,
    stage_id INT NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(255) NOT NULL,
    learning_objectives JSON,
    duration VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (stage_id) REFERENCES stages(id) ON DELETE CASCADE,
    INDEX idx_activity_stage (stage_id),
    INDEX idx_activity_type (type(100)),
    INDEX idx_activity_name (name(100))
);

-- =====================================================
-- STANDARDS MANAGEMENT TABLES
-- =====================================================

-- Standards table
CREATE TABLE standards (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_standard_name (name(100))
);

-- Standard codes table
CREATE TABLE standard_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    standard_id INT NOT NULL,
    code VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    level VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (standard_id) REFERENCES standards(id) ON DELETE CASCADE,
    INDEX idx_code_standard (standard_id),
    INDEX idx_code_code (code),
    INDEX idx_code_level (level),
    UNIQUE KEY unique_code_per_standard (standard_id, code)
);

-- =====================================================
-- STANDARDS MAPPING TABLES
-- =====================================================

-- Standards mapping for grades
CREATE TABLE grade_standard_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    grade_id INT NOT NULL,
    standard_code_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (grade_id) REFERENCES grades(id) ON DELETE CASCADE,
    FOREIGN KEY (standard_code_id) REFERENCES standard_codes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_grade_standard (grade_id, standard_code_id),
    INDEX idx_grade_mapping (grade_id),
    INDEX idx_standard_mapping (standard_code_id)
);

-- Standards mapping for books
CREATE TABLE book_standard_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    book_id INT NOT NULL,
    standard_code_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE,
    FOREIGN KEY (standard_code_id) REFERENCES standard_codes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_book_standard (book_id, standard_code_id),
    INDEX idx_book_mapping (book_id),
    INDEX idx_standard_mapping (standard_code_id)
);

-- Standards mapping for units
CREATE TABLE unit_standard_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    unit_id INT NOT NULL,
    standard_code_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (unit_id) REFERENCES units(id) ON DELETE CASCADE,
    FOREIGN KEY (standard_code_id) REFERENCES standard_codes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_unit_standard (unit_id, standard_code_id),
    INDEX idx_unit_mapping (unit_id),
    INDEX idx_standard_mapping (standard_code_id)
);

-- Standards mapping for lessons
CREATE TABLE lesson_standard_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    lesson_id INT NOT NULL,
    standard_code_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE,
    FOREIGN KEY (standard_code_id) REFERENCES standard_codes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_lesson_standard (lesson_id, standard_code_id),
    INDEX idx_lesson_mapping (lesson_id),
    INDEX idx_standard_mapping (standard_code_id)
);

-- Standards mapping for stages
CREATE TABLE stage_standard_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    stage_id INT NOT NULL,
    standard_code_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (stage_id) REFERENCES stages(id) ON DELETE CASCADE,
    FOREIGN KEY (standard_code_id) REFERENCES standard_codes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_stage_standard (stage_id, standard_code_id),
    INDEX idx_stage_mapping (stage_id),
    INDEX idx_standard_mapping (standard_code_id)
);

-- Standards mapping for activities
CREATE TABLE activity_standard_mappings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    activity_id INT NOT NULL,
    standard_code_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE,
    FOREIGN KEY (standard_code_id) REFERENCES standard_codes(id) ON DELETE CASCADE,
    UNIQUE KEY unique_activity_standard (activity_id, standard_code_id),
    INDEX idx_activity_mapping (activity_id),
    INDEX idx_standard_mapping (standard_code_id)
);

-- =====================================================
-- ACTIVITY TYPES MANAGEMENT
-- =====================================================

-- Activity types table
CREATE TABLE activity_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    color VARCHAR(100) NOT NULL,
    icon VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_activity_type_name (name(100))
);

-- =====================================================
-- SETTINGS AND CONFIGURATION
-- =====================================================

-- Portal settings table
CREATE TABLE portal_settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    portal_name VARCHAR(255) DEFAULT 'Curriculum Manager',
    portal_logo TEXT,
    theme ENUM('light', 'dark') DEFAULT 'light',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- SAMPLE DATA INSERTION
-- =====================================================

-- Insert sample curriculum
INSERT INTO curriculums (id, name, description) VALUES 
(1, 'KG Curriculum', 'Kindergarten educational program');

-- Insert sample grade
INSERT INTO grades (id, curriculum_id, name, learning_objectives, duration) VALUES 
(1, 1, 'KG 1', JSON_ARRAY('Develop basic motor skills', 'Learn social interaction'), 'Academic Year');

-- Insert sample book
INSERT INTO books (id, grade_id, name, learning_objectives, duration) VALUES 
(1, 1, 'Seasons and Weather - Book 3', JSON_ARRAY('Understand seasonal changes', 'Learn weather vocabulary'), '3 months');

-- Insert sample unit
INSERT INTO units (id, book_id, name, learning_objectives, total_time) VALUES 
(1, 1, 'Unit 1', JSON_ARRAY('Identify different seasons', 'Understand weather patterns'), '4 weeks');

-- Insert sample lesson
INSERT INTO lessons (id, unit_id, name, learning_objectives, duration) VALUES 
(1, 1, 'Lesson 1', JSON_ARRAY('Recognize seasonal changes', 'Name weather conditions'), '45 minutes');

-- Insert sample stages (PLAY stages for Pre-K)
INSERT INTO stages (id, lesson_id, name, learning_objectives, duration) VALUES 
(1, 1, 'Play', JSON_ARRAY('Engage with weather concepts through play'), '15 minutes'),
(2, 1, 'Lead', JSON_ARRAY('Learn weather vocabulary'), '15 minutes'),
(3, 1, 'Apply', JSON_ARRAY('Apply weather knowledge'), '10 minutes'),
(4, 1, 'Yield', JSON_ARRAY('Consolidate weather understanding'), '5 minutes');

-- Insert sample activities
INSERT INTO activities (id, stage_id, name, type, learning_objectives, duration) VALUES 
(1, 1, 'Weather Dance', 'Movement Activity', JSON_ARRAY('Express weather through movement'), '10 minutes'),
(2, 2, 'Weather Chart', 'Visual Learning', JSON_ARRAY('Identify weather symbols'), '15 minutes'),
(3, 3, 'Weather Matching', 'Hands-on Activity', JSON_ARRAY('Match weather to seasons'), '10 minutes'),
(4, 4, 'Weather Journal', 'Reflection Activity', JSON_ARRAY('Reflect on weather learning'), '5 minutes');

-- Insert sample standards
INSERT INTO standards (id, name, description) VALUES 
(1, 'ISTE Standards', 'International Society for Technology in Education Standards');

-- Insert sample standard codes
INSERT INTO standard_codes (id, standard_id, code, title, description, level) VALUES 
(1, 1, '1.1.1', 'Empowered Learner - Articulate Goals', 'Students articulate personal learning goals, develop strategies leveraging technology to achieve them, and reflect on the learning process itself to improve learning outcomes.', 'K-2'),
(2, 1, '1.2.1', 'Digital Citizen - Cultivate Identity', 'Students cultivate and manage their digital identity and reputation and are aware of the permanence of their actions in the digital world.', 'K-2');

-- Insert sample activity types
INSERT INTO activity_types (id, name, description, color, icon) VALUES 
(1, 'Movement Activity', 'Physical activities and games', 'bg-blue-100 text-blue-800', 'Target'),
(2, 'Visual Learning', 'Visual aids and charts', 'bg-green-100 text-green-800', 'Eye'),
(3, 'Hands-on Activity', 'Interactive and tactile learning', 'bg-purple-100 text-purple-800', 'Hand'),
(4, 'Reflection Activity', 'Thinking and journaling activities', 'bg-orange-100 text-orange-800', 'Brain');

-- Insert default portal settings
INSERT INTO portal_settings (id, portal_name, theme) VALUES 
(1, 'Curriculum Manager', 'light');

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- View for complete curriculum hierarchy
CREATE VIEW curriculum_hierarchy AS
SELECT 
    c.id as curriculum_id,
    c.name as curriculum_name,
    g.id as grade_id,
    g.name as grade_name,
    b.id as book_id,
    b.name as book_name,
    u.id as unit_id,
    u.name as unit_name,
    l.id as lesson_id,
    l.name as lesson_name,
    s.id as stage_id,
    s.name as stage_name,
    a.id as activity_id,
    a.name as activity_name,
    a.type as activity_type
FROM curriculums c
LEFT JOIN grades g ON c.id = g.curriculum_id
LEFT JOIN books b ON g.id = b.grade_id
LEFT JOIN units u ON b.id = u.book_id
LEFT JOIN lessons l ON u.id = l.unit_id
LEFT JOIN stages s ON l.id = s.lesson_id
LEFT JOIN activities a ON s.id = a.stage_id
ORDER BY c.id, g.id, b.id, u.id, l.id, s.id, a.id;

-- View for standards mapping across all levels
CREATE VIEW standards_mapping AS
SELECT 
    'grade' as element_type,
    g.id as element_id,
    g.name as element_name,
    sc.id as standard_code_id,
    sc.code as standard_code,
    sc.title as standard_title,
    s.name as standard_name
FROM grades g
JOIN grade_standard_mappings gsm ON g.id = gsm.grade_id
JOIN standard_codes sc ON gsm.standard_code_id = sc.id
JOIN standards s ON sc.standard_id = s.id

UNION ALL

SELECT 
    'book' as element_type,
    b.id as element_id,
    b.name as element_name,
    sc.id as standard_code_id,
    sc.code as standard_code,
    sc.title as standard_title,
    s.name as standard_name
FROM books b
JOIN book_standard_mappings bsm ON b.id = bsm.book_id
JOIN standard_codes sc ON bsm.standard_code_id = sc.id
JOIN standards s ON sc.standard_id = s.id

UNION ALL

SELECT 
    'unit' as element_type,
    u.id as element_id,
    u.name as element_name,
    sc.id as standard_code_id,
    sc.code as standard_code,
    sc.title as standard_title,
    s.name as standard_name
FROM units u
JOIN unit_standard_mappings usm ON u.id = usm.unit_id
JOIN standard_codes sc ON usm.standard_code_id = sc.id
JOIN standards s ON sc.standard_id = s.id

UNION ALL

SELECT 
    'lesson' as element_type,
    l.id as element_id,
    l.name as element_name,
    sc.id as standard_code_id,
    sc.code as standard_code,
    sc.title as standard_title,
    s.name as standard_name
FROM lessons l
JOIN lesson_standard_mappings lsm ON l.id = lsm.lesson_id
JOIN standard_codes sc ON lsm.standard_code_id = sc.id
JOIN standards s ON sc.standard_id = s.id

UNION ALL

SELECT 
    'stage' as element_type,
    st.id as element_id,
    st.name as element_name,
    sc.id as standard_code_id,
    sc.code as standard_code,
    sc.title as standard_title,
    s.name as standard_name
FROM stages st
JOIN stage_standard_mappings ssm ON st.id = ssm.stage_id
JOIN standard_codes sc ON ssm.standard_code_id = sc.id
JOIN standards s ON sc.standard_id = s.id

UNION ALL

SELECT 
    'activity' as element_type,
    a.id as element_id,
    a.name as element_name,
    sc.id as standard_code_id,
    sc.code as standard_code,
    sc.title as standard_title,
    s.name as standard_name
FROM activities a
JOIN activity_standard_mappings asm ON a.id = asm.activity_id
JOIN standard_codes sc ON asm.standard_code_id = sc.id
JOIN standards s ON sc.standard_id = s.id;

-- =====================================================
-- STORED PROCEDURES FOR COMMON OPERATIONS
-- =====================================================

DELIMITER //

-- Procedure to get complete curriculum with all related data
CREATE PROCEDURE GetCurriculumWithHierarchy(IN curriculum_id INT)
BEGIN
    SELECT 
        c.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', g.id,
                'name', g.name,
                'learning_objectives', g.learning_objectives,
                'duration', g.duration,
                'books', (
                    SELECT JSON_ARRAYAGG(
                        JSON_OBJECT(
                            'id', b.id,
                            'name', b.name,
                            'learning_objectives', b.learning_objectives,
                            'duration', b.duration,
                            'units', (
                                SELECT JSON_ARRAYAGG(
                                    JSON_OBJECT(
                                        'id', u.id,
                                        'name', u.name,
                                        'learning_objectives', u.learning_objectives,
                                        'total_time', u.total_time,
                                        'lessons', (
                                            SELECT JSON_ARRAYAGG(
                                                JSON_OBJECT(
                                                    'id', l.id,
                                                    'name', l.name,
                                                    'learning_objectives', l.learning_objectives,
                                                    'duration', l.duration,
                                                    'stages', (
                                                        SELECT JSON_ARRAYAGG(
                                                            JSON_OBJECT(
                                                                'id', s.id,
                                                                'name', s.name,
                                                                'learning_objectives', s.learning_objectives,
                                                                'duration', s.duration,
                                                                'activities', (
                                                                    SELECT JSON_ARRAYAGG(
                                                                        JSON_OBJECT(
                                                                            'id', a.id,
                                                                            'name', a.name,
                                                                            'type', a.type,
                                                                            'learning_objectives', a.learning_objectives,
                                                                            'duration', a.duration
                                                                        )
                                                                    )
                                                                    FROM activities a
                                                                    WHERE a.stage_id = s.id
                                                                )
                                                            )
                                                        )
                                                        FROM stages s
                                                        WHERE s.lesson_id = l.id
                                                    )
                                                )
                                            )
                                            FROM lessons l
                                            WHERE l.unit_id = u.id
                                        )
                                    )
                                )
                                FROM units u
                                WHERE u.book_id = b.id
                            )
                        )
                    )
                    FROM books b
                    WHERE b.grade_id = g.id
                )
            )
        ) as grades
    FROM curriculums c
    LEFT JOIN grades g ON c.id = g.curriculum_id
    WHERE c.id = curriculum_id
    GROUP BY c.id;
END //

-- Procedure to get standards with their codes
CREATE PROCEDURE GetStandardsWithCodes()
BEGIN
    SELECT 
        s.*,
        JSON_ARRAYAGG(
            JSON_OBJECT(
                'id', sc.id,
                'code', sc.code,
                'title', sc.title,
                'description', sc.description,
                'level', sc.level
            )
        ) as codes
    FROM standards s
    LEFT JOIN standard_codes sc ON s.id = sc.standard_id
    GROUP BY s.id;
END //

-- Procedure to get activity types
CREATE PROCEDURE GetActivityTypes()
BEGIN
    SELECT * FROM activity_types ORDER BY name;
END //

DELIMITER ;

-- =====================================================
-- TRIGGERS FOR DATA INTEGRITY
-- =====================================================

-- Trigger to update updated_at timestamp for curriculums
DELIMITER //
CREATE TRIGGER update_curriculum_timestamp
BEFORE UPDATE ON curriculums
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for grades
CREATE TRIGGER update_grade_timestamp
BEFORE UPDATE ON grades
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for books
CREATE TRIGGER update_book_timestamp
BEFORE UPDATE ON books
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for units
CREATE TRIGGER update_unit_timestamp
BEFORE UPDATE ON units
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for lessons
CREATE TRIGGER update_lesson_timestamp
BEFORE UPDATE ON lessons
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for stages
CREATE TRIGGER update_stage_timestamp
BEFORE UPDATE ON stages
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for activities
CREATE TRIGGER update_activity_timestamp
BEFORE UPDATE ON activities
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for standards
CREATE TRIGGER update_standard_timestamp
BEFORE UPDATE ON standards
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for standard_codes
CREATE TRIGGER update_standard_code_timestamp
BEFORE UPDATE ON standard_codes
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for activity_types
CREATE TRIGGER update_activity_type_timestamp
BEFORE UPDATE ON activity_types
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

-- Trigger to update updated_at timestamp for portal_settings
CREATE TRIGGER update_portal_settings_timestamp
BEFORE UPDATE ON portal_settings
FOR EACH ROW
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END //

DELIMITER ;

-- =====================================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- =====================================================

-- Additional indexes for better query performance
CREATE INDEX idx_curriculum_created ON curriculums(created_at);
CREATE INDEX idx_grade_created ON grades(created_at);
CREATE INDEX idx_book_created ON books(created_at);
CREATE INDEX idx_unit_created ON units(created_at);
CREATE INDEX idx_lesson_created ON lessons(created_at);
CREATE INDEX idx_stage_created ON stages(created_at);
CREATE INDEX idx_activity_created ON activities(created_at);
CREATE INDEX idx_standard_created ON standards(created_at);
CREATE INDEX idx_standard_code_created ON standard_codes(created_at);
CREATE INDEX idx_activity_type_created ON activity_types(created_at);

-- Composite indexes for common query patterns
CREATE INDEX idx_curriculum_grade_hierarchy ON grades(curriculum_id, name(50));
CREATE INDEX idx_grade_book_hierarchy ON books(grade_id, name(50));
CREATE INDEX idx_book_unit_hierarchy ON units(book_id, name(50));
CREATE INDEX idx_unit_lesson_hierarchy ON lessons(unit_id, name(50));
CREATE INDEX idx_lesson_stage_hierarchy ON stages(lesson_id, name(50));
CREATE INDEX idx_stage_activity_hierarchy ON activities(stage_id, name(50));

-- =====================================================
-- COMMENTS AND DOCUMENTATION
-- =====================================================

/*
Teacher Curriculum Management System Database Schema

This schema supports a comprehensive curriculum management system with the following features:

1. HIERARCHICAL CURRICULUM STRUCTURE:
   - Curriculum → Grades → Books → Units → Lessons → Stages → Activities
   - Each level supports learning objectives and duration tracking
   - Flexible stage naming (e.g., PLAY stages for Pre-K)

2. STANDARDS MANAGEMENT:
   - Standards with hierarchical codes (e.g., ISTE Standards)
   - Mapping of standard codes to any curriculum element
   - Support for different grade levels and descriptions

3. ACTIVITY TYPES:
   - Customizable activity types with icons and colors
   - Support for different learning modalities

4. SETTINGS AND CONFIGURATION:
   - Portal branding and theme settings
   - Logo upload support

5. DATA INTEGRITY:
   - Foreign key constraints with CASCADE deletion
   - Automatic timestamp management
   - Unique constraints to prevent duplicates

6. PERFORMANCE OPTIMIZATION:
   - Comprehensive indexing strategy
   - Views for common query patterns
   - Stored procedures for complex operations

USAGE EXAMPLES:

-- Get complete curriculum with all related data
CALL GetCurriculumWithHierarchy(1);

-- Get all standards with their codes
CALL GetStandardsWithCodes();

-- Get all activity types
CALL GetActivityTypes();

-- View complete curriculum hierarchy
SELECT * FROM curriculum_hierarchy WHERE curriculum_id = 1;

-- View standards mapping across all levels
SELECT * FROM standards_mapping WHERE standard_name = 'ISTE Standards';
*/
