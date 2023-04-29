import React from "react";
import "../Styles/note.css";

const Note = (props) => {
    return (
        <>
        <div className="note-box">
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

export default Note;
