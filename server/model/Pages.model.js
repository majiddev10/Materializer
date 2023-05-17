import mongoose from "mongoose";

export const PagesSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username must required"],
    },
    project: { type: String, required: true },
    database: { type: String, default: "demo" },
    pageName: { type: String, required: [true, "Undefined Page name not allowed"] },
    pageContent: {
        type: Function,
        required: [true, "Page Function must required"],
    },
});

export default mongoose.model.Pages || mongoose.model("Pages", PagesSchema);