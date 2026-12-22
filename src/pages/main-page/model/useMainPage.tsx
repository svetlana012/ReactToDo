import { useState, useCallback } from "react";
import { useTheme } from "@/shared/theme/ThemeContext.js";
import { useTodo, NoteItem } from "@/entities/note";
import { EFilter } from "@/entities/note/model/useTodo.js";

export const useMainPage = () => {
  const [search, setSearch] = useState<string>("");
  const [filter, setFilter] = useState<EFilter>(EFilter.ALL);

  const {
    notes,
    addNote,
    deleteNote,
    toggleNote,
    updateNote,
    filterToDos,
    isLoading,
  } = useTodo(filter);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isEditNoteModalOpen, setIsEditNoteModalOpen] = useState<boolean>(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);

  const { theme } = useTheme();

  const openModal = (): void => {
    setIsModalOpen(true);
  };

  const closeModal = (): void => {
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

  const openEditNoteModal = useCallback((id: number): void => {
    setIsEditNoteModalOpen(true);
    setEditingNoteId(id);
  }, []);

  const closeEditNoteModal = (): void => {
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
