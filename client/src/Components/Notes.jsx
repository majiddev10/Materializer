import React from "react";
import "../Styles/note.css";

const Notes = (props) => {
    return (
        <>
        <div className="note-box mt-auto">
            {Object.entries(props.noteData).map(([key, value]) => {
                return (
                    <>
                        {value.map((e, ki) => (
                            <div className={key} key={ki}>
                                {e}
                            </div>
                        ))}
                    </>
                );
            })}
        </div>
        </>
    );
};

export default Notes;
