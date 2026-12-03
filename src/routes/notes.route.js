// 1. express require 
const express = require("express");
const { createNotesController, getAllNotesController, getSingleController, updateNotesController, deleteNotesController, updateSingleEntityNotesController } = require("../controllers/notes.controller");


// 2. Creating Router
const router = express.Router()

// 4. router se api banao aur usme controller laga do.
// Create - post
router.post("/create", createNotesController)

// get - Read all notes
router.get("/allNotes", getAllNotesController)

// get - Read single note
router.get("/:id", getSingleController)

// put - Update via put
router.put("/:id", updateNotesController)

// patch - Update via patch -> update single entity 
router.patch("/:id/singleEntity", updateSingleEntityNotesController)

// delete - Delete 
router.delete("/:id", deleteNotesController)


// 3. export 
module.exports = router;