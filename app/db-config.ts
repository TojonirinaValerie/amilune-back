import dotenv from "dotenv";
dotenv.config();
import { cyan, yellow, red, magenta } from "colorette";
import { Sequelize } from "sequelize";

export const dbSequelize = new Sequelize(process.env.DATABASE_URL!, {
  dialect: "postgres",
  logging: false,
  define: {
    freezeTableName: true,
  },
  dialectOptions: {
    useUTC: false,
  },
});

export const databaseConnection = async () => {
  try {
    await dbSequelize.authenticate();
    console.log("\n===============================================");
    console.log(cyan("💾 Database Connection Established Successfully!"));
  } catch (err: any) {
    console.log("\n===============================================");
    console.log(red("❌ Database Connection Failed!"));
    console.log(`${yellow("🧠 Reason     :")} ${magenta(err.message)}`);
    console.log(
      `${yellow("🕒 Time       :")} ${cyan(new Date().toLocaleString())}`,
    );
    console.log("===============================================\n");
    process.exit(1);
  }
};

export default dbSequelize;
