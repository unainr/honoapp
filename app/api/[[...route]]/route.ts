import { Hono } from 'hono'
import { handle } from 'hono/vercel'
import chat from '@/server/chat'
const app = new Hono().basePath('/api')

const routes = app.route('/chat', chat)

export const GET = handle(app)
export const POST = handle(app)

export type AppType = typeof routes