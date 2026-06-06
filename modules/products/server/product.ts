import { db } from "@/drizzle/db";
import { products, stores } from "@/drizzle/schema";
import { generateSlug } from "@/lib/utils";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";
import { clerkMiddleware, getAuth } from "@clerk/hono";
import { createMiddleware } from "hono/factory";
import { eq ,and} from "drizzle-orm";
import { productSchema } from "./schema";

// schame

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
        return c.json(result);
    })
    .get("/:slug", zValidator("param", z.object({ slug: z.string() })),requireAuth, async (c) => {
        const userId = c.get("userId");
        const { slug: Storeslug } = await c.req.valid("param");
        const [store] = await db
            .select()
            .from(stores)
            .where(and(eq(stores.slug, Storeslug), eq(stores.clerkUserId, userId)));
        if (!store) return c.json({ message: "Store not found" }, 404);
        return c.json(store);
    })
    // post api
   .post("/", requireAuth, zValidator("json", productSchema), async (c) => {
    const userId = c.get("userId")
    const { storeId, name, description, price, stock, widgetEnabled, isActive, images } =
      await c.req.valid("json")

    // verify user owns the store
    const [store] = await db
      .select()
      .from(stores)
      .where(
        and(
          eq(stores.id, storeId),
          eq(stores.clerkUserId, userId)
        )
      )
    if (!store) return c.json({ message: "Store not found" }, 404)

    const slug = generateSlug(name)

    const [data] = await db
      .insert(products)
      .values({
        storeId,
        name,
        slug,
        description,
        price,
        stock: stock ? parseInt(stock) : 0,
        widgetEnabled,
        isActive,
        images: images.map((url, order) => ({ url, order })),
      })
      .returning()

    return c.json(data, 201)
  })

export default app;
