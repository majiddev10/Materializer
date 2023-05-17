import mongoose from "mongoose";

export const ComponentsSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username must required"],
    },
    project: { type: String, required: true },
    database: { type: String, default: "demo" },
    pageName: { type: String, required: [true, "Undefined Page name not allowed"] },
    pageContent: {
        type: Function,
        required: [true, "Page String must required"],
    },
});

export default mongoose.model.Components || mongoose.model("Components", ComponentsSchema);
