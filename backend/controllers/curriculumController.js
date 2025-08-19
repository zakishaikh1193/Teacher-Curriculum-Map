const { executeQuery, executeTransaction } = require('../config/database');

// Get all curriculums
const getAllCurriculums = async (req, res) => {
  try {
    const query = `
      SELECT 
        c.*,
        COUNT(DISTINCT g.id) as grades_count,
        COUNT(DISTINCT b.id) as books_count,
        COUNT(DISTINCT u.id) as units_count,
        COUNT(DISTINCT l.id) as lessons_count,
        COUNT(DISTINCT s.id) as stages_count,
        COUNT(DISTINCT a.id) as activities_count
      FROM curriculums c
      LEFT JOIN grades g ON c.id = g.curriculum_id
      LEFT JOIN books b ON g.id = b.grade_id
      LEFT JOIN units u ON b.id = u.book_id
      LEFT JOIN lessons l ON u.id = l.unit_id
      LEFT JOIN stages s ON l.id = s.lesson_id
      LEFT JOIN activities a ON s.id = a.stage_id
      GROUP BY c.id
      ORDER BY c.created_at DESC
    `;
    
    const result = await executeQuery(query);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch curriculums'
      });
    }

    res.json({
      success: true,
      data: result.data,
      count: result.data.length
    });
  } catch (error) {
    console.error('Error in getAllCurriculums:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Get curriculum by ID with full hierarchy
const getCurriculumById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Call the stored procedure to get complete hierarchy
    const query = 'CALL GetCurriculumWithHierarchy(?)';
    const result = await executeQuery(query, [id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch curriculum'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Curriculum not found'
      });
    }

    // Parse the JSON data from the stored procedure
    const curriculum = result.data[0];
    if (curriculum.grades) {
      curriculum.grades = JSON.parse(curriculum.grades);
    }

    res.json({
      success: true,
      data: curriculum
    });
  } catch (error) {
    console.error('Error in getCurriculumById:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Create new curriculum
const createCurriculum = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    const query = `
      INSERT INTO curriculums (name, description) 
      VALUES (?, ?)
    `;
    
    const result = await executeQuery(query, [name, description || '']);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create curriculum'
      });
    }

    // Get the created curriculum
    const getQuery = 'SELECT * FROM curriculums WHERE id = ?';
    const getResult = await executeQuery(getQuery, [result.data.insertId]);
    
    res.status(201).json({
      success: true,
      data: getResult.data[0],
      message: 'Curriculum created successfully'
    });
  } catch (error) {
    console.error('Error in createCurriculum:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Update curriculum
const updateCurriculum = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    // Check if curriculum exists
    const checkQuery = 'SELECT * FROM curriculums WHERE id = ?';
    const checkResult = await executeQuery(checkQuery, [id]);
    
    if (!checkResult.success || checkResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Curriculum not found'
      });
    }
    
    const query = `
      UPDATE curriculums 
      SET name = ?, description = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    const result = await executeQuery(query, [name, description || '', id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update curriculum'
      });
    }

    // Get the updated curriculum
    const getResult = await executeQuery(checkQuery, [id]);
    
    res.json({
      success: true,
      data: getResult.data[0],
      message: 'Curriculum updated successfully'
    });
  } catch (error) {
    console.error('Error in updateCurriculum:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Delete curriculum
const deleteCurriculum = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if curriculum exists
    const checkQuery = 'SELECT * FROM curriculums WHERE id = ?';
    const checkResult = await executeQuery(checkQuery, [id]);
    
    if (!checkResult.success || checkResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Curriculum not found'
      });
    }
    
    const query = 'DELETE FROM curriculums WHERE id = ?';
    const result = await executeQuery(query, [id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete curriculum'
      });
    }

    res.json({
      success: true,
      message: 'Curriculum deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteCurriculum:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Get curriculum statistics
const getCurriculumStats = async (req, res) => {
  try {
    const { id } = req.params;
    
    const query = `
      SELECT 
        c.id,
        c.name,
        COUNT(DISTINCT g.id) as grades_count,
        COUNT(DISTINCT b.id) as books_count,
        COUNT(DISTINCT u.id) as units_count,
        COUNT(DISTINCT l.id) as lessons_count,
        COUNT(DISTINCT s.id) as stages_count,
        COUNT(DISTINCT a.id) as activities_count,
        COUNT(DISTINCT sc.id) as standards_count
      FROM curriculums c
      LEFT JOIN grades g ON c.id = g.curriculum_id
      LEFT JOIN books b ON g.id = b.grade_id
      LEFT JOIN units u ON b.id = u.book_id
      LEFT JOIN lessons l ON u.id = l.unit_id
      LEFT JOIN stages s ON l.id = s.lesson_id
      LEFT JOIN activities a ON s.id = a.stage_id
      LEFT JOIN grade_standard_mappings gsm ON g.id = gsm.grade_id
      LEFT JOIN book_standard_mappings bsm ON b.id = bsm.book_id
      LEFT JOIN unit_standard_mappings usm ON u.id = usm.unit_id
      LEFT JOIN lesson_standard_mappings lsm ON l.id = lsm.lesson_id
      LEFT JOIN stage_standard_mappings ssm ON s.id = ssm.stage_id
      LEFT JOIN activity_standard_mappings asm ON a.id = asm.activity_id
      LEFT JOIN standard_codes sc ON gsm.standard_code_id = sc.id 
        OR bsm.standard_code_id = sc.id 
        OR usm.standard_code_id = sc.id 
        OR lsm.standard_code_id = sc.id 
        OR ssm.standard_code_id = sc.id 
        OR asm.standard_code_id = sc.id
      WHERE c.id = ?
      GROUP BY c.id
    `;
    
    const result = await executeQuery(query, [id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch curriculum statistics'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Curriculum not found'
      });
    }

    res.json({
      success: true,
      data: result.data[0]
    });
  } catch (error) {
    console.error('Error in getCurriculumStats:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

module.exports = {
  getAllCurriculums,
  getCurriculumById,
  createCurriculum,
  updateCurriculum,
  deleteCurriculum,
  getCurriculumStats
};
