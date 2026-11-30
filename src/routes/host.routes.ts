import { isAuthenticated } from '../middlewares/isAuthenticated';
import * as ex from "express";
import { Request, Response } from "express";
import { getHostHotelName, hostDashboard } from '../Controller/host.controller';


const router = ex.Router();

router.post('/host-dashboard', isAuthenticated, async (req: Request, res: Response) => { await hostDashboard(req, res) });
router.post('/getHostHotelName', isAuthenticated, async (req: Request, res: Response) => { await getHostHotelName(req, res) });

export default router;