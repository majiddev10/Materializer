import React, { useState } from "react";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import { Button } from "@mui/material";
import { upload } from "../redux/MediaApiCalls";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import { styled, alpha } from "@mui/material/styles";

const Search = styled("div")(({ theme }) => ({
    position: "relative",
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    "&:hover": {
        backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginLeft: 0,
    width: "100%",
    [theme.breakpoints.up("sm")]: {
        marginLeft: theme.spacing(1),
        width: "auto",
    },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: "100%",
    position: "absolute",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: "inherit",
    "& .MuiInputBase-input": {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create("width"),
        width: "100%",
        [theme.breakpoints.up("sm")]: {
            width: "20ch",
            "&:focus": {
                width: "20ch",
            },
        },
    },
}));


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
        <div className="ml-header">
                 <h1 className="ml">Images Uploader</h1>
                 <div className="ml-header-content">
                     <Search className="shadow-md">
                         <SearchIconWrapper>
                             <SearchIcon />
                         </SearchIconWrapper>
                         <StyledInputBase
                             placeholder="Search…"
                             inputProps={{ "aria-label": "search" }}
                         />
                     </Search>
                 </div>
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
