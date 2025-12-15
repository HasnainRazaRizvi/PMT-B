const Project = require("../models/project");

const { convertStringToObjectId, isArrayAndLengthMoreThanZero } = require("../utils/helper");
const { createProjectSchema, updateProjectSchema, deleteProjectSchema, getProjectSchema , getProjectsSchema} = require("../schemas/project.joi");

async function createProject(req, res) {
   try {
      const { error } = createProjectSchema.validate(req.body, {
         presence: 'required',
      });
      if (error) return res.status(400).json({ message: error.details[0].message });
      const { product, sales, design, project_manager } = req.body;
      const salesId = sales.map(id => convertStringToObjectId(id));
      const designId = design.map(id => convertStringToObjectId(id));
      const projectManagerId = project_manager.map(id => convertStringToObjectId(id));
      const project = await Project.create({
         product,
         sales: salesId,
         design: designId,
         project_manager: projectManagerId,
      });
      return res.status(200).json({ message: "Project created successfully", project });
   } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Failed to create project" });
   }
}
async function getProjects(req, res) {
try{
   const {error} = getProjectsSchema.validate(req.query, {
      presence:"optional"
   })
   if (error) return res.status(400).json({message:error.details[0].message})
   const {page, limit, search, sort} = req.query
console.log(page, limit, search, sort)
const skip = (page - 1) * limit;
   // const projects = await Project.find()
   // .populate("sales", "-password -__v")
   // .populate("design", "-password -__v")
   // .populate("project_manager", "-password -__v");
   return res.status(200).json({message:"Projects fetched successfully" })

}catch(error){
   console.log(error);
   return res.status(500).json({message:"Failed to get projects"})
}
}
async function getProjectById(req, res) {
   try{
      const {error} = getProjectSchema.validate(req.params, {
         presence:"required"
      })
      if (error) return res.status(400).json({message:error.details[0].message})
      const {_id} = req.params
      const project = await Project.findById(_id) 
      .populate("sales", "-password -__v")
      .populate("design", "-password -__v")
      .populate("project_manager", "-password -__v");
      if(!project) return res.status(400).json({message:"Project not found"})
      return res.status(200).json({message:"Project fetched successfully", project })
   }catch(error){
      console.log(error);
      return res.status(500).json({message:"Failed to get project"})
   }
}
async function updateProject(req, res) {
   try {

      const { error } = updateProjectSchema.validate(req.body, {
         presence: 'optional',
      });
      if (error) return res.status(400).json({ message: error.details[0].message });
      const { product, sales, design, project_manager, _id } = req.body;
      const salesId = sales?.map(id => convertStringToObjectId(id));
      const designId = design?.map(id => convertStringToObjectId(id));
      const projectManagerId = project_manager?.map(id => convertStringToObjectId(id));
      const payload = {}
      if (product) payload.product = product;
      if (isArrayAndLengthMoreThanZero(salesId)) payload.sales = salesId;
      if (isArrayAndLengthMoreThanZero(designId)) payload.design = designId;
      if (isArrayAndLengthMoreThanZero(projectManagerId)) payload.project_manager = projectManagerId;
      payload.updated_at = Date.now();
      const project = await Project.findByIdAndUpdate(_id, {
         $set: payload,
      }, { new: true }).populate("sales", "-password -__v")
         .populate("design", "-password -__v")
         .populate("project_manager", "-password -__v");
      if (!project) return res.status(404).json({ message: "Project not found" });
      return res.status(200).json({ message: "Project updated successfully", project });
   } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Failed to update project" });
   }
}
async function deleteProject(req, res) {
   try {
      const { error } = deleteProjectSchema.validate(req.params, {
         presence: 'required'
      })
      if (error) return res.status(400).json({ message: error.details[0].message })
      const { _id } = req.params
      const deletedProject = await Project.findByIdAndDelete(_id)
      .populate("sales", "-password -__v")
      .populate("design", "-password -__v")
      .populate("project_manager", "-password -__v");
      if (!deletedProject) return res.status(400).json({ message: "Project not found",  })
      return res.status(200).json({ message: "Project deleted successfully" })
   } catch (error) {
      console.log(error);
      return res.status(500).json({ message: "Failed to delete project" });
   }
}

module.exports = {
   createProject,
   getProjects,
   getProjectById,
   updateProject,
   deleteProject
}