import mongoose from "mongoose";

export const CollectionSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Please provide unique Username"],
    },
    project: { type: String, default: "default" },
    database: { type: String, default: "default" },
    collectionName: { type: String, required: [true, "undefined Collection name not allowed"] },
    collectionJsonString: {
        type: String,
        required: [true, "Collection Json String must required"],
    },
});

export default mongoose.model.Collection || mongoose.model("Collection", CollectionSchema);
