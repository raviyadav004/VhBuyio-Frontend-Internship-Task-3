import { create } from "zustand";

export const useUIStore = create((set) => ({
  search: "",
  page: 1,
  modalOpen: false,
  editData: null,
  deleteId: null,
  viewStudent: null,

  setSearch: (search) => set({ search, page: 1 }),
  setPage: (page) => set({ page }),
  openModal: (data = null) =>
    set({ modalOpen: true, editData: data }),

  closeModal: () =>
    set({ modalOpen: false, editData: null }),
  setDeleteId: (id) => set({ deleteId: id }),
  openView: (student) => set({ viewStudent: student }),
  closeView: () => set({ viewStudent: null }),
}));