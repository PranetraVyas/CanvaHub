import mongoose from "mongoose";

const workspaceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    members: [
        {
            user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
            role: {
                type: String,
                enum: ["Owner", "Admin", "Editor", "Viewer"],
                default: "Viewer"
                }
            }
        ]
    }, { timestamps: true });

export default mongoose.model("Workspace", workspaceSchema);