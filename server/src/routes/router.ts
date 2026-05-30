import { Router } from "express";
import walletsRouter from "../modules/wallets/wollets.router";

const router = Router();

router.get("/health", (_, res) => {
  res.send({ status: "ok" });
});

// בהמשך:
router.use('/wallets', walletsRouter);
// router.use("/transactions", transactionsRouter);

export default router;


