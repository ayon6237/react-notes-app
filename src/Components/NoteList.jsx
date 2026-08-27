import React, { useContext, useState } from "react";
import { NotesContext } from "../NotesContext";

const NoteList = () => {
  const { notes, dispatch } = useContext(NotesContext);

  const [editId, setEditId] = useState(null);

  const [editText, setEditText] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const handleDelete = (id) => {
    dispatch({
      type: "DELETE_NOTE",
      payload: id,
    });
  };

  const handleEdit = (note) => {
    setEditId(note.id);

    setEditText(note.title);

    setEditDescription(note.description);
  };

  const handleUpdate = () => {
    dispatch({
      type: "EDIT_NOTE",
      payload: {
        id: editId,
        text: editText,
        description: editDescription,
      },
    });

    setEditId(null);
    setEditText("");
    setEditDescription("");
  };

  return (
    <div className="notes-container">
      {notes.map((item) => (
        <div className="note-card" key={item.id}>
          {editId === item.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <input
                type="text"
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
              />

              <button onClick={handleUpdate}>Update</button>
            </>
          ) : (
            <>
              <h2>{item.title}</h2>

              <p>{item.description}</p>

              <div className="note-actions">
                <button onClick={() => handleDelete(item.id)}>Delete</button>

                <button onClick={() => handleEdit(item)}>Edit</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
};

export default NoteList;
