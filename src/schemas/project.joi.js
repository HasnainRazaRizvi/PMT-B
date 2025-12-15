const mongoose = require("mongoose");

const Joi = require("joi");
const objectId = Joi.string().custom((value, helpers) => {
    if (!mongoose.Types.ObjectId.isValid(value)) {
      return helpers.message(`"${value}" is not a valid _id`);
    }
    return value;
  }, 'ObjectId validation');
const createProjectSchema = Joi.object({
    product: Joi.string().required()
    .messages({
        'string.empty': 'Product name is required',
        'any.required': 'Product name is required'
    })
    ,
    sales: Joi.array().items(objectId).min(1).required()
    .messages({
        'array.min': 'At least one sales team member is required',
        'any.required': 'Sales team members are required'
    }),
    design: Joi.array().items(objectId).min(1).required()
    .messages({
        'array.min': 'At least one design team member is required',
        'any.required': 'Design team members are required'
    }),
    project_manager: Joi.array().items(objectId).min(1).required()
    .messages({
        'array.min': 'At least one project manager is required',
        'any.required': 'Project managers are required'
    }),
})

const updateProjectSchema = Joi.object({
    product: Joi.string().optional(),
    sales: Joi.array().items(objectId).min(1).optional(),
    design: Joi.array().items(objectId).min(1).optional(),
    project_manager: Joi.array().items(objectId).min(1).optional(),
    _id: objectId.required()
})

const getProjectSchema = Joi.object({
    _id: objectId.required()
})
const getProjectsSchema = Joi.object({
    page: Joi.number().integer().min(1).optional().default(1)
    .messages({
        'number.base': 'Page must be a number',
        'number.integer': 'Page must be an integer',
        'number.min': 'Page must be at least 1'
    }),
    limit: Joi.number().integer().min(1).optional().default(10)
    .messages({
        'number.base': 'Limit must be a number',
        'number.integer': 'Limit must be an integer',
        'number.min': 'Limit must be at least 1',
    }),
    search: Joi.string().optional().default(""),
    sort:Joi.string().valid("asc", "desc").optional().default("asc")
    .messages({
        'any.only': 'Sort must be either "asc" or "desc"'
    }),
})
const deleteProjectSchema = Joi.object({
    _id: objectId.required()
})



module.exports = {
    createProjectSchema,
    updateProjectSchema,
    getProjectSchema,
    deleteProjectSchema,
    getProjectsSchema
}