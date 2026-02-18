import Workspace from "../models/Workspace.js";

//create workspace
export const createWorkspace = async (req, res) => {
    const workspace = await Workspace.create({
        name: req.body.name,
        owner: req.user._id,
        members: [{
        user: req.user._id,
        role: "Owner"
        }]
    });

    res.status(201).json(workspace);
};

//get my workspace
export const getWorkspaces = async (req, res) => {
    const workspaces = await Workspace.find({
        "members.user": req.user._id
    });

    res.json(workspaces);
};


export const updateWorkspace = async (req, res) => {
    try {
        const workspace = await Workspace.findByIdAndUpdate(
        req.params.id,
            { name: req.body.name },
        { new: true }
        );

        res.json(workspace);

        } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};

export const deleteWorkspace = async (req, res) => {
    try {
        await Workspace.findByIdAndDelete(req.params.id);
        res.json({ message: "Workspace deleted" });

    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};