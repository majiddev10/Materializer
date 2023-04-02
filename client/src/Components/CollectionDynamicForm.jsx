import { Button, Checkbox, FormControlLabel, TextField } from "@mui/material";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import React, { useState } from "react";

function CollectionDynamicForm() {
    const schemaAttributeTemplate = {
        name: "",
        type: "",
        default: "",
        unique: false,
        required: false,
    };

    const [schemaAttributes, setSchemaAttributes] = useState([schemaAttributeTemplate]);

    const addMoreAttribute = () =>
        setSchemaAttributes([...schemaAttributes, schemaAttributeTemplate]);

    const handleChange = (e, index) => {
        const updatedSchemaAttributes = schemaAttributes.map((attribute, i) =>
            index === i
                ? e.target.name === "unique" || e.target.name === "required"
                    ? Object.assign({ ...attribute }, { [e.target.name]: e.target.checked })
                    : Object.assign({ ...attribute }, { [e.target.name]: e.target.value })
                : attribute
        );
        setSchemaAttributes(updatedSchemaAttributes);
    };

    const removeAttribute = (index) => {
        const fillteredAttributes = [...schemaAttributes];
        fillteredAttributes.splice(index, 1);
        setSchemaAttributes(fillteredAttributes);
    };

    return (
        <>
            <div>
                {schemaAttributes.map((attribute, index) => (
                    <div key={index}>
                        <TextField
                            id="name"
                            name="name"
                            label="Name"
                            variant="outlined"
                            value={attribute.name}
                            required
                            onChange={(e) => handleChange(e, index)}
                        />
                        <TextField
                            id="type"
                            name="type"
                            label="Type"
                            variant="outlined"
                            value={attribute.type}
                            required
                            onChange={(e) => handleChange(e, index)}
                        />
                        <TextField
                            id="default"
                            name="default"
                            value={attribute.default}
                            label="Defult value"
                            variant="outlined"
                            onChange={(e) => handleChange(e, index)}
                        />
                        <FormControlLabel
                            control={<Checkbox />}
                            checked={attribute.unique}
                            label="Unique"
                            name="unique"
                            onChange={(e) => handleChange(e, index)}
                        />
                        <FormControlLabel
                            control={<Checkbox />}
                            checked={attribute.required}
                            label="Required"
                            name="required"
                            onChange={(e) => handleChange(e, index)}
                        />
                        <span>
                            <DeleteOutlineOutlinedIcon onClick={() => removeAttribute(index)} />
                        </span>
                    </div>
                ))}
            </div>
            <Button variant="outlined" onClick={() => addMoreAttribute()}>
                Add More Attribute
            </Button>
        </>
    );
}

export default CollectionDynamicForm;
