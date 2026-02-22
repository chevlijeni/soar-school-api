const { body } = require('express-validator');

exports.createSchoolRules = [
  body('name').notEmpty().withMessage('Name required'),
  body('email').isEmail().withMessage('Valid email required'),
  body('phone').optional().isLength({ min: 6 }),
  body('address').optional().notEmpty()
];