import { useState, useCallback } from "react";
import { useTheme } from "@/shared/theme/ThemeContext.jsx";
import { useTodo, NoteItem } from "@/entities/note";

export const useMainPage = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  const {
    notes,
    addNote,
    deleteNote,
    toggleNote,
    updateNote,
    filterToDos,
    isLoading,
  } = useTodo(filter);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditNoteModalOpen, setIsEditNoteModalOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState(null);

  const { theme } = useTheme();

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const renderToDos = () => {
    return filterToDos
      .filter((note) => note.title.toLowerCase().includes(search.toLowerCase()))
      .map((note) => (
        <NoteItem
          key={note.id}
          id={note.id}
          title={note.title}
          isDone={note.isDone}
          onToggle={toggleNote}
          onDelete={deleteNote}
          onEdit={openEditNoteModal}
        />
      ));
  };

  const openEditNoteModal = useCallback((id) => {
    setIsEditNoteModalOpen(true);
    setEditingNoteId(id);
  }, []);

  const closeEditNoteModal = () => {
    setIsEditNoteModalOpen(false);
    setEditingNoteId(null);
  };

  const editingNote = notes.find((note) => note.id === editingNoteId);

  const filteredToDos = filterToDos.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()),
  );

  const isEmpty = filteredToDos.length === 0;

  return {
    search,
    setSearch,
    filter,
    setFilter,
    notes,
    addNote,
    deleteNote,
    toggleNote,
    updateNote,
    filterToDos,
    isLoading,
    isModalOpen,
    isEditNoteModalOpen,
    editingNoteId,
    setEditingNoteId,
    openModal,
    closeModal,
    openEditNoteModal,
    closeEditNoteModal,
    editingNote,
    renderToDos,
    theme,
    isEmpty,
  };
};
