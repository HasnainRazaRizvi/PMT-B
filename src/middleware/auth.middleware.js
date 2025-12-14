const jwt = require("jsonwebtoken");
const User = require("../models/user");

module.exports = async (req, res, next) => {
  try {
    const fullToken = req.header("Authorization");
    if (!fullToken) return res.status(401).send({ message: "Access denied." });
    const token = fullToken.split(" ")[1];
    if (!token) return res.status(401).send({ message: "Access denied. No token provided" });
    const verified = jwt.verify(token, process.env.TOKEN_KEY);
    let user = await User.findById(verified._id).select("-password -__v");
    if(!user) return res.status(400).send({ message: "User not found" });
    req.user = user;
    next();
  } catch (error) {
    res.status(400).send({ message: "Invalid Token" });
  }
};