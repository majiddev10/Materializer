import React, { useEffect, useState } from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { useFetch } from "../Hooks/useFetch.hook";
import { userRequest } from "../middleware/requestMethods";
import { CircularProgress } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import { toast } from "react-hot-toast";
import { deleteMediaById } from "../redux/MediaApiCalls";
import { useSelector } from "react-redux";

function MediaGallery() {
    const { currentUser } = useSelector((state) => state.user);
    const currentProject = ""; //TODO: must chnage later when projects module done.
    const { response, loading, error, fetchData } = useFetch(
        userRequest,
        `/media/all/${currentUser.username}`,
        "get",
        { project: currentProject }
    );
    const [deleted, setDeleted] = useState("");

    const handleCopy = (e) => {
        navigator.clipboard.writeText(e.currentTarget.dataset.secure_url);
        toast.success("Image url copied!");
    };

    const handleDelete = (e) => {
        let monogo_id = e.currentTarget.dataset.id;
        let res = deleteMediaById(monogo_id);
        res.then(() => setDeleted(monogo_id));
    };

    useEffect(() => {
        if (deleted) {
            fetchData();
        }
        // eslint-disable-next-line
    }, [deleted]);

    if (loading)
        return (
            <h1 className="text-2xl font-bold flex min-h-screen justify-center items-center">
                <CircularProgress />
            </h1>
        );
    if (error)
        return (
            <h1 className="flex min-h-screen justify-center items-center text-xl text-red-500">
                {error.message}
            </h1>
        );
    return response.length ? (
        <>
            <div className="ml-header">
                <h1 className="ml">Gallery</h1>
            </div>
            <div className="ml-img-data">
                <ImageList variant="masonry" cols={4} gap={8}>
                    {response.map((item) => (
                        <ImageListItem key={item._id}>
                            <div className="ml-img-info">
                                <div className="imgbox">
                                    <img
                                        className="shadow-md"
                                        src={`${item.image.publicId}`}
                                        srcSet={`${item.image.secureUrl}`}
                                        alt={item.title}
                                        loading="lazy"
                                    />
                                </div>
                                <div className="btn">
                                    <span
                                        data-secure_url={item.image.secureUrl}
                                        onClick={handleCopy}
                                        className="bg-white rounded-full p-2 drop-shadow-lg">
                                        <ContentCopyIcon />
                                    </span>
                                    <span
                                        data-id={item._id}
                                        onClick={handleDelete}
                                        className="bg-white rounded-full p-2 drop-shadow-lg">
                                        <DeleteIcon color="error" />
                                    </span>
                                </div>
                                <div className="title">{item.title}</div>
                            </div>
                        </ImageListItem>
                    ))}
                </ImageList>
            </div>{" "}
        </>
    ) : (
        <div className="h-[84vh]">
            <h1 className="ml">Gallery</h1>
            <p className="ml-error h-[84vh] flex justify-center items-center">
                <i>User have no Image Data</i> {".·´¯`(>▂<)´¯`·."}
            </p>
        </div>
    );
}

export default MediaGallery;
