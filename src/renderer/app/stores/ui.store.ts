import { create } from 'zustand';
import type { AddTab, WindowState, DockedEdge } from '../../../shared/types';

interface UIState {
  showAddModal: boolean;
  addTab: AddTab;
  isAlwaysOnTop: boolean;
  windowState: WindowState;
  dockedEdge: DockedEdge;
  openAddModal: (tab?: AddTab) => void;
  closeAddModal: () => void;
  setIsAlwaysOnTop: (value: boolean) => void;
  setWindowState: (state: WindowState) => void;
  setDockedEdge: (edge: DockedEdge) => void;
}

export const useUIStore = create<UIState>((set) => ({
  showAddModal: false,
  addTab: 'task',
  isAlwaysOnTop: false,
  windowState: 'normal',
  dockedEdge: 'right',

  openAddModal: (tab = 'task') => set({ showAddModal: true, addTab: tab }),
  closeAddModal: () => set({ showAddModal: false }),
  setIsAlwaysOnTop: (value) => set({ isAlwaysOnTop: value }),
  setWindowState: (state) => set({ windowState: state }),
  setDockedEdge: (edge) => set({ dockedEdge: edge }),
}));
