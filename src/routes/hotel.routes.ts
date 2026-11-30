import { isAuthenticated } from '../middlewares/isAuthenticated';
import * as ex from "express";
import { Request, Response } from "express";
import { addhotelReview, createHotel, deletespacificHotelbyHotelId, gethostHotelList, getHotelsList, getspacificHotelbyHotelId, getSpecificHotelDetailsByHotelId, updatespacificHotelbyHotelId, shortListHotel } from '../Controller/hotel.controller';
import uploadMulti from '../Helper/uploadMulti';


const router = ex.Router();

// RESTful routes
router.get("/list", async (req: Request, res: Response) => { await getHotelsList(req, res) });
router.get("/:id", async (req: Request, res: Response) => { await getspacificHotelbyHotelId(req, res) });
router.get("/:id/details", async (req: Request, res: Response) => { await getSpecificHotelDetailsByHotelId(req, res) });
router.get("/:id/rooms", async (req: Request, res: Response) => {
    const roomController = require('../Controller/room.controller');
    req.params.hotelId = req.params.id;
    await roomController.getRoomsByHotel(req, res);
});
router.post("/:id/review", async (req: Request, res: Response) => { await addhotelReview(req, res) });
router.post("/:id/shortlist", isAuthenticated, async (req: Request, res: Response) => { await shortListHotel(req, res) });
router.post("/", isAuthenticated, async (req: Request, res: Response) => { await createHotel(req, res) });
router.put("/:id", isAuthenticated, uploadMulti, async (req: Request, res: Response) => { await updatespacificHotelbyHotelId(req, res) });
router.delete("/:id", isAuthenticated, async (req: Request, res: Response) => { await deletespacificHotelbyHotelId(req, res) });

// Legacy routes (backward compatibility)
router.post("/get-hotel-list", async (req: Request, res: Response) => { await getHotelsList(req, res) });
router.post("/get-specific-hotel", async (req: Request, res: Response) => { await getspacificHotelbyHotelId(req, res) });
router.post("/create-hotel", isAuthenticated, async (req: Request, res: Response) => { await createHotel(req, res) });
router.put("/update-hotel", isAuthenticated, uploadMulti, async (req: Request, res: Response) => { await updatespacificHotelbyHotelId(req, res) });
router.post("/get-host-hotelList", isAuthenticated, async (req: Request, res: Response) => { await gethostHotelList(req, res) });
router.post("/delete-hotel", isAuthenticated, async (req: Request, res: Response) => { await deletespacificHotelbyHotelId(req, res) });
router.post("/get-specific-hotel-details", async (req: Request, res: Response) => { await getSpecificHotelDetailsByHotelId(req, res) });
router.post("/add-hotel-review", async (req: Request, res: Response) => { await addhotelReview(req, res) });


export default router;