const router = require('express').Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const ctrl = require('../controllers/student.controller');

router.post('/', auth, role('school_admin'), ctrl.create);
router.get('/', auth, role('school_admin'), ctrl.getAll);
router.put('/:id', auth, role('school_admin'), ctrl.update);
router.delete('/:id', auth, role('school_admin'), ctrl.remove);
router.post('/:id/transfer', auth, role('school_admin'), ctrl.transfer);

module.exports = router;