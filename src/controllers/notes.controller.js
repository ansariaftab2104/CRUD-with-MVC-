const notesModel = require("../models/notes.model")

// post - Create controller ->
const createNotesController =  async (req, res)=>{
    try {
        let {title, description} = req.body
    const newNotes = await notesModel.create({
        title,
        description,
    })

    return res.status(201).json({
        message: "Notes Created Successfully",
        data: newNotes,
    })
    } catch (error) {
        console.log("Error in creation", error)
    }
    

    // res.send({
    //     success: true,
    //     message: "Notes Created Successfully",
    //     data: newNotes,
    // })
}

// get - Read controller ->
const getAllNotesController =  async (req, res)=>{
    try {
        const allNotes = await notesModel.find()

        return res.status(200).json({
            message: "All notes fetched",
            data: allNotes,
        })
    } catch (error) {
        console.log("Error in get notes api", error)
    }
}

// get - Read Single 
const getSingleController = async (req, res)=>{
    try {
        let noteId = req.params.id

        let singleNote = await notesModel.findById(noteId)

        res.status(200).json({
            message: "Note featch successfully",
            data: singleNote,
        })

    } catch (error) {
        console.log("Errors in Single note api", error)
    }
}

module.exports = {
    createNotesController,
    getAllNotesController,
    getSingleController,
};