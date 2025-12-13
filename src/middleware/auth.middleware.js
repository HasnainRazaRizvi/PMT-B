const jwt = require("jsonwebtoken");
const User = require("../models/user");

module.exports = async (req, res, next) => {
  const fullToken = req.header("Authorization");
  if (!fullToken) return res.status(401).send({ message: "Access denied." });
  const token = fullToken.split(" ")[1];
  console.log(token);

  try {
    const verified = jwt.verify(token, process.env.TOKEN_KEY);
    console.log(verified);
    let user = await User.findById(verified._id).select("-password");
    if(!user) return res.status(400).send({ message: "User not found" });
    req.user = user;
    next();
  } catch (error) {
    res.status(400).send({ message: "Invalid Token" });
  }
};