import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../config/db.js";

/* REGISTER PAGE */
export const showRegister = (req, res) => {
  res.render("register");
};

/* REGISTER USER */
export const registerUser = async (req, res) => {
  const { username, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (username,email,password,role) VALUES (?,?,?,?)",
    [username, email, hashedPassword, role],
    (err) => {
      if (err) return res.send("Error registering user");
      res.redirect("/login");
    }
  );
};

/* LOGIN PAGE */
export const showLogin = (req, res) => {
  res.render("login");
};

/* LOGIN USER */
export const loginUser = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, results) => {
    if (results.length === 0) return res.send("User not found");

    const user = results[0];
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) return res.send("Wrong password");

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, { httpOnly: true });
    res.redirect("/dashboard");
  });
};

/* DASHBOARD */
export const dashboard = (req, res) => {
  res.render("dashboard", { user: req.user });
};

/* LOGOUT */
export const logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};