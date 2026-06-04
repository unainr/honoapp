import { db } from "@/drizzle/db";
import { stores } from "@/drizzle/schema";
import { generateSlug } from "@/lib/utils";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { clerkMiddleware, getAuth } from "@clerk/hono";
import { createMiddleware } from "hono/factory";
import { eq } from "drizzle-orm";

// schame
const storeSchema = z.object({
	name: z.string(),

	description: z.string().optional(),
	logo: z.string().optional(),
});
// ─── auth middleware ──────────────────────────────────────────────────────────

const requireAuth = createMiddleware<{
	Variables: { userId: string };
}>(async (c, next) => {
	const auth = getAuth(c);
	if (!auth?.userId) return c.json({ message: "Unauthorized" }, 401);
	c.set("userId", auth.userId);
	await next();
});

const app = new Hono()
	.use(
		"*",
		clerkMiddleware({
			publishableKey: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY,
			secretKey: process.env.CLERK_SECRET_KEY,
		}),
	)
	// Get api
	.get("/", requireAuth, async (c) => {
		const userId = c.get("userId");
		const result = await db
			.select()
			.from(stores)
			.where(eq(stores.clerkUserId, userId));
		if (result.length === 0) return c.json({ message: "No stores found" });
		return c.json(result);
	})
	// post api
	.post("/", requireAuth, zValidator("json", storeSchema), async (c) => {
		const userId = c.get("userId");
		if (!userId) return c.json({ message: "Unauthorized" }, 401);
		const { name, description, logo } = await c.req.valid("json");
		const slug = generateSlug(name);
		const [data] = await db
			.insert(stores)
			.values({ clerkUserId: userId, name, slug, description, logo })
			.returning();
		return c.json(data, 201);
	});

export default app;
