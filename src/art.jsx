import { useId } from "react";

function Cloth({ id, x, y, w, h, fill, pattern, ink = "rgba(255,255,255,.7)", rx = 3 }) {
  const marks = [];
  if (pattern === "dots") {
    for (let yy = y + 5; yy < y + h - 2; yy += 7) {
      for (let xx = x + 4; xx < x + w - 2; xx += 7) {
        marks.push(<circle key={`${xx}-${yy}`} cx={xx} cy={yy} r="1.35" fill={ink} />);
      }
    }
  } else if (pattern === "stripes") {
    for (let xx = x - h; xx < x + w; xx += 6) {
      marks.push(
        <line key={xx} x1={xx} y1={y} x2={xx + h * 0.45} y2={y + h} stroke={ink} strokeWidth="1.5" />
      );
    }
  } else if (pattern === "bands") {
    for (let yy = y + 4; yy < y + h; yy += 6) {
      marks.push(<line key={yy} x1={x} y1={yy} x2={x + w} y2={yy} stroke={ink} strokeWidth="1.6" />);
    }
  }
  return (
    <g>
      <clipPath id={id}>
        <rect x={x} y={y} width={w} height={h} rx={rx} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x} y={y} width={w} height={h} fill={fill} />
        {marks}
      </g>
    </g>
  );
}

function Person({
  id,
  x,
  y,
  s = 1,
  skin = "#4a2e22",
  top = "#243e68",
  bottom = "#efe8dc",
  hair = "#1a120e",
  hairStyle = "short",
  pose = "stand",
  pattern,
  ink = "rgba(255,255,255,.62)",
  flip = false,
}) {
  const u = (n) => n * s;
  const body = (
    <g>
      {pose === "sit" ? (
        <g>
          <rect x={x - u(6)} y={y - u(6)} width={u(34)} height={u(8)} rx="2" fill={bottom} />
          <rect x={x - u(4)} y={y} width={u(7)} height={u(20)} rx="2" fill={bottom} />
          <rect x={x + u(16)} y={y} width={u(7)} height={u(20)} rx="2" fill={bottom} />
          <rect x={x - u(6)} y={y + u(16)} width={u(10)} height={u(4)} rx="1" fill="#1a120e" />
          <rect x={x + u(14)} y={y + u(16)} width={u(10)} height={u(4)} rx="1" fill="#1a120e" />
        </g>
      ) : (
        <g>
          <rect x={x - u(pose === "walk" ? 11 : 8)} y={y - u(38)} width={u(7)} height={u(36)} rx="2" fill={bottom} />
          <rect x={x + u(pose === "walk" ? 3 : 1)} y={y - u(38)} width={u(7)} height={u(36)} rx="2" fill={bottom} />
          <rect x={x - u(pose === "walk" ? 12 : 9)} y={y - u(5)} width={u(9)} height={u(5)} rx="1.2" fill="#1a120e" />
          <rect x={x + u(pose === "walk" ? 2 : 0)} y={y - u(5)} width={u(9)} height={u(5)} rx="1.2" fill="#1a120e" />
        </g>
      )}
      <Cloth
        id={`${id}-t`}
        x={x - u(13)}
        y={y - u(70)}
        w={u(26)}
        h={u(34)}
        fill={top}
        pattern={pattern}
        ink={ink}
      />
      {pose === "dance" ? (
        <g>
          <rect x={x - u(18)} y={y - u(66)} width={u(6.5)} height={u(26)} rx="3" fill={skin} />
          <rect x={x + u(8)} y={y - u(98)} width={u(6.5)} height={u(32)} rx="3" fill={skin} />
        </g>
      ) : (
        <g>
          <rect x={x - u(18)} y={y - u(68)} width={u(6.5)} height={u(28)} rx="3" fill={skin} />
          <rect x={x + u(12)} y={y - u(68)} width={u(6.5)} height={u(28)} rx="3" fill={skin} />
        </g>
      )}
      {(hairStyle === "puff" || hairStyle === "wrap") && (
        <ellipse cx={x} cy={y - u(84)} rx={u(hairStyle === "puff" ? 14 : 12)} ry={u(12)} fill={hair} />
      )}
      <circle cx={x} cy={y - u(78)} r={u(10)} fill={skin} />
      {hairStyle === "short" && (
        <path
          d={`M ${x - u(9)} ${y - u(80)} Q ${x} ${y - u(98)} ${x + u(9)} ${y - u(80)} L ${x + u(7)} ${y - u(86)} Q ${x} ${y - u(92)} ${x - u(7)} ${y - u(86)} Z`}
          fill={hair}
        />
      )}
      {hairStyle === "wrap" && (
        <rect x={x - u(11)} y={y - u(88)} width={u(22)} height={u(8)} rx="3" fill={hair} />
      )}
      {hairStyle === "braids" && (
        <g fill={hair}>
          <path d={`M ${x - u(8)} ${y - u(82)} Q ${x} ${y - u(100)} ${x + u(8)} ${y - u(82)}`} />
          <rect x={x - u(12)} y={y - u(78)} width={u(4)} height={u(26)} rx="2" />
          <rect x={x + u(8)} y={y - u(78)} width={u(4)} height={u(26)} rx="2" />
        </g>
      )}
    </g>
  );
  if (!flip) return body;
  return (
    <g transform={`translate(${x} 0) scale(-1 1) translate(${-x} 0)`}>{body}</g>
  );
}

function Plant({ x, y, s = 1, pot = "#9a4030", leaf = "#2f6b45" }) {
  return (
    <g>
      <ellipse cx={x - 12 * s} cy={y - 28 * s} rx={12 * s} ry={16 * s} fill={leaf} />
      <ellipse cx={x + 12 * s} cy={y - 26 * s} rx={11 * s} ry={15 * s} fill="#3d7d52" />
      <ellipse cx={x} cy={y - 40 * s} rx={13 * s} ry={18 * s} fill={leaf} />
      <rect x={x - 9 * s} y={y - 16 * s} width={18 * s} height={16 * s} rx="2" fill={pot} />
    </g>
  );
}

function Mark({ x, y, fill = "rgba(20,16,12,.45)" }) {
  return (
    <text x={x} y={y} fill={fill} fontSize="13" fontFamily="Jost, Avenir Next, Helvetica Neue, Arial, sans-serif" fontWeight="500">
      artlog
    </text>
  );
}

function Shadow({ x, y, rx = 28 }) {
  return <ellipse cx={x} cy={y} rx={rx} ry="7" fill="rgba(0,0,0,.12)" />;
}

const scenes = {
  "balcony-hour": {
    bg: "#f0a15a",
    draw: (uid) => (
      <g>
        <circle cx="438" cy="74" r="36" fill="#fff3d2" />
        <circle cx="438" cy="74" r="54" fill="none" stroke="rgba(255,243,210,.45)" strokeWidth="10" />
        <rect x="0" y="188" width="520" height="70" fill="#2f7578" />
        <path d="M0 188 Q140 168 260 186 T520 176 V210 H0 Z" fill="#3e908c" />
        <rect x="0" y="236" width="520" height="144" fill="#efd8bc" />
        <Plant x={78} y={300} s={1.15} />
        <Shadow x={210} y={352} rx={70} />
        <Person id={`${uid}a`} x={168} y={356} s={1.28} skin="#3a2418" top="#f4efe4" bottom="#1d3c52" hairStyle="short" />
        <Person id={`${uid}b`} x={248} y={360} s={1.34} skin="#6a412b" top="#c4475c" bottom="#243044" hairStyle="puff" pose="dance" pattern="dots" />
        <Person id={`${uid}c`} x={336} y={354} s={1.22} skin="#d09a74" top="#1f4f4c" bottom="#efe4d4" hairStyle="wrap" hair="#f7f1e6" />
        <g stroke="#8d6244" strokeWidth="3.5" fill="none">
          <line x1="0" y1="268" x2="520" y2="268" />
          {Array.from({ length: 16 }, (_, i) => (
            <line key={i} x1={16 + i * 32} y1="268" x2={16 + i * 32} y2="318" />
          ))}
        </g>
        <Mark x="22" y="362" />
      </g>
    ),
  },
  "the-last-ferry": {
    bg: "#d5e6ee",
    draw: (uid) => (
      <g>
        <rect x="0" y="168" width="520" height="212" fill="#7eafc2" />
        <path d="M0 200 Q80 184 160 200 T320 196 T520 188 V230 H0 Z" fill="#98c4d2" />
        <path d="M150 214 L390 206 L410 268 L132 276 Z" fill="#f4efe4" />
        <path d="M150 214 L390 206 L378 226 L158 232 Z" fill="#b6403a" />
        <rect x="214" y="154" width="92" height="62" rx="3" fill="#f7f3ea" />
        <rect x="226" y="166" width="22" height="16" fill="#8ec4d4" />
        <rect x="256" y="166" width="22" height="16" fill="#8ec4d4" />
        <rect x="286" y="166" width="12" height="16" fill="#8ec4d4" />
        <rect x="248" y="128" width="8" height="28" fill="#243044" />
        <path d="M256 132 L292 146 L256 158 Z" fill="#f2efe6" />
        <rect x="70" y="250" width="150" height="16" fill="#c4a27a" />
        <rect x="40" y="266" width="200" height="14" fill="#b8926a" />
        <Person id={`${uid}a`} x={92} y={300} s={1.05} skin="#4a2e22" top="#243e68" bottom="#efe8dc" />
        <Person id={`${uid}b`} x={148} y={304} s={1.02} skin="#2b1a12" top="#e6d3b0" bottom="#1e3a4c" hairStyle="braids" pose="walk" />
        <path d="M40 86 q10 -8 18 2" fill="none" stroke="#243044" strokeWidth="2" />
        <path d="M70 64 q10 -8 18 2" fill="none" stroke="#243044" strokeWidth="2" />
        <circle cx="430" cy="70" r="18" fill="#fff6dd" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "salt-and-linen": {
    bg: "#e6ded2",
    draw: (uid) => (
      <g>
        <rect x="40" y="36" width="280" height="170" fill="#8fb8c9" />
        <rect x="40" y="36" width="280" height="170" fill="none" stroke="#f7f4ee" strokeWidth="10" />
        <line x1="180" y1="36" x2="180" y2="206" stroke="#f7f4ee" strokeWidth="8" />
        <line x1="40" y1="120" x2="320" y2="120" stroke="#f7f4ee" strokeWidth="8" />
        <path d="M36 230 Q180 250 330 226" fill="none" stroke="#2a241c" strokeWidth="2" />
        <rect x="70" y="214" width="46" height="58" fill="#f4efe6" />
        <rect x="128" y="206" width="40" height="66" fill="#d4534a" />
        <rect x="180" y="218" width="50" height="52" fill="#245c74" />
        <rect x="242" y="210" width="38" height="60" fill="#e6c36a" />
        <rect x="0" y="360" width="360" height="120" fill="#d9cbb8" />
        <Person id={`${uid}a`} x={120} y={400} s={1.2} skin="#6b422c" top="#f7f3ea" bottom="#243044" hairStyle="puff" />
        <Person id={`${uid}b`} x={210} y={404} s={1.15} skin="#c4896a" top="#1f4d4a" bottom="#e7d7c1" hairStyle="wrap" hair="#f4efe6" pattern="bands" ink="rgba(255,255,255,.35)" />
        <Mark x="20" y="458" />
      </g>
    ),
  },
  "needle-drop": {
    bg: "#f6efe6",
    draw: (uid) => (
      <g>
        <ellipse cx="260" cy="250" rx="180" ry="70" fill="#c4554a" />
        <ellipse cx="260" cy="250" rx="150" ry="52" fill="#a8443c" />
        <rect x="54" y="168" width="70" height="96" rx="4" fill="#242424" />
        <circle cx="89" cy="214" r="22" fill="#1a1a1a" />
        <circle cx="89" cy="214" r="6" fill="#c4554a" />
        <rect x="390" y="150" width="46" height="120" rx="4" fill="#2a2a2a" />
        <rect x="400" y="164" width="26" height="18" fill="#3a3a3a" />
        <rect x="400" y="190" width="26" height="18" fill="#3a3a3a" />
        <circle cx="300" cy="118" r="34" fill="#1c1c1c" />
        <circle cx="300" cy="118" r="10" fill="#e6d3b0" />
        <rect x="292" y="70" width="6" height="28" fill="#888" />
        <Person id={`${uid}a`} x={210} y={300} s={1.25} skin="#3b2418" top="#f2c14e" bottom="#243044" hairStyle="short" pose="dance" />
        <Person id={`${uid}b`} x={300} y={304} s={1.2} skin="#8a5a3c" top="#f7f3ea" bottom="#1e3a4c" hairStyle="braids" pose="dance" pattern="dots" ink="#243044" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "a-song-you-know": {
    bg: "#e23f98",
    draw: (uid) => (
      <g>
        <rect x="0" y="250" width="520" height="130" fill="#c43184" />
        <rect x="36" y="70" width="86" height="110" rx="2" fill="#f7c1de" />
        <rect x="48" y="84" width="28" height="22" fill="#fff" />
        <rect x="82" y="84" width="28" height="22" fill="#fff" />
        <Plant x={70} y={230} s={0.8} pot="#5c2348" leaf="#7d355f" />
        <rect x="400" y="214" width="46" height="36" fill="#f4efe6" />
        <rect x="408" y="188" width="8" height="30" fill="#e7d3b4" />
        <rect x="430" y="188" width="8" height="30" fill="#e7d3b4" />
        <Person id={`${uid}a`} x={170} y={330} s={1.15} skin="#2b1a12" top="#1c1c1c" bottom="#f4efe6" hairStyle="short" pose="dance" />
        <Person id={`${uid}b`} x={230} y={336} s={1.22} skin="#d09a74" top="#f2c14e" bottom="#243044" hairStyle="puff" pose="dance" />
        <Person id={`${uid}c`} x={292} y={328} s={1.12} skin="#6b422c" top="#f7f4ee" bottom="#5c2348" hairStyle="braids" pose="dance" pattern="stripes" />
        <Person id={`${uid}d`} x={352} y={334} s={1.08} skin="#4a2e22" top="#2a6f86" bottom="#f4efe6" hairStyle="wrap" hair="#f6e7a8" pose="dance" />
        <Mark x="22" y="360" fill="rgba(255,255,255,.7)" />
      </g>
    ),
  },
  shortwave: {
    bg: "#1b2744",
    draw: (uid) => (
      <g>
        <rect x="28" y="28" width="304" height="250" rx="4" fill="#24365f" />
        <circle cx="250" cy="110" r="36" fill="#f6e7b2" />
        <circle cx="70" cy="70" r="2" fill="#fff" />
        <circle cx="110" cy="96" r="1.6" fill="#fff" />
        <circle cx="150" cy="58" r="1.8" fill="#fff" />
        <circle cx="200" cy="78" r="1.4" fill="#fff" />
        <rect x="40" y="300" width="280" height="16" rx="2" fill="#c4a27a" />
        <rect x="70" y="246" width="86" height="54" rx="6" fill="#d8a24a" />
        <circle cx="100" cy="273" r="14" fill="#1b2744" />
        <circle cx="132" cy="273" r="8" fill="#1b2744" />
        <rect x="188" y="262" width="22" height="30" rx="2" fill="#f4efe6" />
        <Person id={`${uid}a`} x={230} y={400} s={1.25} skin="#6b422c" top="#e6d3b0" bottom="#142033" hairStyle="short" pose="sit" />
        <Mark x="20" y="460" fill="rgba(255,244,220,.65)" />
      </g>
    ),
  },
  kickoff: {
    bg: "#b9d7ef",
    draw: (uid) => (
      <g>
        <rect x="0" y="118" width="520" height="262" fill="#7dba6e" />
        <rect x="36" y="150" width="448" height="200" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="3" />
        <line x1="260" y1="150" x2="260" y2="350" stroke="rgba(255,255,255,.85)" strokeWidth="3" />
        <circle cx="260" cy="250" r="36" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="3" />
        <rect x="36" y="210" width="28" height="80" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="3" />
        <rect x="456" y="210" width="28" height="80" fill="none" stroke="rgba(255,255,255,.85)" strokeWidth="3" />
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={40 + i * 34} cy={96} r="9" fill={i % 2 ? "#3b2418" : "#d09a74"} />
        ))}
        <rect x="0" y="108" width="520" height="12" fill="#e7d7c1" />
        <Person id={`${uid}a`} x={150} y={300} s={0.85} skin="#4a2e22" top="#f4efe6" bottom="#1d3557" />
        <Person id={`${uid}b`} x={230} y={292} s={0.82} skin="#2b1a12" top="#b6403a" bottom="#f4efe6" hairStyle="short" pose="walk" />
        <Person id={`${uid}c`} x={330} y={304} s={0.88} skin="#c4896a" top="#f2c14e" bottom="#243044" hairStyle="braids" />
        <Person id={`${uid}d`} x={400} y={286} s={0.78} skin="#6b422c" top="#1f4d4a" bottom="#efe8dc" hairStyle="puff" pose="walk" />
        <circle cx="275" cy="230" r="7" fill="#f7f4ee" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "half-time-oranges": {
    bg: "#f3e6cf",
    draw: (uid) => (
      <g>
        <rect x="0" y="300" width="520" height="80" fill="#7dba6e" />
        <rect x="70" y="250" width="250" height="14" rx="2" fill="#8d6244" />
        <rect x="90" y="264" width="10" height="40" fill="#6e4c34" />
        <rect x="290" y="264" width="10" height="40" fill="#6e4c34" />
        <Person id={`${uid}a`} x={120} y={250} s={1.05} skin="#3b2418" top="#f2c14e" bottom="#1d3557" pose="sit" />
        <Person id={`${uid}b`} x={190} y={250} s={1.05} skin="#8a5a3c" top="#f4efe6" bottom="#243044" hairStyle="braids" pose="sit" />
        <Person id={`${uid}c`} x={255} y={250} s={1} skin="#d09a74" top="#b6403a" bottom="#1e3a4c" hairStyle="puff" pose="sit" />
        <rect x="360" y="236" width="86" height="64" rx="3" fill="#c47a3a" />
        <circle cx="382" cy="258" r="10" fill="#ef8b2c" />
        <circle cx="404" cy="252" r="10" fill="#f2a03a" />
        <circle cx="424" cy="262" r="10" fill="#e07a24" />
        <rect x="340" y="214" width="10" height="28" rx="2" fill="#d7e7f5" />
        <rect x="356" y="214" width="10" height="28" rx="2" fill="#d7e7f5" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "the-keeper": {
    bg: "#8ebbe0",
    draw: (uid) => (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={30 + (i % 4) * 90} cy={40 + Math.floor(i / 4) * 36} r="16" fill="rgba(255,255,255,.28)" />
        ))}
        <rect x="48" y="120" width="264" height="210" fill="none" stroke="#f7f4ee" strokeWidth="6" />
        <line x1="48" y1="190" x2="312" y2="190" stroke="#f7f4ee" strokeWidth="4" />
        <line x1="180" y1="120" x2="180" y2="330" stroke="#f7f4ee" strokeWidth="4" />
        <Person id={`${uid}a`} x={180} y={430} s={1.45} skin="#4a2e22" top="#f2c14e" bottom="#1d3557" hairStyle="short" pattern="bands" ink="rgba(0,0,0,.25)" />
        <circle cx="250" cy="210" r="12" fill="#f7f4ee" />
        <Mark x="20" y="460" />
      </g>
    ),
  },
  "puddle-bus": {
    bg: "#d5d8dc",
    draw: (uid) => (
      <g>
        <rect x="0" y="230" width="520" height="150" fill="#b7bcc2" />
        <ellipse cx="250" cy="300" rx="160" ry="28" fill="#9aa3ab" />
        <g opacity="0.45" transform="translate(0 40)">
          <rect x="120" y="168" width="250" height="78" rx="10" fill="#e2b33a" />
        </g>
        <rect x="120" y="118" width="250" height="86" rx="12" fill="#e2b33a" />
        <rect x="136" y="132" width="36" height="28" rx="2" fill="#f7f4ee" />
        <rect x="180" y="132" width="36" height="28" rx="2" fill="#f7f4ee" />
        <rect x="224" y="132" width="36" height="28" rx="2" fill="#f7f4ee" />
        <rect x="268" y="132" width="36" height="28" rx="2" fill="#f7f4ee" />
        <rect x="312" y="132" width="40" height="52" rx="2" fill="#f7f4ee" />
        <circle cx="168" cy="204" r="14" fill="#2a2a2a" />
        <circle cx="320" cy="204" r="14" fill="#2a2a2a" />
        <path d="M70 150 q30 20 0 46 q30 -6 8 28" fill="#b6403a" />
        <line x1="78" y1="150" x2="78" y2="250" stroke="#2a241c" strokeWidth="3" />
        <Person id={`${uid}a`} x={78} y={268} s={0.95} skin="#3b2418" top="#243e68" bottom="#1c1c1c" />
        <path d="M430 160 q-28 18 0 40 q-24 -4 -6 24" fill="#245c74" />
        <line x1="424" y1="160" x2="424" y2="248" stroke="#2a241c" strokeWidth="3" />
        <Person id={`${uid}b`} x={430} y={270} s={0.95} skin="#c4896a" top="#f4efe6" bottom="#243044" hairStyle="puff" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "green-awning": {
    bg: "#f3ecdf",
    draw: (uid) => (
      <g>
        <rect x="40" y="150" width="280" height="230" fill="#e7d3b4" />
        <path d="M28 150 Q70 190 110 150 Q150 190 190 150 Q230 190 270 150 Q310 190 332 150 V130 H28 Z" fill="#2f6b45" />
        <rect x="70" y="188" width="150" height="120" fill="#8fb8c9" />
        <rect x="70" y="188" width="150" height="120" fill="none" stroke="#f7f4ee" strokeWidth="8" />
        <rect x="236" y="200" width="62" height="150" fill="#8d3a32" />
        <circle cx="250" cy="276" r="3" fill="#e6c36a" />
        <path d="M150 360 q26 16 0 40" fill="#b6403a" />
        <line x1="168" y1="352" x2="168" y2="430" stroke="#2a241c" strokeWidth="3" />
        <Person id={`${uid}a`} x={150} y={446} s={1.05} skin="#4a2e22" top="#243e68" bottom="#1c1c1c" />
        <Person id={`${uid}b`} x={214} y={448} s={1.02} skin="#d09a74" top="#f2c14e" bottom="#243044" hairStyle="wrap" hair="#f4efe6" />
        <Mark x="20" y="462" />
      </g>
    ),
  },
  "lantern-row": {
    bg: "#3c245c",
    draw: (uid) => (
      <g>
        <rect x="0" y="250" width="520" height="130" fill="#241814" />
        <path d="M20 78 Q260 120 500 70" fill="none" stroke="#e6c36a" strokeWidth="2" />
        {[70, 150, 230, 310, 400, 470].map((x, i) => (
          <g key={x}>
            <line x1={x} y1={78 + Math.sin(i) * 8} x2={x} y2={108} stroke="#e6c36a" strokeWidth="1.4" />
            <ellipse cx={x} cy={126} rx="16" ry="20" fill={i % 2 ? "#f0b429" : "#f4d58a"} />
          </g>
        ))}
        <rect x="300" y="200" width="150" height="70" fill="#6b3a2a" />
        <rect x="300" y="188" width="150" height="16" fill="#e6c36a" />
        <Person id={`${uid}a`} x={120} y={340} s={1.15} skin="#3b2418" top="#f4efe6" bottom="#1c1c1c" hairStyle="short" />
        <Person id={`${uid}b`} x={190} y={346} s={1.2} skin="#c4896a" top="#b6403a" bottom="#243044" hairStyle="puff" pose="walk" />
        <Person id={`${uid}c`} x={270} y={338} s={1.05} skin="#6b422c" top="#f2c14e" bottom="#1e3a4c" hairStyle="braids" />
        <Person id={`${uid}d`} x={360} y={332} s={0.95} skin="#d09a74" top="#1f4d4a" bottom="#f4efe6" hairStyle="wrap" hair="#f6e7a8" />
        <Mark x="22" y="360" fill="rgba(255,236,200,.7)" />
      </g>
    ),
  },
  "the-soup-stall": {
    bg: "#f0d2b4",
    draw: (uid) => (
      <g>
        <path d="M20 70 Q70 110 110 70 Q150 110 190 70 Q230 110 270 70 Q310 110 340 70 V52 H20 Z" fill="#b6403a" />
        <rect x="30" y="250" width="300" height="22" fill="#8d6244" />
        <rect x="40" y="272" width="16" height="90" fill="#6e4c34" />
        <rect x="300" y="272" width="16" height="90" fill="#6e4c34" />
        <ellipse cx="160" cy="230" rx="46" ry="22" fill="#d8d2cc" />
        <ellipse cx="160" cy="220" rx="40" ry="16" fill="#efe8dc" />
        <path d="M140 200 q8 -20 4 -36" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="3" />
        <path d="M168 196 q6 -24 2 -40" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="3" />
        <circle cx="70" cy="236" r="12" fill="#f4efe6" />
        <circle cx="96" cy="240" r="12" fill="#f4efe6" />
        <circle cx="230" cy="238" r="12" fill="#efe4d4" />
        <Person id={`${uid}a`} x={120} y={430} s={1.15} skin="#4a2e22" top="#f7f3ea" bottom="#243044" hairStyle="wrap" hair="#1a120e" />
        <Person id={`${uid}b`} x={250} y={436} s={1.12} skin="#2b1a12" top="#1f4d4a" bottom="#e7d7c1" hairStyle="short" />
        <Mark x="20" y="460" />
      </g>
    ),
  },
  "closing-time": {
    bg: "#2c3148",
    draw: (uid) => (
      <g>
        <rect x="0" y="250" width="520" height="130" fill="#1b1e2c" />
        <rect x="70" y="90" width="180" height="180" fill="#3a4158" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x="78" y={98 + i * 16} width="164" height="10" fill="#2c3148" />
        ))}
        <rect x="300" y="150" width="8" height="120" fill="#c4a27a" />
        <ellipse cx="304" cy="132" rx="18" ry="22" fill="#f0b429" />
        <circle cx="304" cy="132" r="6" fill="#fff3d2" />
        <Person id={`${uid}a`} x={400} y={330} s={1.15} skin="#6b422c" top="#e6d3b0" bottom="#141820" hairStyle="short" pose="walk" />
        <ellipse cx="150" cy="300" rx="16" ry="8" fill="#1a120e" />
        <circle cx="162" cy="292" r="7" fill="#1a120e" />
        <path d="M168 288 q10 -6 8 2" fill="none" stroke="#1a120e" strokeWidth="2" />
        <Mark x="22" y="360" fill="rgba(255,236,200,.65)" />
      </g>
    ),
  },
  "third-floor": {
    bg: "#e4d2be",
    draw: (uid) => (
      <g>
        {[0, 1, 2].map((col) =>
          [0, 1, 2, 3].map((row) => {
            const lit = col === 1 && row === 1;
            return (
              <g key={`${col}-${row}`}>
                <rect x={36 + col * 100} y={40 + row * 100} width="78" height="78" fill={lit ? "#f6d98a" : "#8aa4b5"} />
                <rect x={36 + col * 100} y={40 + row * 100} width="78" height="78" fill="none" stroke="#f7f1e8" strokeWidth="6" />
              </g>
            );
          })
        )}
        <Person id={`${uid}a`} x={176} y={196} s={0.62} skin="#6b422c" top="#b6403a" bottom="#243044" hairStyle="puff" />
        <Plant x={214} y={196} s={0.45} />
        <rect x="250" y="360" width="8" height="90" fill="#2a241c" />
        <circle cx="254" cy="348" r="14" fill="#f6e7b2" />
        <Mark x="20" y="460" />
      </g>
    ),
  },
  "across-the-courtyard": {
    bg: "#f7f1e8",
    draw: (uid) => (
      <g>
        <rect x="40" y="40" width="300" height="300" fill="#e7d7c4" />
        {[0, 1, 2].map((col) =>
          [0, 1, 2].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={58 + col * 92}
              y={58 + row * 92}
              width="70"
              height="64"
              fill={col === 2 && row === 0 ? "#f6d98a" : "#7ea0b4"}
            />
          ))
        )}
        <Person id={`${uid}a`} x={286} y={150} s={0.55} skin="#c4896a" top="#f4efe6" bottom="#1d3557" hairStyle="short" />
        <ellipse cx="430" cy="250" rx="70" ry="90" fill="#2f6b45" />
        <rect x="422" y="250" width="16" height="90" fill="#6e4c34" />
        <path d="M360 70 Q400 90 450 68" fill="none" stroke="#2a241c" strokeWidth="2" />
        <rect x="372" y="78" width="22" height="30" fill="#f4efe6" />
        <rect x="400" y="86" width="18" height="26" fill="#d4534a" />
        <rect x="424" y="74" width="20" height="32" fill="#245c74" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "gutter-regatta": {
    bg: "#e4eee6",
    draw: (uid) => (
      <g>
        <rect x="0" y="210" width="520" height="170" fill="#d5ddd4" />
        <rect x="0" y="248" width="520" height="28" fill="#e2b33a" />
        <path d="M0 276 Q80 300 160 278 T320 286 T520 270 V320 H0 Z" fill="#8fb8c4" />
        <path d="M90 286 l28 -16 l28 16 l-8 10 h-40 z" fill="#f7f4ee" />
        <path d="M200 292 l24 -14 l24 14 l-6 8 h-36 z" fill="#f2c14e" />
        <path d="M310 280 l26 -16 l26 16 l-7 10 h-38 z" fill="#f7f4ee" />
        <path d="M400 296 l22 -12 l22 12 l-5 8 h-34 z" fill="#d4534a" />
        <Person id={`${uid}a`} x={120} y={230} s={1.05} skin="#4a2e22" top="#243e68" bottom="#efe8dc" pose="sit" />
        <Person id={`${uid}b`} x={250} y={226} s={1} skin="#8a5a3c" top="#f4efe6" bottom="#1e3a4c" hairStyle="braids" pose="sit" />
        <Mark x="22" y="360" />
      </g>
    ),
  },
  "after-school": {
    bg: "#f0c7a4",
    draw: (uid) => (
      <g>
        <rect x="0" y="300" width="360" height="180" fill="#e7b48c" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="0" y={330 + i * 28} width="360" height="6" fill="rgba(255,255,255,.28)" />
        ))}
        <path d="M70 300 l22 -14 l22 14 l-6 8 h-32 z" fill="#f7f4ee" />
        <path d="M250 292 l22 -14 l22 14 l-6 8 h-32 z" fill="#245c74" />
        <rect x="40" y="250" width="28" height="22" rx="3" fill="#243e68" />
        <rect x="300" y="246" width="28" height="22" rx="3" fill="#b6403a" />
        <Person id={`${uid}a`} x={110} y={430} s={1.2} skin="#6b422c" top="#f7f3ea" bottom="#1d3557" hairStyle="puff" />
        <Person id={`${uid}b`} x={200} y={436} s={1.15} skin="#d09a74" top="#f2c14e" bottom="#243044" hairStyle="braids" />
        <Person id={`${uid}c`} x={275} y={428} s={1.1} skin="#3b2418" top="#1f4d4a" bottom="#efe8dc" hairStyle="short" />
        <Mark x="20" y="460" />
      </g>
    ),
  },
};

export function Artwork({ id, title, aspect = "land" }) {
  const uid = useId().replace(/:/g, "");
  const scene = scenes[id];
  const w = aspect === "port" ? 360 : 520;
  const h = aspect === "port" ? 480 : 380;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} className="artwork">
      <rect width={w} height={h} fill={scene?.bg || "#e7e0d4"} />
      {scene ? scene.draw(uid) : null}
    </svg>
  );
}

export function StudioDrawing() {
  return (
    <svg className="studio-drawing" viewBox="0 0 860 720" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M430 80c40 10 70 48 78 92 30 8 62 36 70 74 18 70-10 130-48 160" />
        <path d="M470 120c-20 30-18 70 4 100" />
        <path d="M250 250c40-80 150-120 250-80" />
        <ellipse cx="430" cy="300" rx="150" ry="170" />
        <path d="M340 250c20 40 40 70 30 120" />
        <path d="M520 240c-10 50 10 90 40 130" />
        <path d="M390 300c20 10 40 10 70 0" />
        <path d="M400 340h70" />
        <path d="M430 340c-6 30-4 50 6 70" />
        <path d="M300 470c40 50 180 70 280 10" />
        <path d="M120 520h620" />
        <path d="M160 520v90h180v-90" />
        <path d="M180 545h140M180 568h140M180 590h90" />
        <rect x="470" y="500" width="150" height="110" />
        <path d="M470 500l30-28h150" />
        <path d="M620 472v28" />
        <circle cx="690" cy="250" r="46" />
        <path d="M690 204v-40M690 296v20M646 250h-24M734 250h24" />
        <path d="M150 250c-30 40-20 120 10 160" />
        <path d="M120 300h70M126 330h60" />
        <path d="M80 640h700" />
        <path d="M200 640c20-40 40-40 60 0M360 640c16-28 36-28 54 0" />
      </g>
    </svg>
  );
}
