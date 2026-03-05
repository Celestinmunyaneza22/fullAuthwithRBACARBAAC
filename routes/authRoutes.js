import express from "express";
import {
  showRegister,
  registerUser,
  showLogin,
  loginUser,
  dashboard,
  logout
} from "../controllers/authController.js";

import { authenticateJWT } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { authorizeOwner } from "../middleware/ownerMiddleware.js";

const router = express.Router();

router.get("/register", showRegister);
router.post("/register", registerUser);

router.get("/login", showLogin);
router.post("/login", loginUser);

router.get("/dashboard", authenticateJWT, dashboard);

router.get(
  "/admin",
  authenticateJWT,
  authorizeRoles("admin"),
  (req, res) => {
    res.send("Admin Panel");
  }
);

router.get(
  "/edit/:id",
  authenticateJWT,
  authorizeOwner,
  (req, res) => {
    res.render("editProfile", { userId: req.params.id });
  }
);

router.get("/logout", logout);

export default router;