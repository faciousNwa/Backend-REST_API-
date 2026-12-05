import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const register = async (req, res) => {
  const { name, email, password } = req.body;

  //check if a user with the same email already exists in the database
  const existingUser = await prisma.user.findUnique({
    where: { email: email },
  });
  if (existingUser) {
    return res
      .status(400)
      .json({ error: "User with this email already exists" });
  }

  // Hash the password before storing it in the database
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create a new user in the database
  const newUser = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: hashedPassword,
    },
  });

  //Generate a JWT token for the user (optional, but recommended for authentication)
  const token = generateToken(newUser, res);

  res.status(201).json({
    status: "success",
    data: {
      newUser: {
        id: newUser.id,
        name: name,
        email: email,
      },
      token,
    },
  });
};

//check if a user with the same email already exists in the database

const login = async (req, res) => {
  const { email, password } = req.body;
  const existingUser = await prisma.user.findUnique({
    where: {
      email: email,
      // password: password
    },
  });
  if (!existingUser) {
    return res.status(401).json({ error: "Invalid email or password" });
  }

  // Compare the provided password with the hashed password in the database
  const isMatch = await bcrypt.compare(password, existingUser.password);
  if (!isMatch) {
    return res.status(401).json({ error: "Invalid email or password" });
  }
  //Generate a JWT token for the user (optional, but recommended for authentication)
  const token = generateToken(existingUser, res);
  // if the email and password are valid, return a success response with user details (excluding the password)

  return res.status(200).json({
    status: "success",
    data: {
      user: {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
      },
      token,
    },
  });
};
const logout = async (req, res) => {
  res.cookie("token", "", {
    httpOnly: true,
  });
  res.status(200).json({
    status: "success",
    message: "Logged out successfully ",
  });
};
export { register, login, logout };
