/** For uptime monitors and deploy checks. */
export const dynamic = 'force-dynamic';
export function GET() {
  return Response.json({ status: 'ok' });
}
