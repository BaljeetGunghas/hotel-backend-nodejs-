"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const isAuthenticated_1 = require("../middlewares/isAuthenticated");
const ex = __importStar(require("express"));
const room_controller_1 = require("../Controller/room.controller");
const uploadMulti_1 = __importDefault(require("../Helper/uploadMulti"));
const router = ex.Router();
/**
 * PUBLIC ROUTES - Room Listing & Search
 */
// Get all rooms (paginated)
// GET /api/v1/hotel-room/list
router.get("/list", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getAllRooms)(req, res); }));
// Search rooms by criteria (city, dates, price, amenities)
// GET /api/v1/hotel-room/search?city=NYC&check_in_date=2024-12-25&check_out_date=2024-12-26
router.get("/search", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.searchRooms)(req, res); }));
// Get rooms by hotel ID - ✅ FIXED FOR /hotel/:hotelId/rooms
// GET /api/v1/hotel-room/hotel/:hotelId
router.get("/hotel/:hotelId", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getRoomsByHotel)(req, res); }));
// Search rooms (alias for /search)
// GET /api/v1/hotel-room/search-room
router.get("/search-room", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.searchRooms)(req, res); }));
// Get single room details
// GET /api/v1/hotel-room/:id
router.get("/:id", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getSpacificRoombyRoomId)(req, res); }));
// Get complete room details (with reviews)
// GET /api/v1/hotel-room/:id/details
router.get("/:id/details", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getSpacificCompleteRoombyRoomId)(req, res); }));
// Add review to room
// POST /api/v1/hotel-room/:id/review
router.post("/:id/review", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.addRoomReview)(req, res); }));
/**
 * AUTHENTICATED ROUTES - Host Operations
 */
// Create room (authenticated host only)
// POST /api/v1/hotel-room
router.post("/", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.createRoom)(req, res); }));
// Get host's rooms
// GET /api/v1/hotel-room/host/my-rooms
router.get("/host/my-rooms", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.gethostAllRoom)(req, res); }));
// Update room (authenticated host + file upload)
// PUT /api/v1/hotel-room/:id
router.put("/:id", isAuthenticated_1.isAuthenticated, uploadMulti_1.default, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.updateRoom)(req, res); }));
// Delete room (authenticated host)
// DELETE /api/v1/hotel-room/:id
router.delete("/:id", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.deleteRoom)(req, res); }));
// Shortlist/favorite room
// POST /api/v1/hotel-room/:id/shortlist
router.post("/:id/shortlist", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.shortListRoom)(req, res); }));
// Like/Dislike review
// POST /api/v1/hotel-room/review/:reviewId/like-dislike
router.post("/review/:reviewId/like-dislike", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.likeDislikeReview)(req, res); }));
// Search single room (authenticated)
// POST /api/v1/hotel-room/search-single
router.post("/search-single", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getSingleSearchRoom)(req, res); }));
/**
 * DEPRECATED ROUTES (kept for backward compatibility)
 */
router.post("/get-allroom-list", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getAllRooms)(req, res); }));
router.post("/get-specific-room-fulldetails", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getSpacificCompleteRoombyRoomId)(req, res); }));
router.post("/get-specific-room-details", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getSpacificRoombyRoomId)(req, res); }));
router.post("/get-rooms-by-hotel", (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getRoomsByHotel)(req, res); }));
router.post("/add-room-review", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.addRoomReview)(req, res); }));
router.post("/likeDislikeReview", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.likeDislikeReview)(req, res); }));
router.post("/getSingleSearchRoom", isAuthenticated_1.isAuthenticated, (req, res) => __awaiter(void 0, void 0, void 0, function* () { yield (0, room_controller_1.getSingleSearchRoom)(req, res); }));
exports.default = router;
