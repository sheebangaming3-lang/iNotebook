import NoteContext from "./noteContext";
import { useState } from "react";

const NoteState = (props) => {
  const host = "http://localhost:5000";
  const notesInitial = []

  //  Get all Notes
  const getNotes = async () => {
    // API call
    try {
      const token = localStorage.getItem('token');
      console.log('getNotes token:', token);
      const response = await fetch(`${host}/api/notes/fetchallnotes`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
      });
      if (!response.ok) {
        console.error('getNotes failed', response.status, response.statusText);
        // if unauthorized or other error, clear notes locally
        setNotes([]);
        return;
      }
      const json = await response.json();
      setNotes(json);
    } catch (error) {
      console.error('getNotes fetch error', error);
      setNotes([]);
    }
  }
  const [notes, setNotes] = useState(notesInitial);

  // Add a Note
  const AddNote = async (title, description, tag) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify({ title, description, tag }),
      });
      if (response.status === 401) {
        localStorage.removeItem('token');
        window.location = '/login';
        return;
      }
      if (!response.ok) {
        console.error('AddNote failed', response.status, response.statusText);
        return;
      }
      const note = await response.json();
      setNotes(notes.concat(note));
    } catch (error) {
      console.error('AddNote error', error);
    }
  };

  // Delete a Note
  const deleteNote = async (id) => {
    //  API Call
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          "auth-token": token,
        },
      });
      if (response.status === 401) {
        localStorage.removeItem('token');
        window.location = '/login';
        return;
      }
      const json = await response.json();
      console.log(json);

      const newNotes = notes.filter((note) => { return note._id !== id; });
      setNotes(newNotes);
    } catch (error) {
      console.error('deleteNote error', error);
    }
  };

  // Edit a Note
  const editNote = async (id, title, description, tag) => {
    // API Call
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "auth-token": token,
        },
        body: JSON.stringify({ title, description, tag }),
      });
      if (response.status === 401) {
        localStorage.removeItem('token');
        window.location = '/login';
        return;
      }
      const json = await response.json();
      console.log(json);
    } catch (error) {
      console.error('editNote error', error);
    }
    
    const newNotes = JSON.parse(JSON.stringify(notes));
    // logic to edit in client
    for (let index = 0; index < newNotes.length; index++) {
      const element = newNotes[index];
      if (element._id === id) {
        element.title = title;
        element.description = description;
        element.tag = tag;
        break;
      }
    }
    setNotes(newNotes);
  };

  return (
    <NoteContext.Provider value={{ notes, AddNote, deleteNote, editNote, getNotes }}>
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
