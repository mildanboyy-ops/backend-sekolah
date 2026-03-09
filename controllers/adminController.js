const { User } = require("../models");
const bcrypt = require("bcrypt");

const registerGuru = async (req, res) => {

  try {

    const { name, email, password, school_id } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    const guru = await User.create({

      name,
      email,
      password: hashPassword,
      role_id: 3,
      school_id

    });

    res.json({
      message: "Guru berhasil dibuat",
      data: guru
    });

  } catch (error) {

    console.log(error);
    res.status(500).json(error);

  }

};

const registerSiswa = async (req, res) => {

  try {

    const { name, email, password, school_id } = req.body;

    const hashPassword = await bcrypt.hash(password, 10);

    const siswa = await User.create({

      name,
      email,
      password: hashPassword,
      role_id: 4,
      school_id

    });

    res.json({
      message: "Siswa berhasil dibuat",
      data: siswa
    });

  } catch (error) {

    console.log(error);
    res.status(500).json(error);

  }

};

const getGuru = async (req, res) => {

  try {

    const guru = await User.findAll({

      where: {
        role_id: 3
      }

    });

    res.json(guru);

  } catch (error) {

    console.log(error);
    res.status(500).json(error);

  }

};

const getSiswa = async (req, res) => {

  try {

    const siswa = await User.findAll({

      where: {
        role_id: 4
      }

    });

    res.json(siswa);

  } catch (error) {

    console.log(error);
    res.status(500).json(error);

  }

};

const updateGuru = async (req, res) => {
  try {
    const { name, email } = req.body;
    const guru = await User.findByPk(req.params.id);

    if (!guru || guru.role_id !== 3) {
      return res.status(404).json({ message: "Guru tidak ditemukan" });
    }

    await guru.update({ name, email });

    res.json({ message: "Guru berhasil diupdate", data: guru });

  } catch (error) {
    res.status(500).json(error);
  }
};

const deleteGuru = async (req, res) => {
  try {
    const guru = await User.findByPk(req.params.id);

    if (!guru || guru.role_id !== 3) {
      return res.status(404).json({ message: "Guru tidak ditemukan" });
    }

    await guru.destroy();
    res.json({ message: "Guru berhasil dihapus" });

  } catch (error) {
    res.status(500).json(error);
  }
};

const updateSiswa = async (req, res) => {
  try {
    const { name, email } = req.body;
    const siswa = await User.findByPk(req.params.id);

    if (!siswa || siswa.role_id !== 4) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }

    await siswa.update({ name, email });

    res.json({ message: "Siswa berhasil diupdate", data: siswa });

  } catch (error) {
    res.status(500).json(error);
  }
};

const deleteSiswa = async (req, res) => {
  try {
    const siswa = await User.findByPk(req.params.id);

    if (!siswa || siswa.role_id !== 4) {
      return res.status(404).json({ message: "Siswa tidak ditemukan" });
    }

    await siswa.destroy();
    res.json({ message: "Siswa berhasil dihapus" });

  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  registerGuru,
  registerSiswa,
  getGuru,
  getSiswa,
  updateGuru,
  deleteGuru,
  updateSiswa,
  deleteSiswa
};