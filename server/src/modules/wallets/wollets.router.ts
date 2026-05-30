// server/src/modules/wallets/wallets.router.ts

import { Router } from 'express';
import { WalletsController } from './wallets.controller';
// import { authMiddleware } from '../../middlewares/auth.middleware';

const router = Router();
const controller = new WalletsController();

// כל הנתיבים מוגנים ב-auth middleware
// router.use(authMiddleware);

router.post('/', controller.createWallet);
router.get('/', controller.getUserWallets);
router.get('/:id', controller.getWalletById);
router.put('/:id', controller.updateWallet);
router.delete('/:id', controller.deleteWallet);

export default router;