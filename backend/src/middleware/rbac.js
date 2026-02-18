import Workspace from "../models/Workspace.js";

export default function requiredRole(roles){
    return async (req, res, next) => {
        const workspace = await Workspace.findById(req.params.id)

        const member = workspace.members.find(m => 
            m.user.toString() === req.user._id.toString()
        );

        if(!member || !roles.include(member.role))
            return res.status(403).json({message: "Forbidden"});


        next();
    };
}