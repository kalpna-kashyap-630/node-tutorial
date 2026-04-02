import express from "express";
import  {getAllContacts, getMessagesByUserId,sendMessage,getChatpartners} from "../controllers/messageConteroller.js"
import { protectRoute } from "../middleware/authMiddleware.js"
import { arcjetProtection } from "../middleware/arcjetMiddleware.js";

const router = express.Router();

router.use(arcjetProtection, protectRoute);
router.get("/contacts", getAllContacts);
router.get("/chats", getChatpartners);
router.get("/:id", getMessagesByUserId);
router.post("/send/:id", sendMessage);

export default router;