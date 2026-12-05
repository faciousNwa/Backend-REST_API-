import express from "express";
import { addToWatchlist } from "../controllers/watchlistControllers.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import {
  removeFromWatchlist,
  updateWatchlistItem,
} from "../controllers/watchlistControllers.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { addToWatchlistSchema } from "../validators/watchlistValidators.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateRequest(addToWatchlistSchema), addToWatchlist);

//{{baseUrl}}/watchlist/:id
router.put("/:id", updateWatchlistItem);

router.delete("/:id", removeFromWatchlist);

// router.post("/logout", logout);

export default router;
