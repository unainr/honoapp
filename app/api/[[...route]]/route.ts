import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import store from '@/modules/store/server/store'
const app = new Hono().basePath('/api')

const routes = app
  .route("/store", store)

export const GET = handle(app)
export const POST = handle(app)
export const PUT = handle(app)
export const DELETE = handle(app)
export const PATCH = handle(app)

export type AppType = typeof routes