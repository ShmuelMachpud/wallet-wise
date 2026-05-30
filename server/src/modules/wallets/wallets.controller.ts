// server/src/modules/wallets/wallets.controller.ts

import { Response } from 'express';
import { AuthRequest } from '../../types/auth.types';
import { WalletsService } from './wallets.service';

export class WalletsController {
  private service = new WalletsService();

  createWallet = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const wallet = await this.service.createWallet(userId, req.body);
      res.status(201).json(wallet);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getUserWallets = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      let userId = req.user?.id;

      userId = 'aaaaa'
      // if (!userId) {
      //   res.status(401).json({ error: 'Unauthorized' });
      //   return;
      // }

      const wallets = await this.service.getUserWallets(userId);
      res.status(200).json(wallets);
    } catch (error) {
      console.error(error);
      
      res.status(400).json({ error: (error as Error).message });
    }
  };

  getWalletById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const wallet = await this.service.getWalletById(id, userId);
      res.status(200).json(wallet);
    } catch (error) {
      res.status(404).json({ error: (error as Error).message });
    }
  };

  updateWallet = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const wallet = await this.service.updateWallet(id, userId, req.body);
      res.status(200).json(wallet);
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };

  deleteWallet = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const userId = req.user?.id;
      const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

      if (!userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      await this.service.deleteWallet(id, userId);
      res.status(204).send();
    } catch (error) {
      res.status(400).json({ error: (error as Error).message });
    }
  };
}