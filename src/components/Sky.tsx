/** The view behind the platform: sun, clouds, hills and a small train on a viaduct. Decoration only. */
export function Sky() {
  return (
    <div className="sky" aria-hidden="true" data-loop="">
      <div className="halo"><i /><i /><i /><b /></div>
      <span className="cloud cloud-a" /><span className="cloud cloud-b" /><span className="cloud cloud-c" />
      <svg className="birds" viewBox="0 0 120 50">
        {[[10, 26], [44, 12], [82, 30]].map(([x, y], i) => <path key={i} className="bird" d={`M${x} ${y}q7-9 13 0q6-9 13 0`} />)}
      </svg>
      <svg className="ridge ridge-far" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
        <path d="M-60 240C90 170 210 118 340 150S560 246 700 204S930 108 1080 138S1330 236 1500 166V460H-60Z" />
      </svg>
      <svg className="ridge ridge-mid" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
        <g className="far-train">
          {[0, 34, 68].map((x) => <g key={x}><rect x={x} y="327" width="31" height="15" rx="5" /><rect className="far-window" x={x + 6} y="331" width="19" height="5" rx="2.500" /></g>)}
        </g>
        <g className="viaduct">
          <rect x="780" y="342" width="740" height="8" rx="4" />
          {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${800 + i * 52} 420V374a22 22 0 0 1 44 0V420h8V348h-60V420Z`} />)}
        </g>
        <path d="M-60 312C120 226 260 216 400 262S640 330 750 312C800 304 838 330 862 420H-60Z" />
      </svg>
      <svg className="ridge ridge-near" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice">
        {[[38, 356, 17], [74, 350, 23], [116, 350, 16], [596, 384, 15], [628, 384, 21], [1396, 396, 18]].map(([x, y, r]) => (
          <g key={x}><rect x={x - 2} y={y} width="4" height="44" /><circle cx={x} cy={y - r / 2} r={r} /></g>
        ))}
        <path d="M-60 378C160 334 380 352 560 384S900 412 1500 400V460H-60Z" />
      </svg>
    </div>
  );
}
