import { integer, pgTable, uuid, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
    id:uuid().primaryKey().defaultRandom(),
    name:varchar("name",{length:255}).notNull(),
    email:varchar("email",{length:255}).notNull(),
    address:varchar("address",{length:255}).notNull(),
    
});
