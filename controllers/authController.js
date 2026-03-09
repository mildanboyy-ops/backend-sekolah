const { User } = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        message: "User tidak ditemukan"
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({
        message: "Password salah"
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role_id: user.role_id
      },
      "secretkey"
    );

    res.json({
      message: "Login berhasil",
      token
    });

  } catch (error) {

    console.log(error);
    res.status(500).json(error);

  }

};

module.exports = {
  login
};