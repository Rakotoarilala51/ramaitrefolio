import { create } from "zustand";

type UiState = {
  isMenuOpen: boolean;
  isContactOpen: boolean;
  /** Null until a job is picked: the first one shows. */
  selectedJobId: string | null;
  toggleMenu: () => void;
  closeMenu: () => void;
  toggleContact: () => void;
  selectJob: (id: string) => void;
};

/**
 * State of the interface only: what comes from the API stays in TanStack Query.
 * The server shares this store between visitors, so only change it from events.
 */
export const useUiStore = create<UiState>()((set) => ({
  isMenuOpen: false,
  isContactOpen: false,
  selectedJobId: null,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  closeMenu: () => set({ isMenuOpen: false }),
  toggleContact: () =>
    set((state) => ({ isContactOpen: !state.isContactOpen })),
  selectJob: (id) => set({ selectedJobId: id }),
}));
