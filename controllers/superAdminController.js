const { User } = require("../models");
const bcrypt = require("bcrypt");

const registerAdminSekolah = async (req, res) => {
  try {
    const { name, email, password, school_id } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newAdmin = await User.create({
      name,
      email,
      password: hashedPassword,
      role_id: 2,
    });

    res.status(201).json({
      message: "Admin Sekolah berhasil dibuat",
      data: newAdmin
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Terjadi kesalahan", error });
  }
};

module.exports = {
  registerAdminSekolah
};