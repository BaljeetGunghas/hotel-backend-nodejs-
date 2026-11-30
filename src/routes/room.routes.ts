import { isAuthenticated } from '../middlewares/isAuthenticated';
import * as ex from "express";
import { Request, Response } from "express";
import {
    addRoomReview,
    createRoom,
    deleteRoom,
    getAllRooms,
    gethostAllRoom,
    getRoomsByHotel,
    getSingleSearchRoom,
    getSpacificCompleteRoombyRoomId,
    getSpacificRoombyRoomId,
    likeDislikeReview,
    searchRooms,
    shortListRoom,
    updateRoom
} from '../Controller/room.controller';
import uploadMulti from '../Helper/uploadMulti';

const router = ex.Router();

/**
 * PUBLIC ROUTES - Room Listing & Search
 */

// Get all rooms (paginated)
// GET /api/v1/hotel-room/list
router.get("/list", async (req: Request, res: Response) => { await getAllRooms(req, res) });

// Search rooms by criteria (city, dates, price, amenities)
// GET /api/v1/hotel-room/search?city=NYC&check_in_date=2024-12-25&check_out_date=2024-12-26
router.get("/search", async (req: Request, res: Response) => { await searchRooms(req, res) });

// Get rooms by hotel ID - ✅ FIXED FOR /hotel/:hotelId/rooms
// GET /api/v1/hotel-room/hotel/:hotelId
router.get("/hotel/:hotelId", async (req: Request, res: Response) => { await getRoomsByHotel(req, res) });

// Search rooms (alias for /search)
// GET /api/v1/hotel-room/search-room
router.get("/search-room", async (req: Request, res: Response) => { await searchRooms(req, res) });

// Get single room details
// GET /api/v1/hotel-room/:id
router.get("/:id", async (req: Request, res: Response) => { await getSpacificRoombyRoomId(req, res) });

// Get complete room details (with reviews)
// GET /api/v1/hotel-room/:id/details
router.get("/:id/details", async (req: Request, res: Response) => { await getSpacificCompleteRoombyRoomId(req, res) });

// Add review to room
// POST /api/v1/hotel-room/:id/review
router.post("/:id/review", isAuthenticated, async (req: Request, res: Response) => { await addRoomReview(req, res) });

/**
 * AUTHENTICATED ROUTES - Host Operations
 */

// Create room (authenticated host only)
// POST /api/v1/hotel-room
router.post(
    "/",
    isAuthenticated,
    async (req: Request, res: Response) => { await createRoom(req, res) }
);

// Get host's rooms
// GET /api/v1/hotel-room/host/my-rooms
router.get(
    "/host/my-rooms",
    isAuthenticated,
    async (req: Request, res: Response) => { await gethostAllRoom(req, res) }
);

// Update room (authenticated host + file upload)
// PUT /api/v1/hotel-room/:id
router.put(
    "/:id",
    isAuthenticated,
    uploadMulti,
    async (req: Request, res: Response) => { await updateRoom(req, res) }
);

// Delete room (authenticated host)
// DELETE /api/v1/hotel-room/:id
router.delete(
    "/:id",
    isAuthenticated,
    async (req: Request, res: Response) => { await deleteRoom(req, res) }
);

// Shortlist/favorite room
// POST /api/v1/hotel-room/:id/shortlist
router.post(
    "/:id/shortlist",
    isAuthenticated,
    async (req: Request, res: Response) => { await shortListRoom(req, res) }
);

// Like/Dislike review
// POST /api/v1/hotel-room/review/:reviewId/like-dislike
router.post(
    "/review/:reviewId/like-dislike",
    isAuthenticated,
    async (req: Request, res: Response) => { await likeDislikeReview(req, res) }
);

// Search single room (authenticated)
// POST /api/v1/hotel-room/search-single
router.post(
    "/search-single",
    isAuthenticated,
    async (req: Request, res: Response) => { await getSingleSearchRoom(req, res) }
);

/**
 * DEPRECATED ROUTES (kept for backward compatibility)
 */
router.post("/get-allroom-list", async (req: Request, res: Response) => { await getAllRooms(req, res) });
router.post("/get-specific-room-fulldetails", async (req: Request, res: Response) => { await getSpacificCompleteRoombyRoomId(req, res) });
router.post("/get-specific-room-details", async (req: Request, res: Response) => { await getSpacificRoombyRoomId(req, res) });
router.post("/get-rooms-by-hotel", async (req: Request, res: Response) => { await getRoomsByHotel(req, res) });
router.post("/add-room-review", isAuthenticated, async (req: Request, res: Response) => { await addRoomReview(req, res) });
router.post("/likeDislikeReview", isAuthenticated, async (req: Request, res: Response) => { await likeDislikeReview(req, res) });
router.post("/getSingleSearchRoom", isAuthenticated, async (req: Request, res: Response) => { await getSingleSearchRoom(req, res) });

export default router;