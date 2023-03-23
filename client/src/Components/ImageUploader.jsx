import React, { useState } from "react";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { Button } from "@mui/material";
import { upload } from "../redux/MediaApiCalls";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function ImageUploader(props) {
    const [files, setFiles] = useState([]);
    const { currentUser } = useSelector((state) => state.user);
    const username = currentUser?.username;

    const navigate = useNavigate();

    const changeHandler = (e) => {
        setFiles(e.target.files);
    };

    const uploadHandler = (e) => {
        e.preventDefault();

        if (files.length) {
            let formData = new FormData();
            formData.append("username", username);
            for (let file in files) {
                formData.append(file, files[file]);
            }
            upload(formData)
                .then((res) => {
                    navigate(0);
                })
                .then((err) => {
                    console.log(err);
                });
        }
    };

    return (
        <form>
            <input
                className="p-[150px] m-20 border-dashed hover:border-solid border-[2px] border-baclk-400"
                type="file"
                accept="image/*"
                multiple
                onChange={changeHandler}
            />
            <CloudUploadOutlinedIcon />
            <Button variant="contained" onClick={uploadHandler}>
                Upload Images
            </Button>
        </form>
    );
}

export default ImageUploader;
