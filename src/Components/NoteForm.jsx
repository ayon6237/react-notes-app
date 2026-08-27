import React, { useContext, useState } from "react";
import { NotesContext } from "../NotesContext";

const NoteForm = () => {
  const [text, setText] = useState("");
  const [description, setDescription] = useState("");
  const { dispatch } = useContext(NotesContext);

  const handleSubmit = (event) => {

    if (text.trim() === "" || description.trim() === "") {
    return;
  }
  
    event.preventDefault();
    dispatch({
      type: "ADD_NOTE",
      payload: {
        text,
        description,
      },
    });
    setText("");
    setDescription("");
  };
  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
       className="note-input"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <input
       className="note-input"
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button className="add-btn">add note</button>
    </form>
  );
};

export default NoteForm;
