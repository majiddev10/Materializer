import React from "react";
import CollectionDynamicForm from "../../Components/CollectionDynamicForm";

function Collection() {
    return (
        <>
            <div className="ml-header">
                <h1 className="ml">Collections</h1>
            </div>
            <div className="mb-20">
                <CollectionDynamicForm />
            </div>    
        </>
    );
}

export default Collection;
