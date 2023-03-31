import React, { useState } from "react";
import { Toaster } from "react-hot-toast";
import ImageUploader from "../Components/ImageUploader";
import MediaGallery from "../Components/MediaGallery";
import Header from "../Components/Header";
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import CollectionsRoundedIcon from '@mui/icons-material/CollectionsRounded';
import '../Styles/media.css';
import FooterBar from "../Components/FooterBar";

function Media() {
    const [activeMenu, setActiveMenu] = useState("mediaGallery");

    const pages = {
        mediaGallery: <MediaGallery />,
        imageUploader: <ImageUploader />,
    };

    function handleActiveMenu(e) {
        setActiveMenu(e.currentTarget.id);
        const elements = document.querySelectorAll(".media-menu .side-menu");

        elements.forEach((element) => {
            element.classList.remove("active");
        });

        e.currentTarget.classList.add("active");
    }
    return (
        <>
            <Header activePage="media"></Header>
            <div className="media-body body-fheader-fsidebar">
                <div className="media-menu">
                    <div className="p-3">
                        <ul className="space-y-2">
                            <li>
                                <div
                                    className="side-menu active"
                                    id="mediaGallery"
                                    title="mediaGallery"
                                    onClick={(e) => handleActiveMenu(e)}>
                                    
                                    <CollectionsRoundedIcon />
                                    <div className="icons-title">Gallery</div>
                                </div>
                            </li>
                            <li>
                                <div
                                    className="side-menu"
                                    id="imageUploader"
                                    title="imageUploader"
                                    onClick={(e) => handleActiveMenu(e)}>
                                    <CloudUploadRoundedIcon />
                                    <div className="icons-title">Uploader</div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
                <Toaster position="top-center" reverseOrder={false}></Toaster>
                <div>{pages[activeMenu]}</div>
            </div>
            <FooterBar/>
        </>
    );
}

export default Media;
