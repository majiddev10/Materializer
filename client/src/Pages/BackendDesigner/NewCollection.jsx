import React from "react";
import CollectionDynamicForm from "../../Components/CollectionDynamicForm";

function NewCollection() {
    return (
        <>
            <div className="ml-header">
                <h1 className="ml">New Collections</h1>
            </div>
            <div className="mb-20">
                <CollectionDynamicForm />
            </div>    
        </>
    );
}

export default NewCollection;
