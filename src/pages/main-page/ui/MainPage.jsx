import { Search } from "@/features/search-note";
import { ButtonFilter } from "@/features/filter-notes";
import { ButtonTheme } from "@/features/change-theme";
import { ButtonAdd, AddNoteModal } from "@/features/add-note";
import { Empty } from "@/shared/ui";
import { EditNoteModal } from "@/features/edit-note";

import { useMainPage } from "./model/useMainPage";
import styles from "./style/App.module.scss";

export const MainPage = () => {
  const {
    setSearch,
    setFilter,
    addNote,
    updateNote,
    isModalOpen,
    isEditNoteModalOpen,
    openModal,
    closeModal,
    closeEditNoteModal,
    editingNote,
    renderToDos,
    theme,
  } = useMainPage();

  return (
    <main data-theme={theme}>
      <div className={styles.page}>
        <div className={styles.todo}>
          <h1 className={styles.title}>TODO LIST</h1>

          <div className={styles.toolbar}>
            <div className={styles.search}>
              <Search onSearch={setSearch} />
            </div>

            <div className={styles.filter}>
              <ButtonFilter onFilterChange={setFilter} />
            </div>

            <div className={styles.theme}>
              <ButtonTheme />
            </div>
          </div>

          <ul className={styles.notes}>{renderToDos()}</ul>

          <div className={styles.addButton}>
            <ButtonAdd onAddNote={openModal} />
          </div>

          {isModalOpen && <AddNoteModal onAdd={addNote} onClose={closeModal} />}

          <div className={styles.empty}>
            <Empty />
          </div>

          {isEditNoteModalOpen && editingNote && (
            <EditNoteModal
              id={editingNote.id}
              title={editingNote.title}
              onEdit={updateNote}
              onClose={closeEditNoteModal}
            />
          )}
        </div>
      </div>
    </main>
  );
};
