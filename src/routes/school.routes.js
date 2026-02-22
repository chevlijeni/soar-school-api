const router = require('express').Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const ctrl = require('../controllers/school.controller');

const validate = require('../middleware/validate');
const { createSchoolRules } = require('../validators/school.validator');

router.post(
  '/',
  auth,
  role('superadmin'),
  createSchoolRules,
  validate,
  ctrl.create
);

router.get('/', auth, role('superadmin'), ctrl.getAll);
router.get('/:id', auth, role('superadmin'), ctrl.getOne);
router.put('/:id', auth, role('superadmin'), ctrl.update);
router.delete('/:id', auth, role('superadmin'), ctrl.remove);

module.exports = router;