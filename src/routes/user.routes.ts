import { isAuthenticated } from '../middlewares/isAuthenticated';
import * as ex from "express";
import { Request, Response } from "express";
import express from 'express';



import { checkAuth, deleteUser, forgotPassword, getUserProfile, getMyShortlist, isUserRegistered, login, logout, sendEmailVerificationToken, resetPassword, signup, updateProfile, VerifyEmail } from '../Controller/user.controller';
import upload from '../Helper/upload';

const router = ex.Router();
const app = express();

router.get("/check-auth", isAuthenticated, async (req: Request, res: Response) => { await checkAuth(req, res) });
app.get("/", (req: Request, res: Response) => { res.send("User Route") });
router.post("/signup", async (req: Request, res: Response) => { await signup(req, res) });
router.post("/login", async (req: Request, res: Response) => { await login(req, res) });
router.post("/isUserRegistered", async (req: Request, res: Response) => { await isUserRegistered(req, res) });
router.post("/logout", async (req: Request, res: Response) => { await logout(req, res) });

router.post("/verfication-email-token-send", isAuthenticated, async (req: Request, res: Response) => { await sendEmailVerificationToken(req, res) });
router.post("/verify-email", isAuthenticated, async (req: Request, res: Response) => { await VerifyEmail(req, res) });

router.post("/forget-password", async (req: Request, res: Response) => { await forgotPassword(req, res) });
router.post("/reset-password", async (req: Request, res: Response) => { await resetPassword(req, res) });

router.get("/profile", isAuthenticated, async (req: Request, res: Response) => { await getUserProfile(req, res) });
router.get("/my-shortlist", isAuthenticated, async (req: Request, res: Response) => { await getMyShortlist(req, res) });
router.put("/profile/update", isAuthenticated, upload.single("image"), async (req: Request, res: Response) => { await updateProfile(req, res) });
router.post("/getUserProfile", isAuthenticated, async (req: Request, res: Response) => { await getUserProfile(req, res) });

export default router;