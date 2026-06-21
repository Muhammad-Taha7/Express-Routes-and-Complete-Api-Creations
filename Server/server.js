import app from "./app.js";
import { configDotenv } from "dotenv";
import zod from "zod";

configDotenv();

const envSchema = zod.object({
  PORT: zod.coerce.number().default(5000),
});

const env = envSchema.parse(process.env);
const port = env.PORT;

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});