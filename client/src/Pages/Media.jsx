import React from "react";
import { Toaster } from "react-hot-toast";
import ImageUploader from "../Components/ImageUploader";
import MediaGallery from "../Components/MediaGallery";

function Media() {
    return (
        <>
            <Toaster position="top-center" reverseOrder={false}></Toaster>
            <ImageUploader />
            <MediaGallery />
        </>
    );
}

export default Media;
