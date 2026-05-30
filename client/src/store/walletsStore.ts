import { create } from 'zustand';
import { Wallet, CreateWalletDTO, UpdateWalletDTO } from '../types/wallet.types';
import { walletsService } from '../services/wallets.service';

interface WalletsStore {
  wallets: Wallet[];
  isLoading: boolean;
  error: string | null;
  
  fetchWallets: () => Promise<void>;
  createWallet: (data: CreateWalletDTO) => Promise<void>;
  updateWallet: (id: string, data: UpdateWalletDTO) => Promise<void>;
  deleteWallet: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useWalletsStore = create<WalletsStore>((set, get) => ({
  wallets: [],
  isLoading: false,
  error: null,

  fetchWallets: async () => {
    set({ isLoading: true, error: null });
    try {
      console.log(1);
      
      const wallets = await walletsService.getWallets();
      console.log(2);
      
      set({ wallets, isLoading: false });
    } catch (error: any) {
      set({ 
        error: error.response?.data?.error || 'שגיאה בטעינת ארנקים',
        isLoading: false 
      });
    }
  },

  createWallet: async (data) => {
    set({ isLoading: true, error: null });
    try {
      const newWallet = await walletsService.createWallet(data);
      set((state) => ({
        wallets: [...state.wallets, newWallet],
        isLoading: false,
      }));
    } catch (error: any) {
      set({ 
        error: error.response?.data?.error || 'שגיאה ביצירת ארנק',
        isLoading: false 
      });
      throw error;
    }
  },

  updateWallet: async (id, data) => {
    set({ isLoading: true, error: null });
    try {
      const updatedWallet = await walletsService.updateWallet(id, data);
      set((state) => ({
        wallets: state.wallets.map((w) => (w.id === id ? updatedWallet : w)),
        isLoading: false,
      }));
    } catch (error: any) {
      set({ 
        error: error.response?.data?.error || 'שגיאה בעדכון ארנק',
        isLoading: false 
      });
      throw error;
    }
  },

  deleteWallet: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await walletsService.deleteWallet(id);
      set((state) => ({
        wallets: state.wallets.filter((w) => w.id !== id),
        isLoading: false,
      }));
    } catch (error: any) {
      set({ 
        error: error.response?.data?.error || 'שגיאה במחיקת ארנק',
        isLoading: false 
      });
      throw error;
    }
  },

  clearError: () => set({ error: null }),
}));