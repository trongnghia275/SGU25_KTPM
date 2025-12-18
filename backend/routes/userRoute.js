import express from "express";
import {
  loginUser,
  registerUser,
  adminLogin,
  listUsers,
  blockUser,
} from "../controllers/userController.js";
import adminAuth from "../middleware/adminAuth.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin", adminLogin);

// ADMIN USER MANAGEMENT
userRouter.get("/list", adminAuth, listUsers);
userRouter.post("/block", adminAuth, blockUser);

export default userRouter;
