// Original pen trajectories. Separate pen lifts keep the crossbar and flourish natural.
const strokes = [
  ['M8 78 C24 80 51 14 62 13 C70 12 47 74 55 74 Q62 75 69 60 M23 58 Q47 48 64 51', .52],
  ['M65 68 Q81 42 75 57 L68 72 Q91 42 86 59 Q75 84 94 65 C101 56 126 11 114 18 C103 23 99 50 91 73 Q116 43 109 60 Q100 82 119 63 Q131 45 125 58 Q110 87 136 58 L131 70 Q133 76 143 63 C155 45 173 9 160 19 Q145 33 139 70 C146 48 163 48 155 63 Q147 78 142 69 Q154 74 169 57 C157 53 147 83 164 67 L176 53 Q159 82 180 65 L189 52 Q175 85 196 65 Q210 45 201 50 Q195 58 218 54', 1.12],
  ['M225 44 C239 11 259 15 250 44 L241 76 C253 69 282 12 294 15 Q302 21 277 43', .42],
  ['M268 68 C294 54 280 46 270 62 Q258 84 285 66 Q296 57 298 50 Q300 45 296 48 Q289 56 303 55 Q285 84 310 64 L319 53 L311 71 Q334 42 325 62 L321 71 Q346 42 337 62 Q326 82 349 63 C360 48 366 53 359 58 C348 52 335 83 352 69 L366 53 Q348 82 372 64 Q387 54 395 56', .68],
  ['M107 91 C160 77 281 72 382 80 Q395 82 380 85', .26],
]

export default function Signature() {
  let start = 0.2
  return <svg className="welcome-signature" viewBox="0 0 406 103" role="img" aria-label="Anubhav Verma">
    <defs><linearGradient id="signature-ink" x2="0.4" y2="1"><stop stopColor="#a9bbdc"/><stop offset=".48" stopColor="white"/><stop offset="1" stopColor="#b6badc"/></linearGradient></defs>
    {strokes.map(([d, duration]) => {
      const begin = start
      start += duration
      return <g key={d}><path d={d} pathLength="1" fill="none" stroke="url(#signature-ink)" strokeWidth="2.55" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset="1">
        <animate attributeName="stroke-dashoffset" from="1" to="0" begin={begin+'s'} dur={duration+'s'} fill="freeze"/>
      </path><circle r="2.2" fill="white" opacity="0"><set attributeName="opacity" to="1" begin={begin+'s'} dur={duration+'s'}/><animateMotion path={d} begin={begin+'s'} dur={duration+'s'}/></circle></g>
    })}
  </svg>
}
