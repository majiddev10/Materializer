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
  const currentProject = ''; //TODO: must chnage later when projects module done.
    const { response, loading, error, fetchData } = useFetch(
        userRequest,
        `/media/all/${currentUser.username}`,
        "get",
        {"project":currentProject}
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
    if (error) return <h1 className="text-xl text-red-500">{error.message}</h1>;
    return response.length ? (
        <div className="w-4/4 h-[70vh] overflow-y-scroll">
            <ImageList variant="masonry" cols={4} gap={8}>
                {response.map((item) => (
                    <ImageListItem key={item._id}>
                        <img
                            className="shadow-md"
                            src={`${item.image.publicId}?w=248&fit=crop&auto=format`}
                            srcSet={`${item.image.secureUrl}?w=248&fit=crop&auto=format&dpr=2 2x`}
                            alt={item.title}
                            loading="lazy"
                        />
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
                        <div>{item.title}</div>
                    </ImageListItem>
                ))}
            </ImageList>
        </div>
    ) : (
        <h2>User have no Image Data</h2>
    );
}

export default MediaGallery;
