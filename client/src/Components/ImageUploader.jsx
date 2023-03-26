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
    const hanbleDragOver = (e) => {
        e.preventDefault();
        if (e.target.classList.contains("dropzone")) {
            e.target.classList.add("dragover");
          }
    };
    const hanbleDragLeave = (e) => {
        e.preventDefault();
        if (e.target.classList.contains("dropzone")) {
            e.target.classList.remove("dragover");
        }
    };
    const hanbleDrop = (e) => {
        e.preventDefault();
        setFiles(e.dataTransfer.files);
        if (e.target.classList.contains("dropzone")) {
            e.target.classList.remove("dragover");
        }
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
        <>
            <form
                onDragOver={hanbleDragOver}
                onDrop={hanbleDrop}
                onDragLeave={hanbleDragLeave}
                className="p-[150px] mx-20 my-10 border-dashed border-[2px] dropzone text-center"
                onClick={() => document.getElementById("image-uploader-input").click()}>
                <input
                    type="file"
                    accept="image/*"
                    name="image-uploader-input"
                    id="image-uploader-input"
                    multiple
                    hidden
                    onChange={changeHandler}
                />
                <CloudUploadOutlinedIcon fontSize="large" />
                <p>
                    {files.length
                        ? `${files.length} files are selected, click on Upload button to upload Images`
                        : "Click here or Drag and Drop images here to upload images"}
                </p>
            </form>
            <div className="text-center mb-10">
                {files.length ? (
                    <Button variant="contained" className="center" onClick={uploadHandler}>
                        Upload Images
                    </Button>
                ) : (
                    ""
                )}
            </div>
        </>
    );
}

export default ImageUploader;
