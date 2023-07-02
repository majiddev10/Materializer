import mongoose from "mongoose";

export const ComponentsSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username must required"],
    },
    project: { type: String, required: true },
    database: { type: String, default: "demo" },
    componentName: { type: String, required: [true, "Undefined Page Component not allowed"] },
    componentContent: { type: String, required: [true, "Undefined Page Component is not allowed"] },
});

export default mongoose.model.Components || mongoose.model("Components", ComponentsSchema);
