const router = require("express").Router();
const adminController = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Only Admin Sekolah
router.post("/register-guru", auth, role.isAdminSekolah, adminController.registerGuru);
router.post("/register-siswa", auth, role.isAdminSekolah, adminController.registerSiswa);

router.get("/guru", auth, role.isAdminSekolah, adminController.getGuru);
router.get("/siswa", auth, role.isAdminSekolah, adminController.getSiswa);

router.put("/guru/:id", auth, role.isAdminSekolah, adminController.updateGuru);
router.delete("/guru/:id", auth, role.isAdminSekolah, adminController.deleteGuru);

router.put("/siswa/:id", auth, role.isAdminSekolah, adminController.updateSiswa);
router.delete("/siswa/:id", auth, role.isAdminSekolah, adminController.deleteSiswa);

module.exports = router;