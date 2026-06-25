import React, { useContext, useState } from "react";
import NoteContext from "../context/notes/noteContext";
import { useNavigate, Link } from "react-router-dom";

const AddNote = () => {
  const context = useContext(NoteContext);
  const { AddNote } = context;
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleClick = (e) => {
    e.preventDefault();
    const currentToken = localStorage.getItem('token');
    if (!currentToken) {
      navigate('/login');
      return;
    }
    AddNote(note.title, note.description, note.tag);
    setNote({ title: "", description: "", tag: "" });
  };

  const onChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  return (
    <div className="container my-3">
      <h2> Add a Note</h2>
      <form className="my-3">
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            {" "}
            Title{" "}
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            name="title"
            aria-describedby="emailHelp"
            value={note.title}
            onChange={onChange}
            disabled={!token}
            minLength={5}
            required
          />
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label">
            Description
          </label>
          <input
            type="text"
            className="form-control"
            id="description"
            name="description"
            value={note.description}
            onChange={onChange}
            disabled={!token}
            minLength={5}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="tag" className="form-label">
            Tag
          </label>
          <input
            type="text"
            className="form-control"
            id="tag"
            name="tag"
            value={note.tag}
            onChange={onChange}
            disabled={!token}
            minLength={5}
            required
          />
        </div>
        <button disabled={note.title.length<5 || note.description.length<5 || !token} type="submit" className="btn btn-primary" onClick={handleClick}> Add Note</button>
        {!token && (
          <p className="mt-2">Please <Link to="/login">login</Link> to add notes.</p>
        )}
      </form>
    </div>
  );
};
export default AddNote;
