import type { PictureName } from '@/lib/types';

const LABELS: Record<Exclude<PictureName, 'none'>, string> = {
  release: 'A new release passes the test and build gates, goes to the server next to the old releases, passes its health check and becomes live.',
  commits: 'Commands are typed in a terminal, and each commit travels to an S3 bucket.',
  chat: 'A message goes from one phone to the server and then to the other phone, and a reply comes back.',
};

/** Small moving pictures of how a project works. Without motion they show the finished state. */
export function Picture({ name }: { name: PictureName }) {
  if (name === 'none') return null;
  return <svg className={`picture picture-${name}`} viewBox="0 0 480 340" role="img" aria-label={LABELS[name]} data-loop="">{name === 'release' ? <Release /> : name === 'commits' ? <Commits /> : <Chat />}</svg>;
}

function Gate({ x, label, delay }: { x: number; label: string; delay: string }) {
  return (
    <g>
      <path className="pic-line" d={`M${x - 32} 262V206a32 32 0 0 1 64 0V262`} />
      <text className="pic-text" x={x} y="312" textAnchor="middle">{label}</text>
      <g className={`gate-ok ${delay}`}><circle cx={x} cy="150" r="15" fill="var(--mint)" /><path d={`M${x - 7} 150l5 5 9-10`} className="tick" /></g>
    </g>
  );
}

function Release() {
  return (
    <>
      <path className="pic-line" d="M12 262H272" />
      <Gate x={76} label="Test" delay="gate-1" />
      <Gate x={182} label="Build" delay="gate-2" />
      <rect className="pic-panel" x="284" y="26" width="184" height="282" rx="26" />
      <circle cx="312" cy="54" r="6" className="lamp" /><circle cx="332" cy="54" r="6" className="lamp lamp-2" />
      <text className="pic-text" x="444" y="61" textAnchor="end">Server</text>
      {[23, 24, 25].map((n, i) => (
        <g key={n} className={n === 25 ? 'slot slot-new' : 'slot'}>
          <rect x="300" y={80 + i * 72} width="152" height="58" rx="16" />
          <text className="slot-no" x="318" y={117 + i * 72}>{n}</text>
        </g>
      ))}
      <rect className="slot-ring" x="295" y="219" width="162" height="68" rx="20" />
      <g className="live"><rect x="378" y="236" width="62" height="34" rx="17" fill="var(--mint)" /><text x="409" y="259" textAnchor="middle" className="live-text">Live</text></g>
      <g className="parcel"><rect x="-22" y="-22" width="44" height="44" rx="11" fill="var(--spark)" /><text y="8" textAnchor="middle" className="parcel-text">25</text></g>
    </>
  );
}

function Commits() {
  return (
    <>
      <rect className="pic-dark" x="14" y="44" width="236" height="222" rx="24" />
      <circle cx="42" cy="70" r="6" fill="var(--stop)" /><circle cx="62" cy="70" r="6" fill="var(--spark)" /><circle cx="82" cy="70" r="6" fill="var(--mint)" />
      {['add app.js', 'commit', 'push'].map((t, i) => <text key={t} className={`typed typed-${i + 1}`} x="38" y={122 + i * 48}><tspan fill="var(--spark)">$ </tspan>{t}</text>)}
      <path className="pic-line pic-dash" d="M262 156H318" />
      <path className="pic-panel" d="M322 92H466L448 282A18 18 0 0 1 430 298H358A18 18 0 0 1 340 282Z" />
      {[['a1f', 258], ['b7c', 212], ['d92', 166]].map(([id, y], i) => (
        <g key={id} className={`commit commit-${i + 1}`}><rect x="350" y={Number(y) - 18} width="88" height="36" rx="18" fill={['var(--sky)', '#fff', 'var(--spark)'][i]} /><text className="commit-text" x="394" y={Number(y) + 7} textAnchor="middle">{id}</text></g>
      ))}
      <ellipse className="pic-rim" cx="394" cy="92" rx="74" ry="17" />
      <text className="pic-text" x="394" y="54" textAnchor="middle">S3 bucket</text>
    </>
  );
}

function Phone({ x, children }: { x: number; children: React.ReactNode }) {
  return <g transform={`translate(${x} 24)`}><rect className="pic-dark" width="142" height="284" rx="28" /><rect x="8" y="8" width="126" height="268" rx="21" className="pic-screen" /><rect x="50" y="17" width="42" height="8" rx="4" className="pic-notch" />{children}</g>;
}

function Chat() {
  return (
    <>
      <path className="pic-line pic-dash" d="M160 166H320" />
      <Phone x={12}>
        <g className="bubble bubble-1"><rect x="36" y="64" width="90" height="42" rx="18" fill="var(--spark)" /><text className="bubble-text" x="81" y="92" textAnchor="middle">Hello!</text></g>
        <g className="bubble bubble-4"><rect x="16" y="150" width="84" height="42" rx="18" fill="#fff" /><text className="bubble-text" x="58" y="178" textAnchor="middle">Hey</text></g>
      </Phone>
      <Phone x={326}>
        <g className="bubble bubble-2"><rect x="16" y="64" width="90" height="42" rx="18" fill="#fff" /><text className="bubble-text" x="61" y="92" textAnchor="middle">Hello!</text></g>
        <g className="bubble bubble-3"><rect x="42" y="150" width="84" height="42" rx="18" fill="var(--spark)" /><text className="bubble-text" x="84" y="178" textAnchor="middle">Hey</text></g>
      </Phone>
      <g><rect className="pic-solid" x="202" y="122" width="76" height="88" rx="20" /><circle cx="222" cy="146" r="6" className="lamp" /><circle cx="222" cy="186" r="6" className="lamp lamp-2" /><path d="M238 146h24M238 186h24M214 166h52" className="pic-slits" /></g>
      <circle className="packet" cx="0" cy="166" r="10" fill="var(--spark)" />
    </>
  );
}
