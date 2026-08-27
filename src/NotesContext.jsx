import React, { createContext, useEffect, useReducer } from "react";

export const NotesContext = createContext();

const getInitialNotes = () => {
  const savedNotes = localStorage.getItem("notes");

  if (savedNotes) {
    return JSON.parse(savedNotes);
  }

  return [];
};

const reducer = (state, action) => {
  if (action.type === "ADD_NOTE") {
    return [
      ...state,
      {
        id: Date.now(),
        title: action.payload.text,
        description: action.payload.description,
      },
    ];
  } else if (action.type === "DELETE_NOTE") {
    return state.filter((item) => item.id !== action.payload);
  } else if (action.type === "EDIT_NOTE") {
    return state.map((item) =>
      item.id === action.payload.id
        ? {
            ...item,
            title: action.payload.text,
            description: action.payload.description,
          }
        : item,
    );
  }
  return state;
};

const NotesProvider = ({ children }) => {
  const [notes, dispatch] = useReducer(reducer, getInitialNotes());

    useEffect(() => {

    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );

  }, [notes]);

  return <NotesContext value={{ notes, dispatch }}>{children}</NotesContext>;
};

export default NotesProvider;
