import { makeRouteHandler } from '@keystatic/next/route-handler';
import config from '../../../../../keystatic.config';
import { adminEnabled } from '@/lib/admin';

type Handler = (req: Request) => Promise<Response>;
const off: Handler = async () => new Response('Not found', { status: 404 });
const handler = adminEnabled ? makeRouteHandler({ config }) : { GET: off, POST: off };

export const GET = handler.GET as Handler;
export const POST = handler.POST as Handler;
