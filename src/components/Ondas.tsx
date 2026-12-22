/** Ondas de luz de la primera sección: dos a cada lado, celestes hacia los bordes y blancas hacia el centro. */
const ONDAS = [
  { lado: "izq", linea: "M-6 545C110 582 196 664 300 746S430 838 590 884", zona: "M-6 545C110 582 196 664 300 746S430 838 590 884V941H-6Z", color: "A" },
  { lado: "izq", linea: "M-6 706C140 708 268 772 400 842S570 908 700 941", zona: "M-6 706C140 708 268 772 400 842S570 908 700 941H-6Z", color: "B" },
  { lado: "der", linea: "M1678 547C1540 566 1450 622 1340 688S1120 818 960 858", zona: "M1678 547C1540 566 1450 622 1340 688S1120 818 960 858V941H1678Z", color: "C" },
  { lado: "der", linea: "M1678 785C1530 780 1420 826 1310 868S1170 918 1050 941", zona: "M1678 785C1530 780 1420 826 1310 868S1170 918 1050 941H1678Z", color: "D" },
];

export default function Ondas() {
  return (
    <svg className="ondas" viewBox="0 0 1672 941" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id="o-luz-i" cx="-60" cy="500" r="470" gradientUnits="userSpaceOnUse"><stop stopColor="#8cc9fb" stopOpacity=".95" /><stop offset=".45" stopColor="#b9dafb" stopOpacity=".6" /><stop offset="1" stopColor="#dce9fa" stopOpacity="0" /></radialGradient>
        <radialGradient id="o-luz-d" cx="1760" cy="560" r="480" gradientUnits="userSpaceOnUse"><stop stopColor="#a9d8fb" stopOpacity=".8" /><stop offset=".5" stopColor="#cfe3fa" stopOpacity=".5" /><stop offset="1" stopColor="#e4eefb" stopOpacity="0" /></radialGradient>
        <linearGradient id="o-A" x1="0" y1="560" x2="300" y2="900" gradientUnits="userSpaceOnUse"><stop stopColor="#b9e0fd" /><stop offset=".38" stopColor="#9fcdf8" /><stop offset="1" stopColor="#e3effc" /></linearGradient>
        <linearGradient id="o-B" x1="0" y1="706" x2="70" y2="941" gradientUnits="userSpaceOnUse"><stop stopColor="#9fc9f5" /><stop offset=".5" stopColor="#c3dcf8" /><stop offset="1" stopColor="#eaf2fc" /></linearGradient>
        <linearGradient id="o-C" x1="1672" y1="560" x2="1560" y2="840" gradientUnits="userSpaceOnUse"><stop stopColor="#a0daf9" /><stop offset=".45" stopColor="#b4d6fb" /><stop offset="1" stopColor="#eaf4fe" /></linearGradient>
        <linearGradient id="o-D" x1="1672" y1="785" x2="1640" y2="941" gradientUnits="userSpaceOnUse"><stop stopColor="#95cff5" /><stop offset="1" stopColor="#d3e7f6" /></linearGradient>
        {/* Se apagan hacia el centro y hacia abajo */}
        <linearGradient id="o-ci" x1="0" x2="800" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset=".5" stopColor="#fff" stopOpacity=".95" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <linearGradient id="o-cd" x1="1672" x2="860" y1="0" y2="0" gradientUnits="userSpaceOnUse"><stop stopColor="#fff" /><stop offset=".5" stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <mask id="o-izq" maskUnits="userSpaceOnUse" x="-10" y="0" width="1692" height="941"><path fill="url(#o-ci)" d="M-10 0h1692v941H-10z" /></mask>
        <mask id="o-der" maskUnits="userSpaceOnUse" x="-10" y="0" width="1692" height="941"><path fill="url(#o-cd)" d="M-10 0h1692v941H-10z" /></mask>
        <filter id="o-halo" x="-20%" y="-40%" width="140%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
        {ONDAS.map((o) => <clipPath id={`o-z${o.color}`} key={o.color}><path d={o.zona} /></clipPath>)}
      </defs>
      <g className="ondas__luz">
        <path fill="url(#o-luz-i)" d="M0 0h836v941H0z" />
        <path fill="url(#o-luz-d)" d="M836 0h836v941H836z" />
      </g>
      {ONDAS.map((o, i) => (
        <g mask={`url(#o-${o.lado})`} key={o.color}>
          <g className={`onda onda--${o.lado}`} style={{ "--i": i % 2 } as React.CSSProperties}>
            <path className="onda__zona" fill={`url(#o-${o.color})`} d={o.zona} />
            <path className="onda__halo" d={o.linea} clipPath={`url(#o-z${o.color})`} filter="url(#o-halo)" />
            <path className="onda__filo" d={o.linea} pathLength={1} />
          </g>
        </g>
      ))}
    </svg>
  );
}
