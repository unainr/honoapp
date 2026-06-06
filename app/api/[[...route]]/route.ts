import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import store from '@/modules/store/server/store'
import product from '@/modules/products/server/product'
const app = new Hono().basePath('/api')

const routes = app
  .route("/store", store)
  .route("/products",product)

export const GET = handle(app)
export const POST = handle(app)
export const PATCH = handle(app)
export const DELETE = handle(app)

export type AppType = typeof routes