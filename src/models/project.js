const mongoose = require("mongoose");
const projectSchema = mongoose.Schema({
    sales: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }],
    design: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }],
    project_manager: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    }],
    product: {
        type: String,
    },
    updated_at: {
        type: Date,
    },
    created_at: {
        type: Date,
        default: Date.now,
    },
});

// Indexes for performance optimization
// Index on user arrays for efficient queries
projectSchema.index({ sales: 1 });
projectSchema.index({ design: 1 });
projectSchema.index({ project_manager: 1 });
projectSchema.index({ created_at: -1 }); // For date sorting
projectSchema.index({ updated_at: -1 }); // For update date sorting

module.exports = mongoose.model("projects", projectSchema);
