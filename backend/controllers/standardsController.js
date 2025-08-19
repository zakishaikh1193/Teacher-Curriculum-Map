const { executeQuery, executeTransaction } = require('../config/database');

// Get all standards with their codes
const getAllStandards = async (req, res) => {
  try {
    const query = 'CALL GetStandardsWithCodes()';
    const result = await executeQuery(query);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch standards'
      });
    }

    // Parse JSON data for each standard
    const standards = result.data.map(standard => {
      if (standard.codes) {
        try {
          standard.codes = JSON.parse(standard.codes);
        } catch (e) {
          standard.codes = [];
        }
      } else {
        standard.codes = [];
      }
      return standard;
    });

    res.json({
      success: true,
      data: standards,
      count: standards.length
    });
  } catch (error) {
    console.error('Error in getAllStandards:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Get standard by ID
const getStandardById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const query = `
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
      WHERE s.id = ?
      GROUP BY s.id
    `;
    
    const result = await executeQuery(query, [id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch standard'
      });
    }

    if (result.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Standard not found'
      });
    }

    const standard = result.data[0];
    if (standard.codes) {
      standard.codes = JSON.parse(standard.codes);
    }

    res.json({
      success: true,
      data: standard
    });
  } catch (error) {
    console.error('Error in getStandardById:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Create new standard
const createStandard = async (req, res) => {
  try {
    const { name, description } = req.body;
    
    const query = `
      INSERT INTO standards (name, description) 
      VALUES (?, ?)
    `;
    
    const result = await executeQuery(query, [name, description || '']);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to create standard'
      });
    }

    // Get the created standard
    const getQuery = 'SELECT * FROM standards WHERE id = ?';
    const getResult = await executeQuery(getQuery, [result.data.insertId]);
    
    res.status(201).json({
      success: true,
      data: getResult.data[0],
      message: 'Standard created successfully'
    });
  } catch (error) {
    console.error('Error in createStandard:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Update standard
const updateStandard = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;
    
    // Check if standard exists
    const checkQuery = 'SELECT * FROM standards WHERE id = ?';
    const checkResult = await executeQuery(checkQuery, [id]);
    
    if (!checkResult.success || checkResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Standard not found'
      });
    }
    
    const query = `
      UPDATE standards 
      SET name = ?, description = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `;
    
    const result = await executeQuery(query, [name, description || '', id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update standard'
      });
    }

    // Get the updated standard
    const getResult = await executeQuery(checkQuery, [id]);
    
    res.json({
      success: true,
      data: getResult.data[0],
      message: 'Standard updated successfully'
    });
  } catch (error) {
    console.error('Error in updateStandard:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Delete standard
const deleteStandard = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if standard exists
    const checkQuery = 'SELECT * FROM standards WHERE id = ?';
    const checkResult = await executeQuery(checkQuery, [id]);
    
    if (!checkResult.success || checkResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Standard not found'
      });
    }
    
    const query = 'DELETE FROM standards WHERE id = ?';
    const result = await executeQuery(query, [id]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete standard'
      });
    }

    res.json({
      success: true,
      message: 'Standard deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteStandard:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Add standard code
const addStandardCode = async (req, res) => {
  try {
    const { standardId } = req.params;
    const { code, title, description, level } = req.body;
    
    // Check if standard exists
    const checkStandardQuery = 'SELECT * FROM standards WHERE id = ?';
    const checkStandardResult = await executeQuery(checkStandardQuery, [standardId]);
    
    if (!checkStandardResult.success || checkStandardResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Standard not found'
      });
    }
    
    const query = `
      INSERT INTO standard_codes (standard_id, code, title, description, level) 
      VALUES (?, ?, ?, ?, ?)
    `;
    
    const result = await executeQuery(query, [standardId, code, title, description || '', level || '']);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to add standard code'
      });
    }

    // Get the created standard code
    const getQuery = 'SELECT * FROM standard_codes WHERE id = ?';
    const getResult = await executeQuery(getQuery, [result.data.insertId]);
    
    res.status(201).json({
      success: true,
      data: getResult.data[0],
      message: 'Standard code added successfully'
    });
  } catch (error) {
    console.error('Error in addStandardCode:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Update standard code
const updateStandardCode = async (req, res) => {
  try {
    const { standardId, codeId } = req.params;
    const { code, title, description, level } = req.body;
    
    // Check if standard code exists and belongs to the standard
    const checkQuery = `
      SELECT * FROM standard_codes 
      WHERE id = ? AND standard_id = ?
    `;
    const checkResult = await executeQuery(checkQuery, [codeId, standardId]);
    
    if (!checkResult.success || checkResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Standard code not found'
      });
    }
    
    const query = `
      UPDATE standard_codes 
      SET code = ?, title = ?, description = ?, level = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ? AND standard_id = ?
    `;
    
    const result = await executeQuery(query, [code, title, description || '', level || '', codeId, standardId]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to update standard code'
      });
    }

    // Get the updated standard code
    const getResult = await executeQuery(checkQuery, [codeId, standardId]);
    
    res.json({
      success: true,
      data: getResult.data[0],
      message: 'Standard code updated successfully'
    });
  } catch (error) {
    console.error('Error in updateStandardCode:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Delete standard code
const deleteStandardCode = async (req, res) => {
  try {
    const { standardId, codeId } = req.params;
    
    // Check if standard code exists and belongs to the standard
    const checkQuery = `
      SELECT * FROM standard_codes 
      WHERE id = ? AND standard_id = ?
    `;
    const checkResult = await executeQuery(checkQuery, [codeId, standardId]);
    
    if (!checkResult.success || checkResult.data.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Standard code not found'
      });
    }
    
    const query = `
      DELETE FROM standard_codes 
      WHERE id = ? AND standard_id = ?
    `;
    const result = await executeQuery(query, [codeId, standardId]);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to delete standard code'
      });
    }

    res.json({
      success: true,
      message: 'Standard code deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteStandardCode:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

// Get standards mapping
const getStandardsMapping = async (req, res) => {
  try {
    const query = `
      SELECT * FROM standards_mapping
      ORDER BY standard_name, element_type, element_name
    `;
    
    const result = await executeQuery(query);
    
    if (!result.success) {
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch standards mapping'
      });
    }

    res.json({
      success: true,
      data: result.data,
      count: result.data.length
    });
  } catch (error) {
    console.error('Error in getStandardsMapping:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
};

module.exports = {
  getAllStandards,
  getStandardById,
  createStandard,
  updateStandard,
  deleteStandard,
  addStandardCode,
  updateStandardCode,
  deleteStandardCode,
  getStandardsMapping
};
