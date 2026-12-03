import { Search } from "@/features/search-note";
import { ButtonFilter } from "@/features/filter-notes";
import { ButtonTheme } from "@/features/change-theme";
import { ButtonAdd } from "@/features/add-note/ui";
import { Modal } from "@/features/add-note/ui";
import { Empty } from "@/shared/ui";
import { EditModal } from "@/features/edit-note";
import { useMainPage } from "@/pages/ui";
import styles from "./App.module.scss";

export const MainPage = () => {
  const {
    setSearch,
    setFilter,
    addNote,
    updateNote,
    isModalOpen,
    isEditModalOpen,
    openModal,
    closeModal,
    closeEditModal,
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
          {isModalOpen && <Modal onAdd={addNote} onClose={closeModal} />}
          <div className={styles.empty}>
            <Empty />
          </div>
          {isEditModalOpen && editingNote && (
            <EditModal
              id={editingNote.id}
              title={editingNote.title}
              onEdit={updateNote}
              onClose={closeEditModal}
            />
          )}
        </div>
      </div>
    </main>
  );
};


