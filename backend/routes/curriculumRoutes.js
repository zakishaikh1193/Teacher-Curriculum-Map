const express = require('express');
const { body, param } = require('express-validator');
const { validate, commonValidations } = require('../middleware/validation');
const {
  getAllCurriculums,
  getCurriculumById,
  createCurriculum,
  updateCurriculum,
  deleteCurriculum,
  getCurriculumStats
} = require('../controllers/curriculumController');

const router = express.Router();

// Validation rules
const curriculumValidation = [
  body('name')
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Name must be between 1 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters')
];

const idValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer')
];

// Routes
router.get('/', getAllCurriculums);

router.get('/:id', idValidation, validate, getCurriculumById);

router.get('/:id/stats', idValidation, validate, getCurriculumStats);

router.post('/', curriculumValidation, validate, createCurriculum);

router.put('/:id', [...idValidation, ...curriculumValidation], validate, updateCurriculum);

router.delete('/:id', idValidation, validate, deleteCurriculum);

module.exports = router;
