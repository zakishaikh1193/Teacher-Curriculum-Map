const express = require('express');
const { body, param } = require('express-validator');
const { validate } = require('../middleware/validation');
const {
  getAllStandards,
  getStandardById,
  createStandard,
  updateStandard,
  deleteStandard,
  addStandardCode,
  updateStandardCode,
  deleteStandardCode,
  getStandardsMapping
} = require('../controllers/standardsController');

const router = express.Router();

// Validation rules
const standardValidation = [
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

const standardCodeValidation = [
  body('code')
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage('Code must be between 1 and 50 characters'),
  body('title')
    .trim()
    .isLength({ min: 1, max: 255 })
    .withMessage('Title must be between 1 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must be less than 1000 characters'),
  body('level')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Level must be less than 50 characters')
];

const idValidation = [
  param('id')
    .isInt({ min: 1 })
    .withMessage('ID must be a positive integer')
];

const standardIdValidation = [
  param('standardId')
    .isInt({ min: 1 })
    .withMessage('Standard ID must be a positive integer')
];

const codeIdValidation = [
  param('codeId')
    .isInt({ min: 1 })
    .withMessage('Code ID must be a positive integer')
];

// Standards routes
router.get('/', getAllStandards);

router.get('/mapping', getStandardsMapping);

router.get('/:id', idValidation, validate, getStandardById);

router.post('/', standardValidation, validate, createStandard);

router.put('/:id', [...idValidation, ...standardValidation], validate, updateStandard);

router.delete('/:id', idValidation, validate, deleteStandard);

// Standard codes routes
router.post('/:standardId/codes', [...standardIdValidation, ...standardCodeValidation], validate, addStandardCode);

router.put('/:standardId/codes/:codeId', [...standardIdValidation, ...codeIdValidation, ...standardCodeValidation], validate, updateStandardCode);

router.delete('/:standardId/codes/:codeId', [...standardIdValidation, ...codeIdValidation], validate, deleteStandardCode);

module.exports = router;
