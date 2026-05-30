import "reflect-metadata";
import { DataSource } from "typeorm";
import { env } from "../utils/env";
import { Wallet } from "../entities/Wallet.entity";
// import { Transaction } from "../entities/Transaction";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: env.DB_HOST,
  port: Number(env.DB_PORT),
  username: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  synchronize: true, // רק לפיתוח!
  logging: false,
  entities: [
    Wallet,
    //  Transaction
    ],
});
