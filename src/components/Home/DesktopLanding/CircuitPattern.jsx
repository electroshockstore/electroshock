import EnergyLine from '../../ui/EnergyLine';

const PCB_PATH = 'M44.1 224a5 5 0 1 1 0 2H0v-2h44.1zm160 48a5 5 0 1 1 0 2H82v-2h122.1zm57.8-46a5 5 0 1 1 0-2H304v2h-42.1zm0 16a5 5 0 1 1 0-2H304v2h-42.1zm6.2-114a5 5 0 1 1 0 2h-86.2a5 5 0 1 1 0-2h86.2zm-256-48a5 5 0 1 1 0 2H0v-2h12.1zm185.8 34a5 5 0 1 1 0-2h86.2a5 5 0 1 1 0 2h-86.2zM258 12.1a5 5 0 1 1-2 0V0h2v12.1zm-64 208a5 5 0 1 1-2 0v-54.2a5 5 0 1 1 2 0v54.2zm48-198.2V80h62v2h-64V21.9a5 5 0 1 1 2 0zm16 16V64h46v2h-48V37.9a5 5 0 1 1 2 0zm-128 96V208h16v12.1a5 5 0 1 1-2 0V210h-16v-76.1a5 5 0 1 1 2 0zm-5.9-21.9a5 5 0 1 1 0 2H114v48H85.9a5 5 0 1 1 0-2H112v-48h12.1zm-6.2 130a5 5 0 1 1 0-2H176v-74.1a5 5 0 1 1 2 0V242h-60.1zm-16-64a5 5 0 1 1 0-2H114v48h10.1a5 5 0 1 1 0 2H112v-48h-10.1zM66 284.1a5 5 0 1 1-2 0V274H50v30h-2v-32h18v12.1zM236.1 176a5 5 0 1 1 0 2H226v94h48v32h-2v-30h-48v-98h12.1zm25.8-30a5 5 0 1 1 0-2H274v44.1a5 5 0 1 1-2 0V146h-10.1zm-64 96a5 5 0 1 1 0-2H208v-80h16v-14h-42.1a5 5 0 1 1 0-2H226v18h-16v80h-12.1zm86.2-210a5 5 0 1 1 0 2H272V0h2v32h10.1zM98 101.9V146H53.9a5 5 0 1 1 0-2H96v-42.1a5 5 0 1 1 2 0zM53.9 34a5 5 0 1 1 0-2H80V0h2v34H53.9zm60.1 3.9V66H82v64H69.9a5 5 0 1 1 0-2H80V64h32V37.9a5 5 0 1 1 2 0zM101.9 82a5 5 0 1 1 0-2H128V37.9a5 5 0 1 1 2 0V82h-28.1zm16-64a5 5 0 1 1 0-2H146v44.1a5 5 0 1 1-2 0V18h-26.1zm102.2 270a5 5 0 1 1 0 2H98v14h-2v-16h124.1zM242 149.9V160h16v34h-16v62h48v48h-2v-46h-48v-66h16v-30h-16v-12.1a5 5 0 1 1 2 0zM53.9 18a5 5 0 1 1 0-2H64V2H48V0h18v18H53.9zm112 32a5 5 0 1 1 0-2H192V0h50v2h-48v48h-28.1zm-48-48a5 5 0 0 1-9.8-2h2.07a3 3 0 1 0 5.66 0H178v34h-18V21.9a5 5 0 1 1 2 0V32h14V2h-58.1zm0 96a5 5 0 1 1 0-2H137l32-32h39V21.9a5 5 0 1 1 2 0V66h-40.17l-32 32H117.9zm28.1 90.1a5 5 0 1 1-2 0v-76.51L175.59 80H224V21.9a5 5 0 1 1 2 0V82h-49.59L146 112.41v75.69zm16 32a5 5 0 1 1-2 0v-99.51L184.59 96H300.1a5 5 0 0 1 3.9-3.9v2.07a3 3 0 0 0 0 5.66v2.07a5 5 0 0 1-3.9-3.9H185.41L162 121.41v98.69zm-144-64a5 5 0 1 1-2 0v-3.51l48-48V48h32V0h2v50H66v55.41l-48 48v2.69zM50 53.9v43.51l-48 48V208h26.1a5 5 0 1 1 0 2H0v-65.41l48-48V53.9a5 5 0 1 1 2 0zm-16 16V89.41l-34 34v-2.82l32-32V69.9a5 5 0 1 1 2 0zM12.1 32a5 5 0 1 1 0 2H9.41L0 43.41V40.6L8.59 32h3.51zm265.8 18a5 5 0 1 1 0-2h18.69l7.41-7.41v2.82L297.41 50H277.9zm-16 160a5 5 0 1 1 0-2H288v-71.41l16-16v2.82l-14 14V210h-28.1zm-208 32a5 5 0 1 1 0-2H64v-22.59L40.59 194H21.9a5 5 0 1 1 0-2H41.41L66 216.59V242H53.9zm150.2 14a5 5 0 1 1 0 2H96v-56.6L56.6 162H37.9a5 5 0 1 1 0-2h19.5L98 200.6V256h106.1zm-150.2 2a5 5 0 1 1 0-2H80v-46.59L48.59 178H21.9a5 5 0 1 1 0-2H49.41L82 208.59V258H53.9zM34 39.8v1.61L9.41 66H0v-2h8.59L32 40.59V0h2v39.8zM2 300.1a5 5 0 0 1 3.9 3.9H3.83A3 3 0 0 0 0 302.17V256h18v48h-2v-46H2v42.1zM34 241v63h-2v-62H0v-2h34v1zM17 18H0v-2h16V0h2v18h-1zm273-2h14v2h-16V0h2v16zm-32 273v15h-2v-14h-14v14h-2v-16h18v1zM0 92.1A5.02 5.02 0 0 1 6 97a5 5 0 0 1-6 4.9v-2.07a3 3 0 1 0 0-5.66V92.1zM80 272h2v32h-2v-32zm37.9 32h-2.07a3 3 0 0 0-5.66 0h-2.07a5 5 0 0 1 9.8 0zM5.9 0A5.02 5.02 0 0 1 0 5.9V3.83A3 3 0 0 0 3.83 0H5.9zm294.2 0h2.07A3 3 0 0 0 304 3.83V5.9a5 5 0 0 1-3.9-5.9zm3.9 300.1v2.07a3 3 0 0 0-1.83 1.83h-2.07a5 5 0 0 1 3.9-3.9zM97 100a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-48 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 48a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 96a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-144a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-96 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm96 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-32 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM49 36a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-32 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM33 68a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-48a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 240a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm80-176a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 48a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm112 176a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-16 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 180a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0-32a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM17 84a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm32 64a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm16-16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z';

const TRACES = [
  'M209 21L208 65L170 65L138 96L117 97M273 189L273 145L261 145M237 177L225 177L225 272L272 273L272 303M0 65L9 64L32 41L33 1M6 304L1 300L1 257L17 257L16 303M240 303L241 289L256 289L256 303M261 209L289 208L289 138L303 122L304 121M289 1L289 16L303 17M261 241L303 241M269 129L181 129M21 193L41 193L64 216L65 240L53 241M97 1L97 48L65 49L65 105L17 153L17 157M97 101L97 144L53 145M110 0L109 2L112 5L116 4L117 1M17 1L16 17L0 17M0 93L4 95L5 98L2 101L0 100',
  'M13 33L9 33L0 43M33 69L32 89L0 123M45 225L0 225M241 1L193 1L193 48L165 49M145 189L145 112L176 81L225 80L225 21M113 37L112 65L81 65L81 128L69 129M161 221L161 122L185 97L301 97M0 241L33 241L32 303M48 303L49 273L64 273L65 285M53 257L81 256L81 209L49 177L21 177M53 33L81 32L81 1M241 21L241 81L303 81M277 49L297 49L303 42L304 41M37 161L57 161L96 200L97 257L205 257M161 21L161 33L177 32L176 1L117 1M85 161L113 160L113 113L125 113',
  'M49 53L48 97L1 146L1 208L29 209M303 65L257 65L257 37M145 61L145 17L117 17M303 225L261 225M221 289L97 289L96 303M177 165L177 240L117 241M197 241L209 240L209 161L224 161L225 145L181 145M101 177L113 177L113 224L125 225M285 113L197 113M48 1L65 1L65 16L53 17M241 149L241 161L257 161L257 192L241 193L241 256L288 257L288 303M129 133L129 208L144 209L145 221M285 33L273 32L273 1M205 273L81 273L80 303M101 81L129 80L129 37M193 221L193 165',
];

const ENERGY_TRACES = [0, 2];

const NODES = 'M49 17h0M113 17h0M161 17h0M209 17h0M225 17h0M241 17h0M257 17h0M17 33h0M49 33h0M113 33h0M129 33h0M257 33h0M289 33h0M49 49h0M161 49h0M273 49h0M33 65h0M145 65h0M17 81h0M97 81h0M97 97h0M113 97h0M129 113h0M193 113h0M289 113h0M65 129h0M129 129h0M177 129h0M273 129h0M49 145h0M177 145h0M241 145h0M257 145h0M17 161h0M33 161h0M81 161h0M177 161h0M193 161h0M17 177h0M97 177h0M241 177h0M17 193h0M145 193h0M273 193h0M33 209h0M257 209h0M49 225h0M129 225h0M145 225h0M161 225h0M193 225h0M257 225h0M49 241h0M113 241h0M193 241h0M257 241h0M49 257h0M209 257h0M209 273h0M65 289h0M225 289h0';

const CircuitPattern = ({
  className = '',
  id = 'es-circuit',
  scale = 1,
  baseOpacity = 0.22,
  energyOpacity = 0.85,
  focusX = '50%',
  focusY = '50%',
}) => {
  const energyTraces = TRACES.filter((_, index) => ENERGY_TRACES.includes(index));
  const energyPath = energyTraces.join('');

  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id={id}
          width="304"
          height="304"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <path d={PCB_PATH} fill="#8f8f8f" fillOpacity={baseOpacity} fillRule="evenodd" />
        </pattern>

        <pattern
          id={`${id}-energy`}
          width="304"
          height="304"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={energyPath} stroke="#ffe600" strokeOpacity="0.14" strokeWidth="9" />
            <path d={energyPath} stroke="#ffdd00" strokeOpacity="0.3" strokeWidth="5" />
            <path d={energyPath} stroke="#f5b800" strokeWidth="2" />
            <path d={NODES} stroke="#ffe600" strokeOpacity="0.3" strokeWidth="14" />
            <path d={NODES} stroke="#f5b800" strokeWidth="6" />
            <path d={NODES} stroke="#fffbe0" strokeWidth="3" />
          </g>
        </pattern>

        <pattern
          id={`${id}-flow`}
          width="304"
          height="304"
          patternUnits="userSpaceOnUse"
          patternTransform={`scale(${scale})`}
        >
          {energyTraces.map((trace, index) => (
            <EnergyLine
              key={index}
              d={trace}
              duration={2.4 + index * 0.8}
              delay={index * 0.6}
              colors={{ body: '#ffea00' }}
            />
          ))}
        </pattern>

        <radialGradient id={`${id}-band`} cx={focusX} cy={focusY} r="55%">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.3" stopColor="#ccc" />
          <stop offset="0.65" stopColor="#555" />
          <stop offset="1" stopColor="#111" />
        </radialGradient>

        <mask id={`${id}-mask`}>
          <rect width="100%" height="100%" fill={`url(#${id}-band)`} />
        </mask>
      </defs>

      <rect width="100%" height="100%" fill={`url(#${id})`} />

      <g mask={`url(#${id}-mask)`}>
        <rect width="100%" height="100%" fill={`url(#${id}-energy)`} opacity={energyOpacity} />
        <rect width="100%" height="100%" fill={`url(#${id}-flow)`} opacity="1" />
      </g>
    </svg>
  );
};

export default CircuitPattern;