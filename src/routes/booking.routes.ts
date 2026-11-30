import { isAuthenticated } from '../middlewares/isAuthenticated';
import * as ex from "express";
import { Request, Response } from "express";
import { createBooking, getBookingById, getMyBookings } from '../Controller/booking.controller';


const router = ex.Router();
router.get('/', async (req: Request, res: Response) => { res.json({ message: 'get req' }) });
router.post('/create-booking', isAuthenticated, async (req: Request, res: Response) => { await createBooking(req, res) });
router.post('/get-bookingbyId', isAuthenticated, async (req: Request, res: Response) => { await getBookingById(req, res) });
router.get('/my-bookings', isAuthenticated, async (req: Request, res: Response) => { await getMyBookings(req, res) });

export default router;