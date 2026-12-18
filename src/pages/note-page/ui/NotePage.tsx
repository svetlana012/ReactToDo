import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTheme } from "@/shared/theme/ThemeContext.js";
import styles from "@/pages/note-page/ui/NotePage.module.scss";
import { EditNoteModal } from "@/features/edit-note";
import { notesAPI } from "@/entities/note/api/notesAPI";
import { Loader } from "@/shared/ui";


export const NotePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [note, setNote] = useState<INotes | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [actionError, setActionError] = useState<Error | null>(null);
  const [isEditNoteModalOpen, setIsEditNoteModalOpen] = useState(false);
  const { theme } = useTheme();

  const handleOpenEditNoteModal = () => {
    setIsEditNoteModalOpen(true);
  };

  const handleCloseEditNoteModal = () => {
    setIsEditNoteModalOpen(false);
  };

  const handleEdit = async (id: number, newTitle: string) => {
    setActionError(null);

    try {
      await notesAPI.updateNote(id, newTitle);

      setNote((prev) => ({
        ...prev,
        title: newTitle,
      }));

      setIsEditNoteModalOpen(false);
      return true;
    } catch (err) {
      setActionError(err.message);
      return false;
    }
  };

  const handleDelete = async () => {
    setActionError(null);
    try {
      await notesAPI.deleteNote(id);
      navigate("/");
    } catch (err) {
      setActionError(err.message);
    }
  };

  const loadNote = async () => {
    setIsLoading(true);
    setError(null);
    notesAPI
      .getNoteById(id)
      .then((data) => {
        setNote(data);
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    loadNote(id);
  }, [id]);

  if (isLoading) {
    return <Loader />;
  }

  if (error?.status === 404) {
    return <div>Задача не найдена</div>;
  }

  if (error) {
    return (
      <div>
        <div>Ошибка: {error.message}</div>
        <button onClick={() => loadNote(id)}>Попробовать снова</button>
      </div>
    );
  }

  return (
    <main data-theme={theme}>
      <div className={styles.notePage}>
        <h1 className={styles.title}>{note.title}</h1>
        <div className={styles.status}>
          Статус: {note.isDone ? "Выполнена" : "Не выполнена"}
        </div>
        {actionError && <div>Ошибка сервера. Не удалось удалить задачу.</div>}
        <div className={styles.actions}>
          <button
            className={styles.button}
            type="button"
            onClick={handleOpenEditNoteModal}
          >
            Редактировать
          </button>
          <button
            className={styles.button}
            type="button"
            onClick={handleDelete}
          >
            Удалить
          </button>
        </div>
        <Link className={styles.backLink} to="/">
          К списку задач
        </Link>
        {isEditNoteModalOpen && (
          <EditNoteModal
            id={note.id}
            title={note.title}
            onEdit={handleEdit}
            onClose={handleCloseEditNoteModal}
          />
        )}
      </div>
    </main>
  );
};
