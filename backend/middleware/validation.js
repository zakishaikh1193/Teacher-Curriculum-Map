const { validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      details: errors.array().map(error => ({
        field: error.path,
        message: error.msg,
        value: error.value
      }))
    });
  }
  next();
};

// Common validation rules
const commonValidations = {
  id: {
    in: ['params'],
    isInt: {
      options: { min: 1 },
      errorMessage: 'ID must be a positive integer'
    }
  },
  
  name: {
    in: ['body'],
    trim: true,
    isLength: {
      options: { min: 1, max: 255 },
      errorMessage: 'Name must be between 1 and 255 characters'
    },
    notEmpty: {
      errorMessage: 'Name is required'
    }
  },
  
  description: {
    in: ['body'],
    optional: true,
    trim: true,
    isLength: {
      options: { max: 1000 },
      errorMessage: 'Description must be less than 1000 characters'
    }
  },
  
  duration: {
    in: ['body'],
    optional: true,
    trim: true,
    isLength: {
      options: { max: 100 },
      errorMessage: 'Duration must be less than 100 characters'
    }
  },
  
  learningObjectives: {
    in: ['body'],
    optional: true,
    isArray: {
      errorMessage: 'Learning objectives must be an array'
    }
  },
  
  type: {
    in: ['body'],
    trim: true,
    isLength: {
      options: { min: 1, max: 255 },
      errorMessage: 'Type must be between 1 and 255 characters'
    },
    notEmpty: {
      errorMessage: 'Type is required'
    }
  },
  
  color: {
    in: ['body'],
    trim: true,
    isLength: {
      options: { max: 100 },
      errorMessage: 'Color must be less than 100 characters'
    },
    notEmpty: {
      errorMessage: 'Color is required'
    }
  },
  
  icon: {
    in: ['body'],
    trim: true,
    isLength: {
      options: { max: 100 },
      errorMessage: 'Icon must be less than 100 characters'
    },
    notEmpty: {
      errorMessage: 'Icon is required'
    }
  },
  
  code: {
    in: ['body'],
    trim: true,
    isLength: {
      options: { min: 1, max: 50 },
      errorMessage: 'Code must be between 1 and 50 characters'
    },
    notEmpty: {
      errorMessage: 'Code is required'
    }
  },
  
  title: {
    in: ['body'],
    trim: true,
    isLength: {
      options: { min: 1, max: 255 },
      errorMessage: 'Title must be between 1 and 255 characters'
    },
    notEmpty: {
      errorMessage: 'Title is required'
    }
  },
  
  level: {
    in: ['body'],
    optional: true,
    trim: true,
    isLength: {
      options: { max: 50 },
      errorMessage: 'Level must be less than 50 characters'
    }
  },
  
  theme: {
    in: ['body'],
    optional: true,
    isIn: {
      options: [['light', 'dark']],
      errorMessage: 'Theme must be either "light" or "dark"'
    }
  }
};

module.exports = {
  validate,
  commonValidations
};
