import React, { useState } from "react";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { Button } from "@mui/material";
import { upload } from "../redux/MediaApiCalls";
import { useNavigate } from "react-router-dom";
import "../Styles/uploader.css";

function ImageUploader(props) {
    const [files, setFiles] = useState([]);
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
            for (let file in files) {
                formData.append(file, files[file]);
            }
            upload(formData)
                .then((res) => {
                    navigate("/media");
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    };

    return (
        <>
            <div className="ml-header">
                <h1 className="ml">Images Uploader</h1>
            </div>
            <form
                onDragOver={hanbleDragOver}
                onDrop={hanbleDrop}
                onDragLeave={hanbleDragLeave}
                className="p-[150px] mx-20 my-8 border-dashed border-[2px] dropzone text-center"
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
                    {files.length ? (
                        <div className="select-fils">
                            <span>{files.length} files are selected.</span>
                            <span> Click on Upload button to upload Images</span>
                        </div>
                    ) : (
                        "Click here or Drag and Drop images here to upload images"
                    )}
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
            <div className="mb-20">
                <div>
                    {files.length ? (
                        <>
                            <h2 className="select-img-h"> Selected Images </h2>
                            <ul className="img-list">
                                {Array.from(files).map((file, i) => {
                                    return (
                                        <li key={i}>
                                            <span>{i + 1}</span>
                                            <span>{file.name}</span>
                                        </li>
                                    );
                                })}
                            </ul>
                        </>
                    ) : (
                        ""
                    )}
                </div>
            </div>
        </>
    );
}

export default ImageUploader;
