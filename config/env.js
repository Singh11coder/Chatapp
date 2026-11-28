import "dotenv/config";
import z from "zod";
import appConstant from "../constant/app.constant";

const envSchema = z.object({
    PORT: z.coerce.number().default(appConstant.PORT)
})

const parsed = envSchema.safeParse(process.env);

if(!parsed.success){
   const 
}