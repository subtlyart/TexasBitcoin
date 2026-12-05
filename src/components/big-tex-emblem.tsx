import { useId } from "react";

type EmblemProps = {
  variant: "nav" | "hero" | "print";
  size?: number;
  active?: boolean;
  decorative?: boolean;
};

/** Four-colour separations drawn from the Big Tex portrait. The face stays
 * stationary while the brim, gaze and scarf tails move independently. */
export function BigTexEmblem({ variant, size, active, decorative }: EmblemProps) {
  const paper = variant === "print" ? "#FFFFFF" : "#F3EAD8";
  const ink = variant === "print" ? "#000000" : "#0A160E";
  const shadow = variant === "print" ? paper : "#5A584F";
  const scarf = variant === "print" ? paper : "#C95218";
  const detailed = variant !== "nav";
  const width = size ?? { nav: 40, hero: 180, print: 64 }[variant];

  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={width} height={width}
      viewBox="0 0 200 200" className={`big-tex big-tex--${variant}`}
      data-active={active || undefined} role={decorative ? undefined : "img"}
      aria-hidden={decorative || undefined} aria-label={decorative ? undefined : "Big Tex"}>
      {!decorative && <title>Big Tex</title>}
      {!decorative && <desc>A broad hat above a smiling carved mask and knotted neckerchief.</desc>}
      <rect width="200" height="200" rx="24" fill={ink} />
      <g data-layer="hat" fill={paper}>
        <g className="tex-brim">
          <path d="M13 99C2 68 18 39 48 32Q64 29 83 31L125 27Q148 9 165 17C187 24 192 55 181 87Q168 122 140 135L66 138Q30 129 13 99Z"/>
          <path d="M63 28Q74 12 86 5C93 1 102 12 111 6Q117 1 121 8L128 24L113 30Q91 25 63 28Z"/>
          <path fill={ink} d="M30 66Q51 42 93 39Q131 37 153 34L164 34Q136 31 107 36Q57 35 30 66Z"/>
          {detailed && <path fill={ink} d="M67 25Q79 13 87 8Q85 20 67 25ZM109 10Q115 6 119 12Z"/>}
        </g>
      </g>
      <g data-layer="head-hair" fill={ink}>
        <path d="M47 65Q62 65 71 56Q59 61 54 57Q75 56 88 48C117 35 141 51 143 75L141 99Q150 88 153 99Q154 117 140 132L135 150L118 161L67 148L66 137Q46 125 47 105Q44 96 51 93Q48 82 58 68Q51 71 47 65Z"/>
        <path fill={paper} d="M63 100Q52 89 49 101Q48 112 62 122L68 120ZM143 98Q155 87 148 109L142 119Z"/>
        {detailed && <path d="M53 103Q55 97 61 105Q55 102 59 112Q53 110 53 103ZM145 100Q150 95 148 103L144 109Z"/>}
      </g>
      <g data-layer="mask">
        <path fill={shadow} d="M68 78Q72 59 94 58Q108 51 125 57Q137 63 139 81L142 101Q143 121 128 139Q119 151 106 144C82 137 64 124 66 104Z"/>
        <path fill={paper} d="M110 65Q124 55 132 64Q140 74 138 89L141 101Q143 119 129 136L118 144Q128 124 128 116Q118 123 109 120L102 115Q117 113 122 108L117 101L109 102Q116 94 113 85Z"/>
        <path fill={ink} d="M76 102Q87 111 99 103Q104 99 108 104Q114 99 120 102Q129 107 138 98Q136 109 124 114Q115 117 108 111Q99 122 89 117Q80 113 76 102Z"/>
        <path fill={paper} d="M85 117Q110 128 133 109Q123 122 108 124Q94 126 85 117Z"/>
        <path fill={ink} d="M111 126Q119 122 125 124Q124 136 118 143Q119 135 111 126Z"/>
        {detailed && <>
          <path fill={ink} d="M69 86Q71 69 87 65Q76 76 74 89ZM71 105Q75 122 91 133L103 141Q79 135 70 119Z"/>
          <path fill={paper} d="M75 95Q84 89 94 93Q90 99 78 100ZM116 91Q128 85 135 92Q126 96 118 94Z"/>
          <path fill={ink} d="M108 79Q109 97 112 101Q109 105 101 101L105 98Z"/>
        </>}
      </g>
      <g data-layer="eyes-brows" fill={ink}>
        <path d="M72 81Q76 65 90 70Q101 72 104 83Q91 74 81 78ZM114 76Q120 59 131 66Q134 68 136 74Q125 66 114 76Z"/>
        <path d="M75 91Q84 78 96 83L103 88Q90 87 75 93ZM116 85Q123 74 132 78L137 84Q126 81 116 87Z"/>
        <path fill={paper} d="M81 89L86 85L86 89ZM123 83L126 79L127 83Z"/>
      </g>
      <g data-layer="collar" fill={paper}>
        <path d="M6 176Q31 159 65 161L91 179L68 197Q46 177 6 176ZM126 156Q166 158 195 180Q165 174 150 191Z"/>
        {detailed && <path fill={ink} d="M24 171Q48 165 67 178L74 187Q50 174 24 171ZM141 164L171 171L150 172Z"/>}
      </g>
      <g data-layer="neckerchief" fill={scarf}>
        <path d="M65 141Q81 150 108 152L117 159Q107 170 90 163L61 153Q57 147 65 141ZM122 153L143 143Q151 145 145 156L123 166Z"/>
        <g className="tex-tails">
          <path d="M106 163Q94 170 88 184Q79 193 62 193Q72 184 74 173Q79 160 96 158ZM120 162Q140 159 148 170Q153 180 156 197Q131 190 125 177Z"/>
          {detailed && <path fill={ink} d="M73 183Q80 169 96 165Q81 176 73 183ZM128 168Q142 173 147 187Q137 177 128 168Z"/>}
        </g>
        <ellipse className="tex-accent" cx="114" cy="161" rx="17" ry="14" fill={scarf} opacity="0"/>
        <path stroke={ink} strokeWidth="3" d="M103 154Q112 147 123 153L126 161L118 174L107 172Q100 167 103 154Z"/>
      </g>
      {variant === "hero" && <PaperGrain />}
    </svg>
  );
}

function PaperGrain() {
  const grain = useId();
  return (
    <>
      <defs>
        <filter id={grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 .039  0 0 0 0 .086  0 0 0 0 .055  .6 .3 .1 0 -.25" />
        </filter>
      </defs>
      <rect width="200" height="200" rx="24" filter={`url(#${grain})`} opacity=".18" pointerEvents="none" />
    </>
  );
}
