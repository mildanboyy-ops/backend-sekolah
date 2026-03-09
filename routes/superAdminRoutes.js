const router = require("express").Router();
const superAdminController = require("../controllers/superAdminController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/register-admin", auth, role.isSuperAdmin, superAdminController.registerAdminSekolah);

module.exports = router;