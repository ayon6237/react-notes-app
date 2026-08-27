import React from "react";
import './style.css'
import NotesProvider from "./NotesContext";
import NoteForm from "./Components/NoteForm";
import NoteList from "./Components/NoteList";

const App = () => {
  return (
    <NotesProvider>
     <div className="app">
        <h1>My Notes</h1>

        <NoteForm />
        <NoteList />
      </div>
    </NotesProvider>
  );
};

export default App;
