import api from './api';
import { Wallet, CreateWalletDTO, UpdateWalletDTO } from '../types/wallet.types';

export const walletsService = {
  // קבלת כל הארנקים
  async getWallets(): Promise<Wallet[]> {
    try {
      const response = await api.get<Wallet[]>('/wallets');
    return response.data;
    } catch (error) {
      console.log({error});
      return Promise.reject(error);
    }
  },

  // קבלת ארנק לפי ID
  async getWalletById(id: string): Promise<Wallet> {
    const response = await api.get<Wallet>(`/wallets/${id}`);
    return response.data;
  },

  // יצירת ארנק חדש
  async createWallet(data: CreateWalletDTO): Promise<Wallet> {
    const response = await api.post<Wallet>('/wallets', data);
    return response.data;
  },

  // עדכון ארנק
  async updateWallet(id: string, data: UpdateWalletDTO): Promise<Wallet> {
    const response = await api.put<Wallet>(`/wallets/${id}`, data);
    return response.data;
  },

  // מחיקת ארנק
  async deleteWallet(id: string): Promise<void> {
    await api.delete(`/wallets/${id}`);
  },
};