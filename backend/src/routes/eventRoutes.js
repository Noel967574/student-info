// backend/routes/eventRoutes.js
import express from "express";
import { authorizeUser } from "../middleware/auth.js";
import { createEvent } from "../controllers/events/createEvent.js";
import { getEvents } from "../controllers/events/getEvents.js";
import { getSingleEvent } from "../controllers/events/getSingleEvent.js";
import { updateEvent } from "../controllers/events/updateEvent.js";
import { archiveEvent } from "../controllers/events/archiveEvent.js";

const router = express.Router();

// Public
router.get("/get-event", getEvents);
router.get("/get-single-event/:id", getSingleEvent);

// Protected
router.post("/create-event", authorizeUser, createEvent);
router.put("/update-event/:id", authorizeUser, updateEvent);
router.put("/archive-event/:id", authorizeUser, archiveEvent);

export default router;
