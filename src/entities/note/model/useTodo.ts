import { useState, useEffect, useCallback, useMemo } from "react";
import { notesAPI } from "../api/notesAPI";
import type { INotes } from "../api/notesAPI";

interface IFilter {
  ALL: "ALL";
  COMPLETE: "COMPLETE";
  INCOMPLETE: "INCOMPLETE";
};

interface IUseTodo {
  notes: INotes[];
  addNote: (title: string) => Promise<boolean>;
  deleteNote: (noteId: number) => Promise<boolean>;
  toggleNote: (noteId: number, isDone: boolean) => Promise<void>;
  updateNote: (id: number, newTitle: string) => Promise<boolean>;
  filterToDos: INotes[];
  isLoading: boolean;
}

type TNewNote = Omit<INotes, "id">;

export const useTodo = (filter: IFilter[keyof IFilter]): IUseTodo => {
  const [notes, setNotes] = useState<INotes[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const data = await notesAPI.getNotes();
        setNotes(data);
      } catch (error) {
        console.error("Ошибка загрузки задач:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadNotes();
  }, []);

  const addNote = async (title: string) => {
    const newNote: TNewNote = {
      title,
      isDone: false,
    };

    try {
      const addedNote = await notesAPI.addNote(newNote);

      setNotes((prev) => [...prev, addedNote]);
      return true;
    } catch (error) {
      console.error("Ошибка добавления задачи:", error);
      return false;
    }
  };

  const deleteNote = useCallback(async (noteId: number) => {
    try {
      await notesAPI.deleteNote(noteId);
      setNotes((prev) => prev.filter((note) => note.id !== noteId));
      return true;
    } catch (error) {
      console.error("Ошибка удаления задачи:", error);
      return false;
    }
  }, []);

  const toggleNote = useCallback(async (noteId: number, isDone: boolean) => {
    try {
      await notesAPI.toggleNote(noteId, isDone);

      setNotes((prev) =>
        prev.map((note) => {
          if (note.id === noteId) {
            return { ...note, isDone };
          }
          return note;
        }),
      );
    } catch (error) {
      console.error("Ошибка переключения задачи:", error);
    }
  }, []);

  const updateNote = useCallback(async (id: number, newTitle: string) => {
    try {
      await notesAPI.updateNote(id, newTitle);

      setNotes((prev) =>
        prev.map((note) => {
          if (note.id === id) {
            return { ...note, title: newTitle };
          }

          return note;
        }),
      );
      return true;
    } catch (error) {
      console.error("Ошибка обновления задачи:", error);
      return false;
    }
  }, []);

  const filterToDos = useMemo(() => {
    if (filter === "INCOMPLETE") {
      return notes.filter((note) => !note.isDone);
    }

    if (filter === "COMPLETE") {
      return notes.filter((note) => note.isDone);
    }

    return notes;
  }, [filter, notes]);

  return {
    notes,
    addNote,
    deleteNote,
    toggleNote,
    updateNote,
    filterToDos,
    isLoading,
  };
};
