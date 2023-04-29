import {MenuItem, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { allCollectionSelectBox } from "../../helper/collectionHelper";
import { Link } from "react-router-dom";
import ApisDetails from "../../Components/ApisDetails";

function Apis() {
    const { project } = useSelector((state) => state.project);

    const [collections, setCollections] = useState([]);
    const [selectedCollection, setSelectedCollection] = useState("");

    const handleChange = (e) => {
        setSelectedCollection(e.target.value);
    };

    const setCollectionsData = async (project) => {
        let result = await allCollectionSelectBox(project);
        if (result) setCollections(result);
    };

    useEffect(() => {
        setCollectionsData(project);
        setSelectedCollection("");
    }, [project]);

    return (
        <>
            <h1>APIs</h1>
            {collections.length ?
                <>
                    <TextField
                        id="name"
                        value={selectedCollection}
                        sx={{ width: 340 }}
                        label="Collection Name"
                        name="name"
                        select
                        onChange={(e) => handleChange(e)}>
                        {collections.length
                            ? collections.map((option) => (
                                <MenuItem key={option.label} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))
                            : null}
                    </TextField>
                    {selectedCollection ?
                        <ApisDetails collectionId={selectedCollection} /> :
                        <p>Please select collection name from list </p>}
                </>
                : <h3>You have no collection please create collection first.<Link to={"/backend/collection/new"}>click here</Link></h3>}

        </>
    );
}

export default Apis;
