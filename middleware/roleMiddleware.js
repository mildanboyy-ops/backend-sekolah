module.exports = {
  isSuperAdmin: (req, res, next) => {
    if (req.user.role_id !== 1) {
      return res.status(403).json({ message: "Akses ditolak: Bukan Super Admin" });
    }
    next();
  },

  isAdminSekolah: (req, res, next) => {
    if (req.user.role_id !== 2) {
      return res.status(403).json({ message: "Akses ditolak: Bukan Admin Sekolah" });
    }
    next();
  }
};