import { MenuItem, TextField } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { allCollectionSelectBox } from "../../helper/collectionHelper";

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
            <TextField
                id="name"
                value={selectedCollection}
                sx={{ width: 340 }}
                label="name"
                name="name"
                required
                select
                onChange={(e) => handleChange(e)}>
                <MenuItem disabled value={""}>
                    {""}
                </MenuItem>
                {collections.length
                    ? collections.map((option) => (
                          <MenuItem key={option.label} value={option.value}>
                              {option.label}
                          </MenuItem>
                      ))
                    : null}
            </TextField>
        </>
    );
}

export default Apis;
