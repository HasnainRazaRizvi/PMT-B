const express = require("express")
const router = express.Router()
const { createProject, getProjects, getProjectById, updateProject, deleteProject } = require("../controllers/project.controller")
router.post("/", createProject)
router.get("/", getProjects)
router.get("/:_id", getProjectById)
router.patch("/", updateProject)
router.delete("/:_id", deleteProject)

module.exports = router;