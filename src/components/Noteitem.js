import React, { useContext } from "react";
import NoteContext from "../context/notes/noteContext";

const Noteitem = (props) => {
  const Context = useContext(NoteContext);
  const { deleteNote } = Context;
  const { note, updateNote } = props;
  return (
    <div className="col-md-3">
      <div className="card my-3">
        <div className="card-body">
          <div className="d-flex align-items-center">
            <h5 className="card-title">{note.title}</h5>
            <span
              onClick={() => deleteNote(note._id)}
              style={{ cursor: "pointer" }}
            >
              <i className="fa-solid fa-trash-can mx-2"></i>
            </span>
            <span
              onClick={() => updateNote(note)}
              style={{ cursor: "pointer" }}
            >
              <i className="fa-regular fa-pen-to-square mx-2"></i>
            </span>
          </div>
          <p className="card-text"> {note.description}</p>
        </div>
      </div>
    </div>
  );
};
export default Noteitem;
