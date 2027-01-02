export const INK = "#241726";
export const SKIN = "#ffe2c2";
const WHITE = "#ffffff";
const MOUTH = "#5a1e28";
const TONGUE = "#e86e78";
const SH_SKIN = [
    0.96,
    0.86,
    0.84
];
const SH_CLOTH = [
    0.64,
    0.66,
    0.74
];
const SH_FELT = [
    0.62,
    0.62,
    0.7
];
const rad = (d)=>d * Math.PI / 180;
const clamp = (x, a, b)=>Math.max(a, Math.min(b, x));
export const mul = (c, m)=>{
    const n = parseInt(c.slice(1), 16);
    const ch = (v, k)=>Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
    return `#${ch(n >> 16 & 255, m[0])}${ch(n >> 8 & 255, m[1])}${ch(n & 255, m[2])}`;
};
export const shade = (c, k)=>mul(c, [
        k,
        k,
        k
    ]);
export const mix = (a, b, t)=>{
    const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
    const ch = (s)=>Math.round((A >> s & 255) * (1 - t) + (B >> s & 255) * t).toString(16).padStart(2, "0");
    return `#${ch(16)}${ch(8)}${ch(0)}`;
};
const rnd = (seed, k)=>{
    const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453;
    return x - Math.floor(x);
};
const rotPts = (pts, a, cx, cy)=>pts.map(([x, y])=>[
            cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a),
            cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)
        ]);
const rotAbout = (q, a, c)=>rotPts([
        q
    ], a, c[0], c[1])[0];
const lerp2 = (a, b, t)=>[
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t
    ];
const curve = (a, k, b, n = 10)=>{
    const c = [
        2 * k[0] - (a[0] + b[0]) / 2,
        2 * k[1] - (a[1] + b[1]) / 2
    ], out = [];
    for(let i = 0; i <= n; i++){
        const t = i / n, s = 1 - t;
        out.push([
            s * s * a[0] + 2 * s * t * c[0] + t * t * b[0],
            s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]
        ]);
    }
    return out;
};
export const RIFLEMAN = {
    jacket: "#357650",
    pants: "#3d4440",
    boots: INK,
    hat: "shako",
    belt: "#f1efe6",
    buttons: "#d9dde0",
    rifle: true
};
export const OFFICER = {
    ...RIFLEMAN,
    hat: "shako_tall",
    buttons: "#e8c45a",
    sash: "#c0353a",
    sword: true,
    moustache: "#4a3020",
    rifle: false,
    belt: null,
    build: "stout"
};
export const KID = {
    jacket: "#f08a2c",
    pants: "#3b5b9a",
    boots: "#f4f1ea",
    hat: "cap",
    cap: "#e2453c",
    build: "kid"
};
export const PARENT = {
    jacket: "#7b5ac9",
    pants: "#3b3f52",
    boots: "#5a3b2a",
    hat: "hair",
    hair: "#5a3b2a"
};
export const SKINS = [
    SKIN,
    "#f5c9a0",
    "#ecd0b6",
    "#c99067"
];
export const soldier = (v = 0, extra = {})=>{
    const o = {
        ...RIFLEMAN,
        skin: SKINS[v % 4]
    };
    if (v % 4 === 1) o.moustache = "#4a3426";
    if (v % 4 === 3) o.moustache = "#2a201a";
    return {
        ...o,
        ...extra
    };
};
export const townsfolk = (v = 0)=>{
    const coats = [
        "#3f6fb5",
        "#8c3b4a",
        "#5d7a3a",
        "#b5653f",
        "#2f5f6a",
        "#7b5ac9"
    ];
    const o = {
        jacket: coats[v % 6],
        pants: "#3b3f52",
        boots: "#4a3426",
        skin: SKINS[v % 4]
    };
    return v % 2 ? {
        ...o,
        hat: "bonnet",
        dress: [
            "#d9a441",
            "#c25a7a",
            "#5a8fc2"
        ][v % 3]
    } : {
        ...o,
        hat: "tophat"
    };
};
export class Pen {
    g;
    ol = 12;
    rot = null;
    constructor(g){
        this.g = g;
    }
    P(x, y) {
        if (!this.rot) return [
            x,
            y
        ];
        const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
        return [
            cx + (x - cx) * c - (y - cy) * s + dx,
            cy + (x - cx) * s + (y - cy) * c + dy
        ];
    }
    path(pts, close) {
        const g = this.g;
        g.beginPath();
        pts.forEach((p, i)=>{
            const [x, y] = this.P(p[0], p[1]);
            if (i) g.lineTo(x, y);
            else g.moveTo(x, y);
        });
        if (close) g.closePath();
    }
    poly(pts, fill, ol) {
        const g = this.g, w = ol ?? this.ol;
        this.path(pts, true);
        if (fill) {
            g.fillStyle = fill;
            g.fill();
        }
        if (w) {
            g.lineWidth = w;
            g.strokeStyle = INK;
            g.lineJoin = "round";
            g.stroke();
        }
    }
    ell(cx, cy, rx, ry, fill, ol, a0 = 0, a1 = 360, rot = 0) {
        this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
    }
    line(pts, fill, w, ink = true) {
        const g = this.g;
        g.lineCap = "round";
        g.lineJoin = "round";
        if (ink) {
            this.path(pts, false);
            g.strokeStyle = INK;
            g.lineWidth = w + 2 * this.ol * 0.9;
            g.stroke();
        }
        this.path(pts, false);
        g.strokeStyle = fill;
        g.lineWidth = w;
        g.stroke();
    }
    stroke(pts, w, fill = INK) {
        const g = this.g;
        g.lineCap = "round";
        g.lineJoin = "round";
        this.path(pts, false);
        g.strokeStyle = fill;
        g.lineWidth = w;
        g.stroke();
    }
    arc(cx, cy, rx, ry, a0, a1, w, fill = INK) {
        const pts = [];
        for(let i = 0; i <= 24; i++)pts.push([
            cx + rx * Math.cos(rad(a0 + (a1 - a0) * i / 24)),
            cy + ry * Math.sin(rad(a0 + (a1 - a0) * i / 24))
        ]);
        this.stroke(pts, w, fill);
    }
    dot(cx, cy, r, fill = INK) {
        const [x, y] = this.P(cx, cy);
        this.g.beginPath();
        this.g.arc(x, y, r, 0, Math.PI * 2);
        this.g.fillStyle = fill;
        this.g.fill();
    }
    clip(pts, fn) {
        const g = this.g;
        g.save();
        this.path(pts, true);
        g.clip();
        fn();
        g.restore();
    }
    shadedFill(pts, base, shadow, light, R, shift = 0.45, r0 = 1.05, r1 = 1.25) {
        const g = this.g, n = pts.length;
        let cx = 0, cy = 0;
        for (const [x, y] of pts){
            cx += x / n;
            cy += y / n;
        }
        const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
        const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
        gr.addColorStop(0, base);
        gr.addColorStop(r0 / r1, base);
        gr.addColorStop(1, shadow);
        this.path(pts, true);
        g.fillStyle = gr;
        g.fill();
    }
    gradFill(pts, base, shadow, light, flat = 0.22) {
        const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
        let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
        for (const [x, y] of pts){
            cx += x / n;
            cy += y / n;
            const d = x * dx + y * dy;
            lo = Math.min(lo, d);
            hi = Math.max(hi, d);
        }
        const dc = cx * dx + cy * dy;
        const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
        const gr = g.createLinearGradient(ax, ay, bx, by);
        gr.addColorStop(0, base);
        gr.addColorStop(flat, base);
        gr.addColorStop(1, shadow);
        this.path(pts, true);
        g.fillStyle = gr;
        g.fill();
    }
    inkRing(pts, w0, thick, k = 0.45, col = INK) {
        const n = pts.length;
        let cx = 0, cy = 0;
        for (const [x, y] of pts){
            cx += x / n;
            cy += y / n;
        }
        const out = [], inn = [];
        pts.forEach((q, i)=>{
            const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
            let nx = b[1] - a[1], ny = a[0] - b[0];
            const l = Math.hypot(nx, ny) || 1;
            nx /= l;
            ny /= l;
            const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
            out.push([
                q[0] + nx * h,
                q[1] + ny * h
            ]);
            inn.push([
                q[0] - nx * h,
                q[1] - ny * h
            ]);
        });
        const g = this.g;
        const trace = (r)=>{
            r.forEach(([x0, y0], i)=>{
                const [x, y] = this.P(x0, y0);
                if (i) g.lineTo(x, y);
                else g.moveTo(x, y);
            });
            g.closePath();
        };
        g.beginPath();
        trace(out);
        trace(inn.reverse());
        g.fillStyle = col;
        g.fill("evenodd");
    }
    band(pts, fill, w, rim, cap = "butt") {
        const g = this.g;
        g.lineCap = cap;
        g.lineJoin = "round";
        this.path(pts, false);
        g.strokeStyle = INK;
        g.lineWidth = w + 2 * rim;
        g.stroke();
        this.path(pts, false);
        g.strokeStyle = fill;
        g.lineWidth = w;
        g.stroke();
        g.lineCap = "round";
    }
}
const ellPts = (cx, cy, rx, ry, a0 = 0, a1 = 360, rot = 0, n = 48)=>{
    const r = rad(rot), pts = [];
    for(let i = 0; i <= n; i++){
        const a = rad(a0 + (a1 - a0) * i / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
        pts.push([
            cx + x * Math.cos(r) - y * Math.sin(r),
            cy + x * Math.sin(r) + y * Math.cos(r)
        ]);
    }
    return pts;
};
const rrect = (x0, y0, x1, y1, r, n = 8)=>{
    const pts = [];
    for (const [cx, cy, a] of [
        [
            x1 - r,
            y0 + r,
            -90
        ],
        [
            x1 - r,
            y1 - r,
            0
        ],
        [
            x0 + r,
            y1 - r,
            90
        ],
        [
            x0 + r,
            y0 + r,
            180
        ]
    ])for(let i = 0; i <= n; i++)pts.push([
        cx + r * Math.cos(rad(a + 90 * i / n)),
        cy + r * Math.sin(rad(a + 90 * i / n))
    ]);
    return pts;
};
const taper = (p, a, b, wa, wb, col = INK)=>{
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    p.poly([
        [
            a[0] + nx * wa / 2,
            a[1] + ny * wa / 2
        ],
        [
            b[0] + nx * wb / 2,
            b[1] + ny * wb / 2
        ],
        [
            b[0] - nx * wb / 2,
            b[1] - ny * wb / 2
        ],
        [
            a[0] - nx * wa / 2,
            a[1] - ny * wa / 2
        ]
    ], col, 0);
    p.dot(a[0], a[1], wa / 2, col);
    p.dot(b[0], b[1], wb / 2, col);
};
export const blobPts = (cx, cy, B, n = 72)=>{
    const ph = [
        rnd(B.seed, 11),
        rnd(B.seed, 12),
        rnd(B.seed, 13)
    ].map((v)=>v * Math.PI * 2);
    const pts = [];
    for(let i = 0; i < n; i++){
        const t = i / n * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
        let X = Math.sign(c) * Math.abs(c) ** e;
        const Y = Math.sign(s) * Math.abs(s) ** e;
        X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
        const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
        const x = B.a * X * r, y = B.b * Y * r;
        pts.push([
            cx + x * Math.cos(B.rot) - y * Math.sin(B.rot),
            cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)
        ]);
    }
    return pts;
};
export const headBlob = (seed, a = 118, facing = 0)=>({
        a,
        b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
        nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5),
        nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
        egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
        asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
        rot: rad(8 * (rnd(seed, 7) - 0.5)),
        noise: 0.008,
        seed
    });
export const thickAngle = (light)=>Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
const DEF_LIGHT = rad(-120);
const FACE = {
    neutral: {
        eye: [
            "lid",
            "lid"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "dash"
    },
    onebrow: {
        eye: [
            "lid",
            "dot"
        ],
        brow: [
            4,
            -1
        ],
        brow2: [
            -9,
            -13
        ],
        mouth: "dash"
    },
    stern: {
        eye: [
            "lid",
            "lid"
        ],
        brow: [
            3,
            -2
        ],
        mouth: "frown"
    },
    grin: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            -3,
            -3
        ],
        mouth: "grin"
    },
    laugh: {
        eye: [
            "squeeze",
            "squeeze"
        ],
        brow: [
            -4,
            -4
        ],
        mouth: "laugh"
    },
    whistle: {
        eye: [
            "dash",
            "dash"
        ],
        brow: [
            -2,
            -4
        ],
        mouth: "o"
    },
    nervous: {
        eye: [
            "small",
            "small"
        ],
        brow: [
            -3,
            2
        ],
        mouth: "wave"
    },
    shock: {
        eye: [
            "shock",
            "shock"
        ],
        brow: [
            -7,
            -6
        ],
        mouth: "O"
    },
    relief: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            -2,
            1
        ],
        mouth: "smileWide"
    },
    relief_open: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            -2,
            1
        ],
        mouth: "grin"
    },
    dazed: {
        eye: [
            "spiral",
            "spiral"
        ],
        brow: [
            -3,
            2
        ],
        mouth: "wave"
    },
    pained: {
        eye: [
            "squeeze",
            "lid"
        ],
        brow: [
            -3,
            2
        ],
        mouth: "teeth"
    },
    smile: {
        eye: [
            "dot",
            "dot"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "smirk"
    },
    smile_closed: {
        eye: [
            "happy",
            "happy"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "smile"
    },
    lick: {
        eye: [
            "dot",
            "dot"
        ],
        brow: [
            0,
            -1
        ],
        mouth: "lick"
    }
};
const halfLid = (k)=>k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k;
const eyeKind = (k, lid)=>lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
const lidOf = (b)=>b === true ? 1 : Number(b) || 0;
const eye = (p, kind, x, ey, u, side, look, skin)=>{
    const lx = x + look * 3 * u, lw = 3.8 * u;
    switch(kind){
        case "dot":
            p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0);
            break;
        case "small":
            p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0);
            break;
        case "lid":
            p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180);
            p.stroke([
                [
                    x - 9 * u,
                    ey - u
                ],
                [
                    x + 9 * u,
                    ey - u
                ]
            ], lw);
            break;
        case "slit":
            p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180);
            p.stroke([
                [
                    x - 9 * u,
                    ey
                ],
                [
                    x + 9 * u,
                    ey
                ]
            ], lw);
            break;
        case "happy":
            p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw);
            break;
        case "dash":
            p.stroke([
                [
                    x - 8.5 * u,
                    ey
                ],
                [
                    x + 8.5 * u,
                    ey
                ]
            ], lw);
            break;
        case "squeeze":
            p.stroke([
                [
                    x + 6 * u * side,
                    ey - 5 * u
                ],
                [
                    x - 6 * u * side,
                    ey
                ],
                [
                    x + 6 * u * side,
                    ey + 5 * u
                ]
            ], lw);
            break;
        case "shock":
        case "shockHalf":
            p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u);
            p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
            if (kind === "shockHalf") {
                p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360);
                p.stroke([
                    [
                        x - 11 * u,
                        ey
                    ],
                    [
                        x + 11 * u,
                        ey
                    ]
                ], 2.6 * u);
            }
            break;
        default:
            {
                const s = [];
                for(let t = 1; t < 15; t++)s.push([
                    x + Math.cos(t * 0.9) * t * 0.55 * u,
                    ey + Math.sin(t * 0.9) * t * 0.55 * u
                ]);
                p.stroke(s, 2.4 * u);
            }
    }
};
const dmouth = (p, mx, y, rx, ry, u, tongue = false)=>{
    p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
    p.clip([
        [
            mx - rx,
            y
        ],
        [
            mx + rx,
            y
        ],
        [
            mx + rx,
            y + 3 * u
        ],
        [
            mx - rx,
            y + 3 * u
        ]
    ], ()=>p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
    if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
    p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
};
const mouth = (p, kind, mx, my, u, k = 1)=>{
    const mw = 4 * u;
    switch(kind){
        case "dash":
            p.stroke([
                [
                    mx - 5.5 * u * k,
                    my
                ],
                [
                    mx + 5.5 * u * k,
                    my - 0.8 * u
                ]
            ], mw);
            break;
        case "frown":
            p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw);
            break;
        case "smirk":
            p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw);
            break;
        case "smile":
            p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
            break;
        case "smileWide":
            p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw);
            break;
        case "grin":
            dmouth(p, mx, my - u, 12 * u * k, 8 * u, u);
            break;
        case "laugh":
            dmouth(p, mx, my, 16 * u * k, 11 * u, u, true);
            break;
        case "o":
            p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u);
            break;
        case "O":
            p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u);
            break;
        case "wave":
            {
                const s = [];
                for(let i = 0; i <= 12; i++)s.push([
                    mx - 9 * u * k + i * 1.5 * u * k,
                    my + 1.5 * u * Math.sin(i * 1.3)
                ]);
                p.stroke(s, 3 * u);
                break;
            }
        case "teeth":
            p.poly([
                [
                    mx - 12 * u * k,
                    my - 4 * u
                ],
                [
                    mx + 12 * u * k,
                    my - 4 * u
                ],
                [
                    mx + 11 * u * k,
                    my + 4 * u
                ],
                [
                    mx - 11 * u * k,
                    my + 4 * u
                ]
            ], WHITE, 3 * u);
            for (const j of [
                -1,
                0,
                1
            ])p.stroke([
                [
                    mx + j * 6 * u * k,
                    my - 4 * u
                ],
                [
                    mx + j * 6 * u * k,
                    my + 4 * u
                ]
            ], 1.5 * u);
            break;
        case "lick":
            p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw);
            p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u);
            break;
    }
};
const faceFront = (p, cx, cy, W, expr, facing, look, lid, brim, skin, moustache, stout = false)=>{
    const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
    const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
    for (const side of [
        -1,
        1
    ]){
        const x = fx + side * ex;
        const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
        eye(p, kind, x, ey, u, side, look, skin);
        const [dI, dO] = (side > 0 && F.brow2) ? F.brow2 : F.brow, by = ey - (brim ? 17 : 20) * u;
        if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
        else taper(p, [
            x - side * 8.5 * u,
            by + dI * u
        ], [
            x + side * 8.5 * u,
            by + dO * u
        ], 5 * u, 2.5 * u);
    }
    const mx = cx + 8 * u * facing, my = cy + 20 * u;
    mouth(p, F.mouth, mx, my, u);
    if (moustache) for (const s of [
        -1,
        1
    ])taper(p, [
        mx + s * 1.5 * u,
        cy + 12.5 * u
    ], [
        mx + s * (stout ? 19 : 15) * u,
        cy + (stout ? 10.5 : 15) * u
    ], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
    if (expr === "nervous") p.ell(cx + 43 * u * (Math.sign(facing) || 1), cy + 8 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u); // sweat drop on the temple, under a hat brim (palmini)
};
const faceSide = (p, hx, hy, W, expr, lid, brim, skin, moustache, stout = false)=>{
    const u = W / 100, F = FACE[expr], ex = hx + 27 * u, ey = hy;
    const kind = eyeKind(F.eye[1], lid);
    eye(p, kind, ex, ey, u, 1, 0.6, skin);
    const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
    if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else taper(p, [
        ex + 8 * u,
        by + dI * u
    ], [
        ex - 7 * u,
        by - u + dO * u
    ], 5 * u, 2.5 * u);
    p.stroke([
        [
            hx + 44 * u,
            hy + 4 * u
        ],
        [
            hx + 47.5 * u,
            hy + 9 * u
        ],
        [
            hx + 43 * u,
            hy + 10 * u
        ]
    ], 3 * u);
    mouth(p, F.mouth, hx + 33 * u, hy + 21 * u, u, 0.62);
    if (moustache) taper(p, [
        hx + 41 * u,
        hy + 13.5 * u
    ], [
        hx + 25 * u,
        hy + (stout ? 11.5 : 16) * u
    ], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
    if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

// ---- hairstyles (Dec 27, Nabil: "more hairstyles to switch between") -------------------------------------------------
// o.style = 'afro' | 'curly' | 'bob' | 'bangs' | 'wavy' | 'pigtails' | 'braids' | 'topknot' | 'spacebuns' | 'spiky' | 'mohawk' | 'swoop'
// Works with o.hat 'hair' (or 'pony' for pony + bangs/swoop); colour = o.hair, ties = o.tie2 (default #e8483f).
const HAIR_STYLES = ['afro', 'curly', 'bob', 'bangs', 'wavy', 'pigtails', 'braids', 'topknot', 'spacebuns', 'spiky', 'mohawk', 'swoop'];
const hairEll = (cx, cy, rx, ry, n = 48, bumps = 0, amp = 0, a0 = 0, a1 = Math.PI * 2) => { const pts = [];
    for (let i = 0; i <= n; i++) { const t = a0 + (a1 - a0) * i / n, r = 1 + amp * Math.abs(Math.sin(bumps * t)); pts.push([cx + Math.cos(t) * rx * r, cy + Math.sin(t) * ry * r]); } return pts; };
const hairFill = (p, pts, col, light, R, ow, thick) => { p.shadedFill(pts, col, mul(col, SH_FELT), light, R, 0.35); p.inkRing(pts, ow * 0.85, thick); };
const hairBack = (p, o, H, cx, hc, light, thick, ow, side) => {
    const st = o.style; if (!st || (o.hat && o.hat !== 'hair' && o.hat !== 'pony')) return;
    const u = H.a / 50, col = o.hair || '#3a2216', top = hc - H.b, tie = o.tie2 || '#e8483f', R = H.a;
    if (st === 'afro') hairFill(p, hairEll(cx - (side ? 22 * u : 0), hc - 0.2 * H.b, (side ? 1.25 : 1.4) * H.a, 1.22 * H.b, 72, 11, 0.045), col, light, R * 1.4, ow, thick);
    else if (st === 'curly') hairFill(p, hairEll(cx - (side ? 6 * u : 0), hc - 0.12 * H.b, 1.2 * H.a, 1.08 * H.b, 64, 9, 0.06), col, light, R * 1.2, ow, thick);
    else if (st === 'bob') { const pts = hairEll(cx - (side ? 6 * u : 0), hc - 0.12 * H.b, 1.16 * H.a, 1.08 * H.b, 56).map(([x, y]) => [x, Math.min(y, hc + 0.6 * H.b)]); hairFill(p, pts, col, light, R * 1.15, ow, thick); }
    else if (st === 'wavy') { const x0 = cx - 1.12 * H.a - (side ? 14 * u : 0), x1 = cx + (side ? 0.2 : 1.12) * H.a, yt = hc - 0.55 * H.b, yb = hc + 1.55 * H.b, L = [], Rr = [];
        for (let i = 0; i <= 10; i++) { const y = yt + (yb - yt) * i / 10, w = Math.sin(i * 1.6) * 3 * u + (i > 2 ? 4 * u : 0); L.push([x0 - 2 * u + w, y]); Rr.push([x1 + 2 * u - w, y]); }
        const SL = []; for (let i = 0; i <= 14; i++) { const y = hc - 1.02 * H.b + (yb - 10 * u - hc + 1.02 * H.b) * i / 14, k = (y - hc) / (1.06 * H.b);
            SL.push([cx - 8 * u - (Math.abs(k) < 1 ? Math.sqrt(1 - k * k) * 1.1 * H.a : 0) * (y < hc ? 1 : 0) - (y >= hc ? 1.08 * H.a - Math.min(1, (y - hc) / H.b) * 0.2 * H.a + Math.sin(i * 1.7) * 3 * u : 0), y]); }
        const pts = side ? [[cx, hc - 1.02 * H.b], ...SL, [cx - 0.3 * H.a, yb - 14 * u], [cx, hc]] : [...hairEll(cx, hc - 0.1 * H.b, 1.1 * H.a, 1.08 * H.b, 24, 0, 0, Math.PI, 2 * Math.PI), ...Rr.filter(([, y]) => y > hc - 0.1 * H.b), [cx + 0.35 * H.a, yb - 14 * u], [cx - 0.35 * H.a, yb - 14 * u], ...L.filter(([, y]) => y > hc - 0.1 * H.b).reverse()]; hairFill(p, pts, col, light, R * 1.2, ow, thick); }
    else if (st === 'pigtails' || st === 'braids') {
        for (const sd of side ? [-1] : [-1, 1]) { const bx = cx + sd * (side ? 0.8 : 1.02) * H.a, by = hc + 0.05 * H.b;
            if (st === 'pigtails') { const tail = [[bx - 8 * u, by - 10 * u], [bx + sd * 22 * u, by + 12 * u], [bx + sd * 26 * u, by + 58 * u], [bx + sd * 12 * u, by + 86 * u], [bx + sd * 2 * u, by + 52 * u], [bx - sd * 6 * u, by + 10 * u]];
                hairFill(p, tail, col, light, R * 0.5, ow, thick); p.ell(bx + sd * 2 * u, by - 2 * u, 7 * u, 6 * u, tie, ow * 0.6); }
            else { for (let k = 0; k < 7; k++) p.ell(bx + sd * 4 * u, by + 6 * u + k * 15 * u, 10 * u, 10 * u, k % 2 ? mul(col, SH_FELT) : col, ow * 0.7);
                p.ell(bx + sd * 4 * u, by + 112 * u, 7 * u, 5 * u, tie, ow * 0.6); p.poly([[bx + sd * 4 * u - 6 * u, by + 116 * u], [bx + sd * 4 * u + 6 * u, by + 116 * u], [bx + sd * 4 * u, by + 132 * u]], col, ow * 0.6); } } }
    else if (st === 'topknot') { p.ell(cx - (side ? 10 * u : 0), top - 0.08 * H.b, 0.36 * H.a, 0.28 * H.b, col, ow * 0.85); p.ell(cx - (side ? 10 * u : 0), top + 0.14 * H.b, 0.2 * H.a, 0.06 * H.b, tie, ow * 0.6); }
    else if (st === 'spacebuns') { for (const sd of side ? [-1] : [-1, 1]) p.ell(cx + sd * 0.66 * H.a, top + 0.16 * H.b, 0.32 * H.a, 0.3 * H.b, col, ow * 0.85); }
};
const hairFront = (p, o, hp, H, cx, hc, light, thick, ow, facing, side) => {
    const st = o.style; if (!st || (o.hat && o.hat !== 'hair' && o.hat !== 'pony')) return;
    const u = H.a / 50, col = o.hair || '#3a2216', s = side ? 1 : (facing || 1) >= 0 ? 1 : -1;
    const fringe = (cutY, jag) => { const n = hp.length, keep = ([, y]) => y < cutY; let start = hp.findIndex((q, i) => keep(q) && !keep(hp[(i + n - 1) % n])); if (start < 0) start = 0;
        const arc = [...hp.slice(start), ...hp.slice(0, start)].filter(keep).map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]); if (arc.length < 3) return;
        const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0]; for (let i = 1; i < 9; i++) arc.push([x0 + (x1 - x0) * i / 9, y0 + (y1 - y0) * i / 9 + (i % 2 ? jag * u : 0)]);
        p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35); p.poly(arc, null, ow); };
    if (st === 'bangs' || st === 'bob') fringe(hc - (side ? 0.42 : 0.34) * H.b, side ? 3 : 5); // front fringe stops above the eyes (Dec 31: at 0.02 it hid them)
    else if (st === 'curly' || st === 'afro') { for (let i = 0; i <= 8; i++) { const t = side ? Math.PI * (0.75 + 0.75 * i / 8) : Math.PI * (1.08 + 0.84 * i / 8); p.ell(cx + Math.cos(t) * 0.86 * H.a, hc - 0.1 * H.b + Math.sin(t) * 0.78 * H.b, 9 * u, 8 * u, col, ow * 0.6); } }
    else if (st === 'spiky' || st === 'mohawk') { const a0 = st === 'mohawk' ? 1.38 : 1.1, a1 = st === 'mohawk' ? 1.62 : 1.9, nS = st === 'mohawk' ? 4 : 7, L = st === 'mohawk' ? 1.42 : 1.22;
        for (let i = 0; i < nS; i++) { const t = Math.PI * (a0 + (a1 - a0) * (i + 0.5) / nS), dt = Math.PI * (a1 - a0) / nS * 0.6, cy = hc - 0.08 * H.b;
            const tri = [[cx + Math.cos(t - dt) * 0.92 * H.a, cy + Math.sin(t - dt) * 0.92 * H.b], [cx + Math.cos(t) * L * H.a, cy + Math.sin(t) * L * H.b], [cx + Math.cos(t + dt) * 0.92 * H.a, cy + Math.sin(t + dt) * 0.92 * H.b]];
            p.shadedFill(tri, col, mul(col, SH_FELT), light, H.a * 0.5, 0.3); p.inkRing(tri, ow * 0.7, thick); } }
    else if (st === 'swoop') { const pts = []; for (let i = 0; i <= 16; i++) { const k = i / 16; pts.push([cx + s * (-0.95 + 1.75 * k) * H.a, hc - H.b * (0.3 + 0.62 * Math.sin(Math.PI * k) ) - 4 * u]); }
        for (let i = 16; i >= 0; i--) { const k = i / 16; pts.push([cx + s * (-0.95 + 1.75 * k) * H.a, hc - H.b * (0.12 + 0.5 * Math.sin(Math.PI * k * 0.9)) + (k > 0.8 ? 14 * u * (k - 0.8) * 5 : 0)]); }
        p.shadedFill(pts, col, mul(col, SH_FELT), light, H.a, 0.35); p.inkRing(pts, ow * 0.8, thick); }
};
const BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a";
const hatBehind = (p, o, H, cx, hc, light, thick, ow, side)=>{
    if (o.longHair) {   // long hair falling from under the hat to the shoulders (drawn behind the head)
        const u = H.a / 50, col = o.hair, x0 = side ? cx - 1.0 * H.a : cx - 1.1 * H.a, x1 = side ? cx + 0.5 * H.a : cx + 1.1 * H.a, yt = hc - 0.55 * H.b, yb = hc + 1.45 * H.b;
        p.poly([[x0 + 8 * u, yt], [x1 - 8 * u, yt], [x1 + 4 * u, hc + 0.3 * H.b], [x1 + 2 * u, yb - 10 * u], [x1 - 14 * u, yb], [cx + 0.4 * H.a, yb - 18 * u], [cx - 0.4 * H.a, yb - 18 * u], [x0 + 14 * u, yb], [x0 - 2 * u, yb - 10 * u], [x0 - 4 * u, hc + 0.3 * H.b]], col, ow);
        for (const sd of [-1, 1]) p.stroke([[cx + sd * 0.8 * H.a, hc + 0.5 * H.b], [cx + sd * 0.85 * H.a, yb - 16 * u]], 1.6 * u, "rgba(0,0,0,0.25)");
    }
    if (o.hat === "pony") {
        const u = H.a / 50, col = o.hair;
        const bx = cx + (side ? -0.95 * H.a : 0.62 * H.a), by = hc - 0.1 * H.b;
        const tail = side ? [
            [
                bx + 10 * u,
                by - 18 * u
            ],
            [
                bx - 30 * u,
                by + 10 * u
            ],
            [
                bx - 34 * u,
                by + 70 * u
            ],
            [
                bx - 14 * u,
                by + 96 * u
            ],
            [
                bx - 4 * u,
                by + 60 * u
            ],
            [
                bx + 8 * u,
                by + 14 * u
            ]
        ] : [
            [
                bx - 6 * u,
                by - 22 * u
            ],
            [
                bx + 18 * u,
                by + 2 * u
            ],
            [
                bx + 20 * u,
                by + 56 * u
            ],
            [
                bx + 10 * u,
                by + 84 * u
            ],
            [
                bx + 2 * u,
                by + 52 * u
            ],
            [
                bx - 8 * u,
                by + 10 * u
            ]
        ];
        p.shadedFill(tail, col, mul(col, SH_FELT), light, H.a * 0.5, 0.3);
        p.inkRing(tail, ow * 0.85, thick);
        return;
    }
    if (o.hat !== "bonnet") return;
    const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, {
        ...H,
        a: H.a * 1.17,
        b: H.b * 1.13,
        asym: 0,
        egg: 0.04,
        seed: H.seed + 3
    });
    p.shadedFill(bb, o.hatCol || BONNET, mul(o.hatCol || BONNET, SH_CLOTH), light, H.a * 1.17);
    p.inkRing(bb, ow * 0.85, thick);
};
const hatOn = (p, o, hp, H, cx, hc, light, seed, facing, side)=>{
    const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
    const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5));
    const R = (pts)=>rotPts(pts, a, cx, hc);
    const sag = (yb, wb)=>{
        const base = [];
        for(let i = 0; i <= 12; i++){
            const t = i / 12;
            base.push([
                cx + wb * (2 * t - 1),
                yb + 3 * u * (1 - (2 * t - 1) ** 2)
            ]);
        }
        return base;
    };
    if (o.hat === "shako" || o.hat === "shako_tall") {
        const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
        const body = R([
            ...sag(yb, wb).reverse(),
            [
                cx - wt,
                yb - ht
            ],
            [
                cx + wt,
                yb - ht
            ]
        ]);
        p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
        if (tall) p.clip(body, ()=>p.band(R([
                [
                    cx - wt - 5 * u,
                    yb - ht + 0.07 * HH
                ],
                [
                    cx + wt + 5 * u,
                    yb - ht + 0.07 * HH
                ]
            ]), "#e8c45a", 0.06 * HH, 1.5 * u));
        p.poly(body, null, ow);
        const deg = a * 180 / Math.PI;
        if (side) {
            p.poly(R([
                [
                    cx + 36 * u,
                    yb - 1 * u
                ],
                [
                    cx + 60 * u,
                    yb + 8 * u
                ],
                [
                    cx + 34 * u,
                    yb + 6 * u
                ]
            ]), "#16171b", 2.5 * u);
            const [tx, ty] = R([
                [
                    cx + 24 * u,
                    yb - ht - 6 * u
                ]
            ])[0];
            p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
        } else {
            const [px, py] = R([
                [
                    cx + 3 * u * facing,
                    yb + 3 * u
                ]
            ])[0];
            p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg);
            const [bx, by] = R([
                [
                    cx,
                    yb - 0.45 * ht
                ]
            ])[0];
            p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg);
            p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
            const [tx, ty] = R([
                [
                    cx,
                    yb - ht - 6 * u
                ]
            ])[0];
            p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
        }
    } else if (o.hat === "peaked") { // parking-enforcement peaked cap (Dec 26) over short hair; low bun peeks out at the nape
        { const cut = crown + 0.42 * HH, keep = (x, y)=>y < cut, n = hp.length;
          const startIdx = Math.max(0, hp.findIndex(([x, y], i)=>keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
          const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y])=>keep(x, y)).map(([x, y])=>[cx + (x - cx) * 1.03, hc + (y - hc) * 1.03]);
          if (arc.length >= 3) { p.shadedFill(arc, o.hair || "#3a2216", mul(o.hair || "#3a2216", SH_FELT), light, H.a, 0.35); p.poly(arc, null, ow); } }
        const yb = crown + 0.28 * HH, ht = 0.3 * HH, wb = 49 * u, wt = 60 * u, col = o.cap || "#1f2d4f";
        const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4); p.poly(body, null, ow);
        const top = R([[cx, yb - ht]])[0], deg = a * 180 / Math.PI;
        p.ell(top[0], top[1], wt, 0.06 * HH, shade(col, 1.12), ow, 0, 360, deg);
        p.poly(R([[cx - wb - 1 * u, yb], [cx + wb + 1 * u, yb], [cx + wb + 3 * u, yb - 0.1 * HH], [cx - wb - 3 * u, yb - 0.1 * HH]]), "#15171c", 1.6 * u);
        const bd = R([[cx + 2 * u * facing, yb - 0.17 * HH]])[0];
        p.poly([[bd[0], bd[1] - 9 * u], [bd[0] + 7 * u, bd[1] - 5 * u], [bd[0] + 6 * u, bd[1] + 4 * u], [bd[0], bd[1] + 9 * u], [bd[0] - 6 * u, bd[1] + 4 * u], [bd[0] - 7 * u, bd[1] - 5 * u]], "#e8c45a", 1.6 * u);
        const vs = R([[cx + 3 * u * facing, yb + 2 * u]])[0];
        p.ell(vs[0], vs[1], 40 * u, 0.055 * HH, "#0f1014", ow, 0, 180, deg);
    } else if (o.hat === "bald") {
        const col = o.hair ?? "#6b5a4a";
        for (const sd of side ? [
            -1
        ] : [
            -1,
            1
        ]){
            const x0 = cx + sd * 0.86 * H.a, y0 = hc - 0.05 * H.b;
            const tuft = [
                [
                    x0 - sd * 6 * u,
                    y0 - 16 * u
                ],
                [
                    x0 + sd * 6 * u,
                    y0 - 10 * u
                ],
                [
                    x0 + sd * 8 * u,
                    y0 + 10 * u
                ],
                [
                    x0 - sd * 2 * u,
                    y0 + 22 * u
                ],
                [
                    x0 - sd * 10 * u,
                    y0 + 6 * u
                ]
            ];
            p.poly(tuft, col, ow * 0.8);
        }
    } else if (o.hat === "bandana") { // red bandana tied over short hair (Dec 31, taco-truck): hair shows below the band, knot tails at one side
        const arcAt = (k, sc)=>{ const cut = crown + k * HH, keep = (x, y)=>y < cut, n = hp.length;
            const st = Math.max(0, hp.findIndex(([x, y], i)=>keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
            return [...hp.slice(st), ...hp.slice(0, st)].filter(([x, y])=>keep(x, y)).map(([x, y])=>[cx + (x - cx) * sc, hc + (y - hc) * sc]); };
        const hair = arcAt(0.42, 1.03); if (hair.length >= 3) { p.shadedFill(hair, o.hair || "#1a1414", mul(o.hair || "#1a1414", SH_FELT), light, H.a, 0.35); p.poly(hair, null, ow); }
        const col = o.hatCol || "#d6332f", bnd = arcAt(0.33, 1.06);
        if (bnd.length >= 3) { const [x0, y0] = bnd[bnd.length - 1], [x1, y1] = bnd[0]; for (let i = 1; i < 6; i++) bnd.push([x0 + (x1 - x0) * i / 6, y0 + (y1 - y0) * i / 6 + 3 * u * Math.sin(i / 6 * Math.PI)]);
            p.shadedFill(bnd, col, mul(col, SH_FELT), light, H.a, 0.35);
            p.clip(bnd, ()=>{ for (let r = 0; r < 4; r++) for (let c = -5; c <= 5; c++) { const q = R([[cx + c * 0.11 * W + (r % 2) * 0.055 * W, crown + (0.05 + 0.08 * r) * HH]])[0]; p.ell(q[0], q[1], 2.6 * u, 2.2 * u, "#fff4ea", 0); } });
            p.poly(bnd, null, ow); }
        const s = side ? -1 : -(Math.sign(facing) || 1), kx = cx + s * 0.5 * W, ky = crown + 0.27 * HH;
        for (const [dx, dy] of [[s * 16, 10], [s * 13, 22]]) p.poly(R([[kx, ky - 3 * u], [kx + dx * u, ky + (dy - 6) * u], [kx + (dx - s * 4) * u, ky + dy * u], [kx - s * 2 * u, ky + 4 * u]]), col, ow * 0.7);
        { const q = R([[kx, ky]])[0]; p.ell(q[0], q[1], 5 * u, 5 * u, shade(col, 0.85), ow * 0.7); }
    } else if (o.hat === "cap" || o.hat === "hair" || o.hat === "pony") {
        const cut = crown + (o.hat === "cap" ? 0.3 : o.hat === "pony" ? 0.31 : 0.42) * HH;
        const keep = (x, y)=>y < cut || side && o.hat !== "cap" && x < cx - 6 * u && y < hc + 0.42 * H.b;
        const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i)=>keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
        const arc = [
            ...hp.slice(startIdx),
            ...hp.slice(0, startIdx)
        ].filter(([x, y])=>keep(x, y)).map(([x, y])=>[
                cx + (x - cx) * 1.03,
                hc + (y - hc) * 1.03
            ]);
        if (arc.length < 3) return;
        if (o.hat === "hair" || o.hat === "pony") {
            const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
            for(let i = 1; i < 6; i++)arc.push([
                x0 + (x1 - x0) * i / 6,
                y0 + (y1 - y0) * i / 6 + (i % 2 ? 4 * u : 0)
            ]);
        }
        const col = o.hat === "cap" ? o.cap : o.hair;
        p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
        p.poly(arc, null, ow);
        if (o.hat === "hair" || o.hat === "pony") {
            const s = side ? -1 : facing || 1;
            p.stroke([
                [
                    cx + s * 10 * u,
                    cut - 30 * u
                ],
                [
                    cx + s * 2 * u,
                    cut - 12 * u
                ]
            ], 1.2 * u);
        }
        if (o.hat === "cap") {
            const deg = a * 180 / Math.PI;
            if (side) p.poly(R([
                [
                    cx + 40 * u,
                    cut - 2 * u
                ],
                [
                    cx + 74 * u,
                    cut + 4 * u
                ],
                [
                    cx + 40 * u,
                    cut + 6 * u
                ]
            ]), shade(col, 0.8), ow);
            else {
                const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([
                    [
                        cx + s * 4 * u,
                        cut + 1.5 * u
                    ]
                ])[0];
                p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
            }
        }
    } else if (o.hat === "helmet") { // hockey helmet (bagel-thin): hard dome to the brow, dark brow band, vents, ear guards
        const yb = crown + 0.36 * HH, ht = 0.5 * HH, wb = 0.55 * W, col = o.hatCol || "#1f2d5a";
        const dome = []; for (let i = 0; i <= 16; i++) { const t = Math.PI * i / 16; dome.push([cx - wb * Math.cos(t), yb - 0.06 * HH - ht * Math.pow(Math.sin(t), 0.7)]); }
        const body = R([...sag(yb, wb).reverse(), ...dome]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wb, 0.5);
        p.clip(body, ()=>{ p.band(R([[cx - wb - 8 * u, yb - 0.05 * HH], [cx + wb + 8 * u, yb - 0.05 * HH]]), "#15171c", 0.09 * HH, 0);
            for (const k of [-0.3, 0, 0.3]) { const v = R([[cx + k * W, yb - 0.4 * HH]])[0]; p.ell(v[0], v[1], 6 * u, 2.6 * u, "#15171c", 0); }
            p.band(R([[cx, yb - 0.1 * HH], [cx, yb - 0.6 * HH]]), o.hatCol2 || "#f2c14e", 5 * u, 0); });
        p.poly(body, null, ow);
        if (!side) for (const sd of [-1, 1]) { const e = R([[cx + sd * (wb - 2 * u), yb + 0.05 * HH]])[0]; p.ell(e[0], e[1], 9 * u, 15 * u, col, ow * 0.7); }
        else { const e = R([[cx - 4 * u, yb + 0.05 * HH]])[0]; p.ell(e[0], e[1], 10 * u, 15 * u, col, ow * 0.7); }
    } else if (o.hat === "swimcap") { // silicone swim cap (Dec 31, swim-pretzels): smooth dome to the brow, shine
        const yb = crown + 0.36 * HH, ht = 0.46 * HH, wb = 0.53 * W, col = o.hatCol || "#e8483f";
        const dome = []; for (let i = 0; i <= 16; i++) { const t = Math.PI * i / 16; dome.push([cx - wb * Math.cos(t), yb - 0.04 * HH - ht * Math.pow(Math.sin(t), 0.7)]); }
        const body = R([...sag(yb, wb).reverse(), ...dome]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wb, 0.4);
        p.poly(body, null, ow);
        const [sx0, sy0] = R([[cx - 0.22 * W, yb - 0.32 * HH]])[0]; p.ell(sx0, sy0, 9 * u, 4.5 * u, "rgba(255,255,255,0.55)", 0, 0, 360, -30);
    } else if (o.hat === "beanie") { // knit beanie (Dec 25): dome down to the brow, folded cuff, ribs, pompom
        const yb = crown + 0.34 * HH, ht = 0.5 * HH, wb = 0.53 * W, col = o.hatCol || "#3b3f52";
        const dome = []; for (let i = 0; i <= 16; i++) { const t = Math.PI * i / 16; dome.push([cx - wb * Math.cos(t), yb - 0.08 * HH - ht * Math.pow(Math.sin(t), 0.8)]); }
        const body = R([...sag(yb, wb).reverse(), ...dome]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wb, 0.4);
        p.clip(body, ()=>{ for (let k = -5; k <= 5; k++) p.stroke(R([[cx + k * 0.09 * W, yb - 0.1 * HH], [cx + k * 0.075 * W, yb - 0.5 * HH]]), 1.1 * u, "rgba(0,0,0,0.18)");
            p.band(R([[cx - wb - 8 * u, yb - 0.06 * HH], [cx + wb + 8 * u, yb - 0.06 * HH]]), shade(col, 0.86), 0.15 * HH, 0.8 * u); });
        p.poly(body, null, ow);
        const [tx, ty] = R([[cx, yb - 0.08 * HH - ht - 4 * u]])[0];
        p.ell(tx, ty, 11 * u, 10 * u, o.pom || shade(col, 1.25), ow * 0.8);
    } else if (o.hat === "tophat") {
        const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
        const body = R([
            ...sag(yb, wb).reverse(),
            [
                cx - wt,
                yb - ht
            ],
            [
                cx + wt,
                yb - ht
            ]
        ]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
        p.clip(body, ()=>p.band(R([
                [
                    cx - wt - 4 * u,
                    yb - 0.13 * HH
                ],
                [
                    cx + wt + 4 * u,
                    yb - 0.13 * HH
                ]
            ]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
        p.poly(body, null, ow);
        const [bx, by] = R([
            [
                cx,
                yb + 1 * u
            ]
        ])[0];
        p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, a * 180 / Math.PI);
    } else if (o.hat === "fedora") {
        const yb = crown + 0.22 * HH, ht = 0.42 * HH, wb = 0.3 * W, wt = 0.25 * W, col = o.hatCol || "#8a6a48";
        const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx - 0.05 * W, yb - ht + 0.07 * HH], [cx + 0.05 * W, yb - ht + 0.07 * HH], [cx + wt, yb - ht]]);
        p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
        p.clip(body, ()=>p.band(R([[cx - wt - 8 * u, yb - 0.1 * HH], [cx + wt + 8 * u, yb - 0.1 * HH]]), "#2e2a36", 0.1 * HH, 0.8 * u));
        p.poly(body, null, ow);
        const [bx, by] = R([[cx, yb + 1 * u]])[0];
        p.ell(bx, by, 0.56 * W, 0.07 * HH, shade(col, 0.85), ow, 0, 360, a * 180 / Math.PI);
    } else if (o.hat === "bonnet") {
        const [bx, by] = R([
            [
                cx + (side ? 6 * u : 0),
                crown + 0.16 * HH
            ]
        ])[0];
        p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, o.hatCol2 || BONNET_BRIM);
        p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
        const cy = hc + H.b * 0.98;
        p.stroke([
            [
                cx - 14 * u,
                cy - 4 * u
            ],
            [
                cx,
                cy + 2 * u
            ],
            [
                cx + 14 * u,
                cy - 4 * u
            ]
        ], 2 * u, o.hatCol2 || BONNET_BRIM);
    }
};
const BUILD = {
    adult: {
        a: 118,
        torso: 1.1,
        legs: 1.4,
        tw: 0.8
    },
    stout: {
        a: 118,
        torso: 1.15,
        legs: 1.32,
        tw: 0.92
    },
    lanky: { a: 112, torso: 1.15, legs: 1.6, tw: 0.68 }, // bagel-thin: tall and thin
    kid: {
        a: 112,
        torso: 0.85,
        legs: 1.0,
        tw: 0.72
    }
};
// bagel-thin (Dec 31): skate blade under a foot stroke; bagel half held upright (cut face with cream cheese toward us)
const skateBlade = (p, a, b, u)=>{ const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, s = ny < 0 ? -1 : 1;
    const o = (pt, k, e)=>[pt[0] + nx * s * k * u + dx / L * e * u, pt[1] + ny * s * k * u + dy / L * e * u];
    p.stroke([o(a, 4.5, -2), o(a, 7.5, -2)], 2.2 * u, INK); p.stroke([o(b, 4.5, 0), o(b, 7.5, 0)], 2.2 * u, INK);
    p.stroke([o(a, 8, -4), o(b, 8, 3)], 4.2 * u, INK); p.stroke([o(a, 8, -4), o(b, 8, 3)], 2.2 * u, "#d9dde3"); };
export const BAGEL = { bagelt: { r: 18, t: 3.5, hole: 2.6 }, bagelh: { r: 24, t: 11, hole: 5 } };
export const drawBagel = (p, hx, hy, u, kind, ang = 0, bites = 0)=>{
    const B = BAGEL[kind], r = B.r, cy0 = -(r + 2), ca = Math.cos(ang), sa = Math.sin(ang), R = (dx, dy)=>[hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
    const notch = (t)=>{ let k = 1; for (let j = 0; j < bites; j++) { const tc = -Math.PI / 2 + (j - (bites - 1) / 2) * 0.62, d = Math.atan2(Math.sin(t - tc), Math.cos(t - tc)); if (Math.abs(d) < 0.45) k = Math.min(k, 1 - 0.3 * Math.cos(d / 0.45 * Math.PI / 2)); } return k; };
    const ring = (cx, cy, rx, ry, cut = true)=>{ const pts = []; for (let i = 0; i < 56; i++) { const t = i / 56 * Math.PI * 2, k = cut ? notch(t) : 1; pts.push(R(cx + rx * Math.cos(t) * (k < 1 ? 1 : 1), cy + ry * Math.sin(t) * k + (k < 1 ? ry * (1 - k) * 0.0 : 0))); } return pts; };
    const crust = "#c98a42", crustD = "#a86a2c", cream = "#fbf6ea";
    p.poly(ring(0, cy0 + B.t, r, r * 0.92), crustD, 2.2 * u);
    const side = []; for (let i = 0; i <= 28; i++) { const t = i / 28 * Math.PI, k = notch(t); side.push(R(r * Math.cos(t), cy0 + r * 0.92 * Math.sin(t) * k)); }
    for (let i = 28; i >= 0; i--) { const t = i / 28 * Math.PI, k = notch(t); side.push(R(r * Math.cos(t), cy0 + B.t + r * 0.92 * Math.sin(t) * k)); }
    p.poly(side, crust, 0);
    for (const [a2, b2] of [[-0.8, 0.5], [0.9, 0.55], [0, 0.95], [-0.45, 0.85], [0.5, 0.85]]) { const c = R(r * a2, cy0 + B.t * 0.5 + r * 0.92 * b2); p.ell(c[0], c[1], 1.3 * u, 1 * u, a2 > 0 ? "#2a1630" : "#fff6dc", 0); }
    p.poly(ring(0, cy0, r, r * 0.92), crust, 2.2 * u);
    p.poly(ring(0, cy0, r - 3.2, (r - 3.2) * 0.92), cream, 1.4 * u);
    const hc = R(0, cy0); if (bites < 3) p.ell(hc[0], hc[1], B.hole * u, B.hole * 0.85 * u, crustD, 1.4 * u);
    for (const [a2, b2, c2] of [[-0.95, -0.2, "#2a1630"], [0.93, 0.3, "#fff6dc"], [-0.6, 0.72, "#fff6dc"], [0.65, -0.72, "#2a1630"], [0.2, 0.96, "#2a1630"], [-0.3, -0.94, "#fff6dc"]]) { const t = Math.atan2(b2, a2); if (notch(t) < 0.98) continue; const c = R(r * 0.93 * a2, cy0 + r * 0.86 * b2); p.ell(c[0], c[1], 1.2 * u, 0.9 * u, c2, 0); }
    p.dot(hx, hy, 5.5 * u); };
const footStroke = (p, a, b, w, col)=>{
    if (col !== INK) p.stroke([
        a,
        b
    ], w + 3, INK);
    p.stroke([
        a,
        b
    ], w, col);
};
/** Mouth anchor of a front card in card design units (x right, y down; sole at 975) plus the unit u.
 *  Use it to put a held food's bite point exactly at the mouth (see kit.js biteHand). */
export const mouthAnchor = (o, opts = {})=>{
    const { mode = "march", facing = 0, seed = 1 } = opts;
    const Bd = BUILD[o.build ?? "adult"], H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975;
    const torsoBot = mode === "sit" ? sole - (opts.seat ? opts.seat / 0.00216 : 0.2 * HH) : sole - Bd.legs * HH;
    const chin = torsoBot - Bd.torso * HH, hc = chin - H.b;
    return { x: 300 + 8 * u * facing, y: hc + 20 * u, u };
};
export { HAIR_STYLES };

// ---- greenhouse-soup (Jan 3): steel thermos whose cup is its own lid, the thermos cup (soup inside), a green watering can with a live stream ----
export const GHP = { thermos: 1, tcup: 1, wcan: 1 };
const SOUP = { light: { broth: "#e9b949", bits: [["#f7e3a0", 2.2], ["#fff3cf", 3.2]] }, chunky: { broth: "#efd9a6", bits: [["#fffaf0", 4.6], ["#d9a066", 2.6], ["#f08a3c", 1.8], ["#fffaf0", 4.2]] } };
const ROT = (hx, hy, ang, u) => { const c = Math.cos(ang), s = Math.sin(ang); return (dx, dy) => [hx + (dx * c - dy * s) * u, hy + (dx * s + dy * c) * u]; };
/** thermos cup: hand (grip) at the cup body; rim y -12 (half-width 12), base y +8 (half-width 10); lvl 0..1 soup */
export const drawTcup = (p, hx, hy, u0, ang = 0, lvl = 0, soup = "light", hand = true) => { const u = u0 * 1.2;
    const R = ROT(hx, hy, ang, u), up = Math.cos(ang) > 0.2;
    p.poly([R(-12, -12), R(12, -12), R(10, 8), R(-10, 8)], "#2f6f5e", 2.2 * u);
    p.poly([R(-12, -12), R(12, -12), R(11.7, -8), R(-11.7, -8)], "#c9d1d9", 1.4 * u); // steel rim band
    p.stroke([R(-6, -5), R(-5, 5)], 1.6 * u, "#4f9a83");
    if (up) { // the opening seen from slightly above, soup inside
        const c = R(0, -12); p.ell(c[0], c[1], 11.5 * u, 2.6 * u, "#1d3b33", 1.2 * u, 0, 360, ang * 57.3);
        if (lvl > 0.02) { const S = SOUP[soup] || SOUP.light, cs = R(0, -12 + 0.6 + 2.2 * (1 - lvl)), rx = 10.6 * u;
            p.ell(cs[0], cs[1], rx, 2.1 * u, S.broth, 0, 0, 360, ang * 57.3);
            S.bits.forEach(([col, r], i) => { const b = R(-6 + i * 4.2, -12 + 0.6 + 2.2 * (1 - lvl)); p.ell(b[0], b[1], r * 0.5 * u, r * 0.28 * u, col, 0.8 * u); }); } }
    if (hand) p.dot(hx, hy, 5.5 * u0);
};
/** thermos: hand (grip) at the body centre; base y +24, shoulder -20, mouth -26; lid = the cup screwed on upside down */
export const drawThermos = (p, hx, hy, u0, ang = 0, lid = 1, steam = 0, hand = true, f = 0) => { const u = u0 * 1.2;
    const R = ROT(hx, hy, ang, u);
    p.poly([R(-12, 24), R(12, 24), R(12, -16), R(8, -21), R(-8, -21), R(-12, -16)], "#aeb8c2", 2.2 * u);
    p.poly([R(-12, 2), R(12, 2), R(12, 12), R(-12, 12)], "#2f6f5e", 1.2 * u); // grip band
    p.stroke([R(-7, 20), R(-7, -14)], 2.2 * u, "#e4eaef"); // highlight
    p.poly([R(-8, -21), R(8, -21), R(7.5, -26), R(-7.5, -26)], "#56616b", 1.6 * u); // threaded neck
    if (lid) drawTcup(p, ...R(0, -38), u, ang + Math.PI, 0, "light", false);
    else { const m = R(0, -26); p.ell(m[0], m[1], 7.5 * u, 2 * u, "#1d2226", 1.2 * u, 0, 360, ang * 57.3);
        if (steam > 0.02) { const g = p.g; g.save(); g.globalAlpha = 0.7 * steam; for (let i = 0; i < 3; i++) { const pts = []; for (let t = 0; t <= 1.001; t += 0.1) { const yy = -30 - 22 * t, xx = (i - 1) * 4 + 3 * Math.sin(t * 7 + f * 0.25 + i * 2); pts.push(R(xx, yy)); } p.stroke(pts, 2.2 * u, "#ffffff"); } g.restore(); } }
    if (hand) p.dot(hx, hy, 5.5 * u0);
};
export const thermosMouth = (hx, hy, u, ang = 0) => ROT(hx, hy, ang, u * 1.2)(0, -26);
/** soup stream from the thermos mouth into the cup: a falling band (gold broth or creamy chunky) with bits in it */
export const drawPour = (p, a, b, u, k = 1, soup = "light", f = 0) => {
    const S = SOUP[soup] || SOUP.light, n = 14, pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n * k, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t * t - 10 * u * Math.sin(Math.PI * t) * 0.3; pts.push([x, y]); }
    p.band(pts, S.broth, (soup === "chunky" ? 5.2 : 3.6) * u, 1.1 * u, "round");
    if (soup === "chunky") for (let j = 0; j < 2; j++) { const t = ((f * 0.13 + j * 0.5) % 1) * k, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t * t; p.ell(x, y, 3.2 * u, 2.6 * u, "#fffaf0", 1 * u); }
    else for (let j = 0; j < 2; j++) { const t = ((f * 0.17 + j * 0.5) % 1) * k, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t * t; p.ell(x, y, 2.6 * u, 1.2 * u, "#f7e3a0", 0.8 * u); }
};
/** watering can: hand on the top handle; body y 0..30 below it, spout out to +x ending in a rose; ang tilts the spout down; streamY (card y) = where the water lands */
export const drawWcan = (p, hx, hy, u, ang = 0, streamY = null, f = 0) => {
    const R = ROT(hx, hy, ang, u);
    p.band([R(4, 34), R(30, 12)], "#2f7a3f", 3.4 * u, 1.2 * u, "round"); // spout: from the bottom front of the body up to the rose
    const rose = R(31, 11); p.ell(rose[0], rose[1], 3.2 * u, 4.8 * u, "#2f7a3f", 1.4 * u, 0, 360, ang * 57.3 - 40);
    p.poly([R(-20, 10), R(6, 10), R(8, 38), R(-22, 38)], "#3f9a4f", 2.2 * u);
    p.stroke([R(-16, 16), R(-16, 32)], 2 * u, "#6fc27a");
    const hc = R(-7, 10); p.arc(hc[0], hc[1], 11 * u, 11 * u, 180 + ang * 57.3, 360 + ang * 57.3, 3.6 * u, INK); p.arc(hc[0], hc[1], 11 * u, 11 * u, 180 + ang * 57.3, 360 + ang * 57.3, 1.8 * u, "#2f7a3f"); // top handle (the hand holds it)
    if (streamY != null && streamY > rose[1] + 4 * u) { const d = [Math.cos(ang - 0.55), Math.sin(ang - 0.55)];
        for (let i = -1; i <= 1; i++) { const x0 = rose[0] + d[0] * 3 * u + i * 1.8 * u, y0 = rose[1] + d[1] * 3 * u, x1 = x0 + i * 3.5 * u + 4 * u;
            p.band([[x0, y0], [x1, streamY]], "#bfe3ff", 1.5 * u, 0.6 * u, "round");
            for (let j = 0; j < 3; j++) { const t = ((f * 0.11 + j / 3 + i * 0.17) % 1 + 1) % 1; p.ell(x0 + (x1 - x0) * t, y0 + (streamY - y0) * t, 1.8 * u, 2.5 * u, "#d8efff", 0.9 * u); } }
        p.ell(rose[0] + d[0] * 3 * u + 4 * u, streamY, 8 * u, 2.2 * u, "#bfe3ff", 0.9 * u); }
    p.dot(hx, hy, 5.5 * u);
};
/** things resting on the seat / beside the card: [{ kind: 'thermos', dx (m), y (m, surface height), lid, steam }] */
export const drawItems = (p, items, u, f = 0) => { for (const it of items || []) { const x = 300 + it.dx / 0.00216, yb = 975 - it.y / 0.00216;
    if (it.kind === "thermos") drawThermos(p, x, yb - 24 * 1.2 * u, u, 0, it.lid ?? 1, it.steam || 0, false, f);
    if (it.kind === "tcup") drawTcup(p, x, yb - 8 * 1.2 * u, u, 0, it.lvl || 0, it.soup, false); } };
export const bodyFront = (p, o, opts)=>{
    const { phase = 0, expr = "neutral", mode = "march", look = 0, blink = false, lift = 60, prop = null, tilt = 0, headTilt = 0, wave, light = DEF_LIGHT, facing = 0, seed = 1 } = opts;
    const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
    const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
    const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
    const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
    const brY = -(opts.breath || 0) * 0.006 * tall; // idle breathing (main.js idle layer): chest rises a few px, feet stay planted
    const torsoBot = mode === "sit" ? sole - (opts.seat ? opts.seat / 0.00216 : 0.2 * HH) + brY * 0.6 : sole - Bd.legs * HH + bob + brY;
    const chin = torsoBot - Bd.torso * HH, hc = chin - H.b + (opts.nod || 0) * u, crown = hc - H.b, hipY = torsoBot - 0.12 * HH; // opts.nod: head dips n u (a nod; palmini)
    const thick = thickAngle(light), ow = 5 * u;
    const legCol = mix(o.pants, INK, 0.55), armCol = mix(o.jacket, INK, 0.5), footCol = o.boots;
    const legW = 5.8 * u, footW = 7.5 * u;
    p.rot = null;
    if (opts.items) drawItems(p, opts.items, u, opts.fr || 0);
    if (mode === "sit" && opts.kneesUp) {
        /* knees drawn later, in front of the torso (very low seat: Dec 31, pudding-cups) */
    } else if (mode === "sit") {
        for (const side of [
            -1,
            1
        ]){
            const h = [
                300 + side * 15 * u,
                hipY
            ], k = [
                300 + side * 36 * u,
                hipY + Math.max(0.2 * HH, 0.3 * (sole - hipY))
            ], f = [
                300 + side * 44 * u,
                sole - 8 * u
            ];
            p.stroke(curve(h, k, f), legW, legCol);
            footStroke(p, [
                f[0] - side * 2 * u,
                f[1]
            ], [
                f[0] + side * 12 * u,
                f[1] - 5 * u
            ], footW, footCol);
            if (o.skates) skateBlade(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], u);
        }
    } else if (mode === "fall") {
        const legs = [
            [
                [
                    300 - 15 * u,
                    hipY
                ],
                [
                    300 - 46 * u,
                    hipY + 0.5 * HH
                ],
                [
                    300 - 70 * u,
                    hipY + 0.72 * HH
                ]
            ],
            [
                [
                    300 + 15 * u,
                    hipY
                ],
                [
                    300 + 50 * u,
                    hipY + 0.45 * HH
                ],
                [
                    300 + 76 * u,
                    hipY + 0.22 * HH
                ]
            ]
        ];
        legs.forEach(([h, k, f], i)=>{
            p.stroke(curve(h, k, f), legW, legCol);
            footStroke(p, f, [
                f[0] + (i ? 14 : -14) * u,
                f[1] + (i ? -6 : 4) * u
            ], footW, footCol);
        });
    } else if (o.dress) {
        for (const side of [
            -1,
            1
        ]){
            const fx = 300 + side * 12 * u, fy = sole - 4 * u;
            p.stroke([
                [
                    fx,
                    sole - 0.4 * HH
                ],
                [
                    fx + side * u,
                    fy
                ]
            ], legW, legCol);
            footStroke(p, [
                fx - side * 3 * u,
                fy
            ], [
                fx + side * 12 * u,
                fy + u
            ], footW, footCol);
        }
    } else {
        const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
        for (const [side, ph] of [
            [
                -1,
                0
            ],
            [
                1,
                0.5
            ]
        ]){
            const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
            const hx = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up;
            const k = [
                (hx + fx) / 2 + side * (1.5 * u + up * 0.16),
                (hipY + fy) / 2 - up * 0.08
            ];
            p.stroke(curve([
                hx,
                hipY
            ], k, [
                fx,
                fy
            ]), legW, legCol);
            footStroke(p, [
                fx - side * 3 * u,
                fy
            ], [
                fx + side * 13 * u,
                fy + 0.5 * u
            ], footW, footCol);
            if (o.skates) skateBlade(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], u);
        }
    }
    const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1.0 * Math.sin(two * phase) : 0;
    const A = tilt + sway;
    p.rot = A ? [
        rad(A),
        300,
        hipY
    ] : null;
    const dress = !!o.dress && mode !== "sit" && mode !== "fall";
    const T = {
        a: Bd.tw / 2 * W / 1.06,
        b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
        nTop: 2.2,
        nBot: 2.6,
        egg: o.build === "stout" ? 0.17 : 0.12,
        asym: 0.04 * facing,
        rot: 0,
        noise: 0.006,
        seed: seed + 7
    };
    const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
    const sh = (side)=>[
            tcx + side * 0.85 * T.a,
            chin + 0.12 * HH
        ];
    const hang = (side, fwd)=>{
        const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
        const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
        return [
            S,
            [
                ex,
                S[1] + 0.48 * HH
            ],
            [
                hx,
                chin + 1.04 * HH - Math.abs(fwd) * 9 * u
            ]
        ];
    };
    const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
    const R0 = [
        300 + 47 * u,
        torsoBot + 0.12 * HH
    ], R1 = [
        300 + 64 * u,
        crown - 0.32 * HH
    ];
    const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
    const arms = [];
    if (mode === "sit" && !prop && !opts.hands) for (const side of [
        -1,
        1
    ])arms.push({
        pts: [
            sh(side),
            [
                tcx + side * (1.1 * T.a + 6 * u),
                sh(side)[1] + 0.4 * HH
            ],
            [
                tcx + side * (1.2 * T.a + 10 * u),
                torsoBot + 0.04 * HH
            ]
        ],
        front: false
    });
    else if (mode === "fall") for (const side of [
        -1,
        1
    ])arms.push({
        pts: [
            sh(side),
            [
                tcx + side * (1.15 * T.a + 12 * u),
                sh(side)[1] - 0.25 * HH
            ],
            [
                tcx + side * (1.3 * T.a + 24 * u),
                sh(side)[1] - 0.68 * HH
            ]
        ],
        front: false
    });
    else {
        arms.push({
            pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw),
            front: false
        });
        if (rifle) {
            const G = lerp2(R0, R1, 0.1);
            arms.push({
                pts: [
                    sh(1),
                    [
                        tcx + 1.12 * T.a + 5 * u,
                        sh(1)[1] + 0.45 * HH
                    ],
                    G
                ],
                front: false
            });
        } else if (wave !== undefined) {
            const S = sh(1);
            arms.push({
                pts: [
                    S,
                    [
                        tcx + 1.1 * T.a + 10 * u + 3 * u * wave,
                        S[1] - 0.22 * HH
                    ],
                    [
                        tcx + 1.18 * T.a + 16 * u + 12 * u * wave,
                        S[1] - 0.6 * HH
                    ]
                ],
                front: false
            });
        } else if (prop === "offer") {
            const S = sh(1);
            arms.push({
                pts: [
                    S,
                    [
                        tcx + 1.15 * T.a + 18 * u,
                        S[1] + 0.12 * HH
                    ],
                    [
                        tcx + 1.3 * T.a + 46 * u,
                        S[1] + 0.02 * HH
                    ]
                ],
                front: true
            });
        } else if (["mug","donut","phone","cup","jerky","chips","juice","bowl","magnifier","bar","bagel","bag2","fork","spoon","baklava"].includes(prop)) {
            const S = sh(1), hi = prop === "donut" ? 0.4 : prop === "phone" ? 0.22 : 0.32;
            arms.push({
                pts: [
                    S,
                    [
                        tcx + 1.05 * T.a + 6 * u,
                        S[1] + 0.5 * HH
                    ],
                    [
                        tcx + 0.42 * T.a,
                        S[1] + hi * HH
                    ]
                ],
                front: true
            });
        } else if (prop === "icecream") {
            const S = sh(1);
            arms.push({
                pts: [
                    S,
                    [
                        tcx + 1.05 * T.a + 4 * u,
                        S[1] + 0.45 * HH
                    ],
                    [
                        tcx + 0.5 * T.a,
                        S[1] + 0.4 * HH
                    ]
                ],
                front: true
            });
        } else if (Array.isArray(prop)) {
            const S = sh(1), k = clamp(prop[1], 0, 1);
            const E = lerp2([
                tcx + 1.1 * T.a + 10 * u,
                S[1] - 0.15 * HH
            ], [
                tcx + 1.2 * T.a + 10 * u,
                S[1] + 0.3 * HH
            ], k);
            const Hd = lerp2([
                tcx + 1.15 * T.a + 14 * u,
                S[1] - 0.55 * HH
            ], [
                tcx + 1.45 * T.a + 22 * u,
                S[1] + 0.35 * HH
            ], k);
            arms.push({
                pts: [
                    S,
                    E,
                    Hd
                ],
                front: true
            });
        } else arms.push({
            pts: hang(1, sw),
            front: false
        });
    }
    if (opts.hands) opts.hands.forEach((hd, i)=>{
        if (!hd || !arms[i]) return;
        const S = arms[i].pts[0], side = i ? 1 : -1;
        arms[i].pts = [S, [(S[0] + hd[0]) / 2 + side * 16 * u, (S[1] + hd[1]) / 2 + 10 * u], hd];
        arms[i].front = true;
    });
    const drawArm = (a)=>{
        const ac = o.bare ? skin : armCol, mw = o.muscle || 0;
        const aw = (o.bare ? 8 : 5.2) + 9 * mw;
        if (o.bare) p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), (aw + 4.4) * u, INK);
        if (mw > 0.05) { const m = [0.55 * a.pts[0][0] + 0.45 * a.pts[1][0], 0.55 * a.pts[0][1] + 0.45 * a.pts[1][1]]; p.ell(m[0], m[1], (6 + 9 * mw) * u, (9 + 12 * mw) * u, ac, 2.4 * u); }
        p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), aw * u, ac);
        if (o.bare && o.sleeve) { const s0 = a.pts[0], s1 = [0.7 * a.pts[0][0] + 0.3 * a.pts[1][0], 0.7 * a.pts[0][1] + 0.3 * a.pts[1][1]]; p.stroke([s0, s1], (aw + 6) * u, INK); p.stroke([s0, s1], (aw + 2) * u, o.jacket); }
        p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u);
        if (o.gloves) { p.dot(a.pts[2][0], a.pts[2][1], 9.5 * u); p.dot(a.pts[2][0], a.pts[2][1], 7.2 * u, o.gloves); }
    };
    if (rifle) {
        p.band([
            R0,
            R1
        ], "#7a4b2a", 5 * u, 1.5 * u, "round");
        p.band([
            lerp2(R0, R1, 0.6),
            R1
        ], "#8d949c", 2.4 * u, 1.2 * u, "round");
    }
    if (o.sword && mode !== "sit") {
        const s0 = [
            tcx - 0.75 * T.a,
            torsoBot - 0.2 * HH
        ];
        p.band([
            s0,
            [
                s0[0] - Math.sin(rad(25)) * 0.8 * HH,
                s0[1] + Math.cos(rad(25)) * 0.8 * HH
            ]
        ], "#c9ccd2", 3 * u, 1.2 * u, "round");
    }
    for (const a of arms)if (!a.front) drawArm(a);
    if (dress) {
        const D = {
            a: 0.5 * W * 0.98,
            b: 0.5 * (sole - 0.35 * HH - (chin - 0.2 * HH)),
            nTop: 2.0,
            nBot: 3.0,
            egg: 0.35,
            asym: 0.03 * facing,
            rot: 0,
            noise: 0.006,
            seed: seed + 9
        };
        const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
        p.gradFill(dp, o.dress, mul(o.dress, SH_CLOTH), light);
        p.inkRing(dp, ow, thick);
        const Sw = {
            a: 0.37 * W,
            b: 0.3 * HH,
            nTop: 2.2,
            nBot: 2.4,
            egg: 0.1,
            asym: 0,
            rot: 0,
            noise: 0.006,
            seed: seed + 8
        };
        const sp = blobPts(300, chin + 0.12 * HH, Sw);
        p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
        p.inkRing(sp, ow * 0.9, thick);
    } else {
        p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
        p.clip(tp, ()=>{
            if (o.puffer) for (let i = 0; i < 6; i++) { const y = chin + 0.08 * HH + i * 0.2 * HH; p.stroke([[tcx - 1.4 * T.a, y], [tcx - 0.3 * T.a, y + 3 * u], [tcx + 0.3 * T.a, y + 3 * u], [tcx + 1.4 * T.a, y]], 1.8 * u, shade(o.jacket, 0.72)); }
            if (o.puffer) p.band([[tcx + 2 * u * facing, chin - 0.05 * HH], [tcx + 2 * u * facing, torsoBot + 0.1 * HH]], shade(o.jacket, 0.6), 1.6 * u, 0);
            if (o.hoodie) { const px0 = tcx - 0.62 * T.a, px1 = tcx + 0.62 * T.a, py0 = torsoBot - 0.42 * HH, py1 = torsoBot - 0.06 * HH;
                p.poly([[px0 + 10 * u, py0], [px1 - 10 * u, py0], [px1, py1], [px0, py1]], shade(o.jacket, 0.9), 1.6 * u);
                for (const sd of [-1, 1]) { p.stroke([[tcx + sd * 8 * u, chin - 0.02 * HH], [tcx + sd * 9 * u, chin + 0.34 * HH]], 1.8 * u, "#f4f1ea"); p.dot(tcx + sd * 9 * u, chin + 0.36 * HH, 2.6 * u, "#f4f1ea"); } }
            if (o.belt) {
                for (const s of [
                    -1,
                    1
                ])p.band([
                    [
                        tcx - s * 0.75 * T.a,
                        chin - 0.05 * HH
                    ],
                    [
                        tcx + s * 0.8 * T.a,
                        torsoBot - 0.1 * HH
                    ]
                ], o.belt, 5.5 * u, 1.8 * u);
                const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
                p.poly([
                    [
                        xc - 3.5 * u,
                        yc - 3.5 * u
                    ],
                    [
                        xc + 3.5 * u,
                        yc - 3.5 * u
                    ],
                    [
                        xc + 3.5 * u,
                        yc + 3.5 * u
                    ],
                    [
                        xc - 3.5 * u,
                        yc + 3.5 * u
                    ]
                ], "#d9dde0", 1.5 * u);
            }
            if (o.sash) p.band([
                [
                    tcx - 1.3 * T.a,
                    torsoBot - 0.32 * HH
                ],
                [
                    tcx + 1.3 * T.a,
                    torsoBot - 0.32 * HH
                ]
            ], o.sash, 0.13 * HH, 1.8 * u);
            if (o.pvest) { const L = torsoBot - chin; // puffer vest over a hoodie (Dec 31, swim-pretzels)
                for (const sd of [-1, 1]) { const pts = [[tcx + sd * 9 * u, chin - 0.04 * HH], [tcx + sd * 1.6 * T.a, chin - 0.06 * HH], [tcx + sd * 1.6 * T.a, torsoBot + 0.1 * HH], [tcx + sd * 11 * u, torsoBot + 0.1 * HH]];
                    p.poly(pts, o.pvest, 1.8 * u);
                    for (let i = 1; i < 5; i++) { const y = chin + i * L / 5; p.stroke([[tcx + sd * 10 * u, y], [tcx + sd * 1.55 * T.a, y + 2 * u]], 1.6 * u, shade(o.pvest, 0.7)); } }
            }
            if (o.apron) { const L = torsoBot - chin, ac = o.apron === true ? "#fbfaf6" : o.apron, w0 = 0.5 * T.a, w1 = 0.98 * T.a, y0 = chin + 0.3 * L, yb = torsoBot + 0.5 * HH; // white bib apron (Dec 31, taco-truck)
                p.stroke([[tcx - w0 + 3 * u, y0], [tcx - 8 * u, chin + 0.02 * HH]], 2.6 * u, "#d8d4ca"); p.stroke([[tcx + w0 - 3 * u, y0], [tcx + 8 * u, chin + 0.02 * HH]], 2.6 * u, "#d8d4ca");
                p.poly([[tcx - w0, y0], [tcx + w0, y0], [tcx + w0, chin + 0.62 * L], [tcx + w1, torsoBot - 0.05 * L], [tcx + w1 * 1.05, yb], [tcx - w1 * 1.05, yb], [tcx - w1, torsoBot - 0.05 * L], [tcx - w0, chin + 0.62 * L]], ac, 1.8 * u);
                p.band([[tcx - w1, torsoBot - 0.08 * L], [tcx + w1, torsoBot - 0.08 * L]], "#e6e1d6", 0.035 * HH, 0);
                p.poly([[tcx - 0.42 * w1, torsoBot + 0.08 * HH], [tcx + 0.42 * w1, torsoBot + 0.08 * HH], [tcx + 0.42 * w1, torsoBot + 0.24 * HH], [tcx - 0.42 * w1, torsoBot + 0.24 * HH]], "#f1eee6", 1.4 * u);
                p.stroke([[tcx, torsoBot + 0.08 * HH], [tcx, torsoBot + 0.24 * HH]], 1.2 * u, "#cfcabd"); }
            if (o.vest) { const L = torsoBot - chin;
                for (const sd of [-1, 1]) { p.poly([[tcx + sd * 17 * u, chin - 0.06 * HH], [tcx + sd * 1.6 * T.a, chin - 0.06 * HH], [tcx + sd * 1.6 * T.a, torsoBot + 0.1 * HH], [tcx + sd * 21 * u, torsoBot + 0.1 * HH]], o.vest, 1.8 * u);
                    for (const k of [0.42, 0.7]) p.band([[tcx + sd * 19 * u, chin + k * L], [tcx + sd * 1.6 * T.a, chin + k * L]], "#e9eef3", 0.06 * HH, 1.2 * u); }
                const bx = tcx - 34 * u, by = chin + 0.2 * L; p.poly([[bx, by - 9 * u], [bx + 8 * u, by - 5 * u], [bx + 6 * u, by + 5 * u], [bx, by + 10 * u], [bx - 6 * u, by + 5 * u], [bx - 8 * u, by - 5 * u]], "#e8c45a", 1.6 * u); }
            if (o.collar) {
                const vx = tcx + 2 * u * facing, top = chin - 0.06 * HH, vb = chin + (o.lapel ? 0.55 : 0.3) * HH;
                p.poly([
                    [
                        vx - 20 * u,
                        top
                    ],
                    [
                        vx + 20 * u,
                        top
                    ],
                    [
                        vx,
                        vb
                    ]
                ], o.collar, 1.8 * u);
                if (o.tie) {
                    p.poly([
                        [
                            vx - 4 * u,
                            top + 6 * u
                        ],
                        [
                            vx + 4 * u,
                            top + 6 * u
                        ],
                        [
                            vx + 6 * u,
                            vb + 0.25 * HH
                        ],
                        [
                            vx,
                            vb + 0.33 * HH
                        ],
                        [
                            vx - 6 * u,
                            vb + 0.25 * HH
                        ]
                    ], o.tie, 1.8 * u);
                    p.poly([
                        [
                            vx - 6 * u,
                            top
                        ],
                        [
                            vx + 6 * u,
                            top
                        ],
                        [
                            vx + 4 * u,
                            top + 9 * u
                        ],
                        [
                            vx - 4 * u,
                            top + 9 * u
                        ]
                    ], o.tie, 1.8 * u);
                }
                if (o.lapel) for (const sd of [
                    -1,
                    1
                ])p.poly([
                    [
                        vx + sd * 20 * u,
                        top - 2 * u
                    ],
                    [
                        vx + sd * 4 * u,
                        vb
                    ],
                    [
                        vx + sd * 30 * u,
                        chin + 0.3 * HH
                    ]
                ], shade(o.jacket, 0.82), 1.8 * u);
                if (o.bowtie) { const by = top + 7 * u;
                    p.poly([[vx, by], [vx - 17 * u, by - 9 * u], [vx - 17 * u, by + 9 * u]], o.bowtie, 1.8 * u);
                    p.poly([[vx, by], [vx + 17 * u, by - 9 * u], [vx + 17 * u, by + 9 * u]], o.bowtie, 1.8 * u);
                    p.ell(vx, by, 4.5 * u, 4.5 * u, o.bowtie, 1.6 * u); }
            }
            if (o.whistle) { const L = torsoBot - chin, bx = tcx + 4 * u, by = chin + 0.42 * L; // coach whistle on a cord (Dec 31)
                p.stroke([[tcx - 16 * u, chin - 0.03 * HH], [bx - 2 * u, by - 6 * u]], 1.8 * u, o.whistle); p.stroke([[tcx + 16 * u, chin - 0.03 * HH], [bx + 2 * u, by - 6 * u]], 1.8 * u, o.whistle);
                p.poly([[bx - 9 * u, by - 6 * u], [bx + 7 * u, by - 6 * u], [bx + 7 * u, by + 3 * u], [bx - 9 * u, by + 3 * u]], "#c9ccd2", 1.4 * u);
                p.ell(bx + 6 * u, by + 3 * u, 6 * u, 6 * u, "#c9ccd2", 1.4 * u); p.ell(bx + 6 * u, by + 3 * u, 2.2 * u, 2.2 * u, "#5a6070", 0); }
            if (o.jersey) { for (const [yy, ww] of [[torsoBot - 0.22 * HH, 0.1 * HH], [torsoBot - 0.36 * HH, 0.045 * HH]]) p.band([[tcx - 2 * T.a, yy], [tcx + 2 * T.a, yy]], o.jersey, ww, 0);
                p.band([[tcx - 2 * T.a, chin + 0.03 * HH], [tcx + 2 * T.a, chin + 0.03 * HH]], o.jersey, 0.07 * HH, 0);
                if (o.num) { p.ell(tcx, chin + 0.32 * HH, 15 * u, 15 * u, o.jersey, 1.6 * u); p.ell(tcx, chin + 0.32 * HH, 7 * u, 7 * u, o.jacket, 0); } }
            if (o.lanyard) { const L = torsoBot - chin, bx = tcx + 24 * u, by = chin + 0.5 * L;
                p.stroke([[tcx - 20 * u, chin - 0.04 * HH], [bx - 4 * u, by - 14 * u]], 2.4 * u, o.lanyard); p.stroke([[tcx + 22 * u, chin - 0.04 * HH], [bx + 2 * u, by - 14 * u]], 2.4 * u, o.lanyard);
                p.poly([[bx - 12 * u, by - 15 * u], [bx + 12 * u, by - 15 * u], [bx + 12 * u, by + 17 * u], [bx - 12 * u, by + 17 * u]], "#ffffff", 1.6 * u);
                p.poly([[bx - 12 * u, by - 15 * u], [bx + 12 * u, by - 15 * u], [bx + 12 * u, by - 6 * u], [bx - 12 * u, by - 6 * u]], o.lanyard, 0);
                p.ell(bx, by + 3 * u, 5 * u, 5 * u, "#c9ccd2", 0); }
            if ((!o.collar || !o.lapel) && !o.hoodie && !o.puffer && !o.jersey) for(let i = 0; i < 4; i++){
                const y = chin + 0.12 * HH + i * 0.2 * HH;
                if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
                p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK);
                p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
            }
        });
        if (o.sash) {
            const s = facing || 1;
            p.poly([
                [
                    tcx + s * 0.55 * T.a,
                    torsoBot - 0.3 * HH
                ],
                [
                    tcx + s * 0.75 * T.a,
                    torsoBot + 0.05 * HH
                ],
                [
                    tcx + s * 0.45 * T.a,
                    torsoBot + 0.02 * HH
                ]
            ], o.sash, 1.6 * u);
        }
        p.inkRing(tp, ow, thick);
        if (o.apron) { // shop apron (palmini, Dec 31): neck strap, bib over the chest widening to the waist, skirt to above the knees, waist tie, grease smudges
            const L = torsoBot - chin, ax = tcx + 2 * u * facing, bw = 0.42 * T.a, ww = 0.86 * T.a, sw = 0.9 * T.a, yb = chin + 0.22 * L, yw = torsoBot - 0.12 * HH, yk = torsoBot + (mode === 'sit' ? 0.12 : 0.5) * HH;
            p.stroke([[ax - bw + 3 * u, yb], [ax - 13 * u, chin - 0.03 * HH]], 2.6 * u, shade(o.apron, 0.7)); p.stroke([[ax + bw - 3 * u, yb], [ax + 13 * u, chin - 0.03 * HH]], 2.6 * u, shade(o.apron, 0.7));
            const ap = [[ax - bw, yb], [ax + bw, yb], [ax + ww, yw], [ax + sw, yk], [ax - sw, yk], [ax - ww, yw]];
            p.gradFill(ap, o.apron, mul(o.apron, SH_CLOTH), light); p.poly(ap, null, 1.8 * u);
            p.band([[ax - ww, yw], [ax + ww, yw]], shade(o.apron, 0.72), 2.2 * u, 1.0 * u);
            p.stroke([[ax - 0.38 * T.a, yw + 0.12 * HH], [ax + 0.38 * T.a, yw + 0.12 * HH]], 1.4 * u, shade(o.apron, 0.7));
            for (const [dx, dy, r] of [[-0.3, 0.12, 5], [0.35, 0.42, 4], [-0.12, 0.7, 5], [0.28, 0.85, 4]]) p.ell(ax + dx * sw, yb + dy * (yk - yb), r * u, r * 0.6 * u, o.smudge || '#6a6e78', 0);
        }
    }
    // knees-up sitting (Dec 31, pudding-cups): seat far lower than the legs are long, so the knees rise above the hips, in front of the torso
    if (mode === "sit" && opts.kneesUp) {
        const L = Bd.legs * HH, kneeY = Math.min(hipY - 6 * u, sole - 0.74 * L);
        for (const side of [-1, 1]){
            const h = [300 + side * 16 * u, hipY], k = [300 + side * 27 * u, kneeY], f = [300 + side * 34 * u, sole - 8 * u];
            p.stroke([k, f], legW + 3, INK); p.stroke([k, f], legW, legCol);
            footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
            p.ell(k[0], k[1] + 4 * u, 13 * u, 15 * u, o.pants, 2.2 * u); // knee (thigh foreshortened toward the camera); the shin hangs from it to the foot
        }
    }
    const drawFrontArms = ()=>{ for (const a of arms)if (a.front) {
        drawArm(a);
        if (a === arms[0] && arms.length > 1) { if (opts.prop0 === "thermos") drawThermos(p, a.pts[2][0], a.pts[2][1], u, opts.prop0Ang || 0, opts.lid ?? 0, opts.steam || 0, true, opts.fr || 0); else if (opts.prop0 && BAGEL[opts.prop0]) drawBagel(p, a.pts[2][0], a.pts[2][1], u, opts.prop0, opts.prop0Ang || 0, opts.bites0 || 0); continue; }
        const [hx, hy] = a.pts[2];
        if (GHP[prop]) {
            if (prop === "thermos") drawThermos(p, hx, hy, u, opts.propAng || 0, opts.lid ?? 0, opts.steam || 0, true, opts.fr || 0);
            if (prop === "wcan") drawWcan(p, hx, hy, u, opts.propAng || 0, opts.streamY ?? null, opts.fr || 0);
            if (prop === "tcup") { drawTcup(p, hx, hy, u, opts.propAng || 0, opts.lvl || 0, opts.soup || "light");
                if (opts.pour > 0 && opts.prop0 === "thermos") { const a0 = arms[0].pts[2], m = thermosMouth(a0[0], a0[1], u, opts.prop0Ang || 0), c = ROT(hx, hy, opts.propAng || 0, u * 1.2)(0, -11);
                    drawPour(p, m, c, u, opts.pour, opts.soup || "light", opts.fr || 0); drawTcup(p, hx, hy, u, opts.propAng || 0, opts.lvl || 0, opts.soup || "light"); }
                if (opts.drop > 0) { const r = ROT(hx, hy, opts.propAng || 0, u * 1.2)(-11, -12), d = opts.drop; p.ell(r[0] - 2 * u * d, r[1] + 3 * u + 6 * u * d, 1.8 * u, (2.2 + 1.2 * d) * u, "#e9b949", 0.9 * u); } }
        }
        else if (BAGEL[prop]) { drawBagel(p, hx, hy, u, prop, opts.propAng || 0, opts.bites || 0); }
        else if (prop === "whistle") { const c = [hx + 1 * u, hy - 9 * u]; p.poly([[c[0] - 8 * u, c[1] - 5 * u], [c[0] + 6 * u, c[1] - 5 * u], [c[0] + 9 * u, c[1] + 4 * u], [c[0] - 8 * u, c[1] + 5 * u]], "#ffd84a", 1.8 * u); p.ell(c[0] - 3 * u, c[1], 2.4 * u, 2.4 * u, "#2a1630", 0); p.dot(hx, hy, 5.5 * u); }
        else if (prop === "hstick") { const g = opts.stickEnd || [hx + 40 * u, sole - 2 * u], dx = g[0] - hx, dy = g[1] - hy, L = Math.hypot(dx, dy), ex = hx - dx / L * 14 * u, ey = hy - dy / L * 14 * u, bl = opts.stickDir || 1;
            p.band([[ex, ey], g], "#2a1630", 4.2 * u, 1.6 * u, "round"); p.band([[g[0] - 2 * u * bl, g[1] - 1 * u], [g[0] + 24 * u * bl, g[1] + 1 * u]], "#2a1630", 5.5 * u, 1.6 * u, "round");
            p.band([[hx - dx / L * 10 * u, hy - dy / L * 10 * u], [hx + dx / L * 16 * u, hy + dy / L * 16 * u]], "#f2f0ea", 4.2 * u, 0); p.dot(hx, hy, 5.5 * u); if (o.gloves) { p.dot(hx, hy, 9.5 * u); p.dot(hx, hy, 7.2 * u, o.gloves); } }
        else if (prop === "icecream") {
            p.poly([
                [
                    hx - 8 * u,
                    hy - 12 * u
                ],
                [
                    hx + 8 * u,
                    hy - 12 * u
                ],
                [
                    hx,
                    hy + 7 * u
                ]
            ], "#e0a35a", 1.8 * u);
            p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "mug") {
            p.poly(rrect(hx - 14 * u, hy - 26 * u, hx + 12 * u, hy + 8 * u, 4 * u), "#f2f0ea", 2.4 * u);
            p.arc(hx + 14 * u, hy - 10 * u, 8 * u, 9 * u, -90, 90, 3.2 * u);
            p.ell(hx - u, hy - 26 * u, 13 * u, 3 * u, "#6b3e22", 2 * u);
            for (const k of [
                -6,
                3
            ])p.stroke([
                [
                    hx + k * u,
                    hy - 32 * u
                ],
                [
                    hx + (k + 3) * u,
                    hy - 40 * u
                ],
                [
                    hx + k * u,
                    hy - 48 * u
                ]
            ], 2 * u, "rgba(255,255,255,0.85)");
            p.dot(hx + 18 * u, hy - 8 * u, 5.5 * u);
        } else if (prop === "donut" || prop === "offer") {
            const dx = hx + (prop === "offer" ? 10 * u : 0), dy = hy - (prop === "offer" ? 14 * u : 16 * u);
            p.ell(dx, dy, 20 * u, 17 * u, "#e3a05a", 2.4 * u);
            p.ell(dx, dy - 2 * u, 17 * u, 13 * u, o.frost && prop === "donut" ? "#f48fb1" : "#f48fb1", 0);
            if (o.frost && prop === "donut") p.ell(dx + 12 * u, dy - 10 * u, 9 * u, 8 * u, "#e3a05a", 0);
            p.ell(dx, dy - 1 * u, 5.5 * u, 4.5 * u, "#e3a05a", 2 * u);
            for (const [a, b, c] of [
                [
                    -10,
                    -6,
                    "#ffe14d"
                ],
                [
                    8,
                    -9,
                    "#4fc3f7"
                ],
                [
                    -4,
                    7,
                    "#81c784"
                ],
                [
                    11,
                    4,
                    "#ffffff"
                ],
                [
                    -13,
                    3,
                    "#7e57c2"
                ]
            ])p.stroke([
                [
                    dx + a * u,
                    dy + b * u
                ],
                [
                    dx + (a + 3) * u,
                    dy + (b + 1.5) * u
                ]
            ], 2.2 * u, c);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "tpouch") { // tuna pouch (silver foil, blue band, white fish) held upright by its bottom edge
            const v = 0.72 * u;
            const x0 = hx - 15 * v, x1 = hx + 15 * v, y1 = hy + 4 * v, y0 = hy - 42 * v;
            p.poly(rrect(x0, y0, x1, y1, 3 * v), "#d9dee4", 2.2 * v);
            p.poly([[x0 + 1 * v, y0 + 16 * v], [x1 - 1 * v, y0 + 16 * v], [x1 - 1 * v, y0 + 30 * v], [x0 + 1 * v, y0 + 30 * v]], "#2f6fb3", 0);
            p.poly([[x0 + 1 * v, y0 + 30 * v], [x1 - 1 * v, y0 + 30 * v], [x1 - 1 * v, y0 + 32.5 * v], [x0 + 1 * v, y0 + 32.5 * v]], "#ffd84a", 0);
            p.ell(hx - 2 * v, y0 + 23 * v, 7 * v, 3.5 * v, "#ffffff", 0); p.poly([[hx + 4 * v, y0 + 23 * v], [hx + 9 * v, y0 + 19.5 * v], [hx + 9 * v, y0 + 26.5 * v]], "#ffffff", 0);
            p.stroke([[x0 + 2 * v, y0 + 3 * v], [x1 - 2 * v, y0 + 3 * v]], 1.2 * v, "rgba(0,0,0,0.3)");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "wallet") { // open bifold wallet: empty bill slot, a moth flutters out (opts.moth 0..1)
            const k = opts.moth ?? -1;
            p.poly(rrect(hx - 34 * u, hy - 26 * u, hx, hy + 2 * u, 3 * u), "#7a4a2a", 2.2 * u);
            p.poly(rrect(hx, hy - 26 * u, hx + 34 * u, hy + 2 * u, 3 * u), "#8a5a34", 2.2 * u);
            p.poly([[hx - 30 * u, hy - 20 * u], [hx - 4 * u, hy - 20 * u], [hx - 4 * u, hy - 12 * u], [hx - 30 * u, hy - 12 * u]], "#5a3420", 1.2 * u);
            p.poly([[hx + 5 * u, hy - 21 * u], [hx + 30 * u, hy - 21 * u], [hx + 30 * u, hy - 13 * u], [hx + 5 * u, hy - 13 * u]], "#6b3e22", 1.2 * u);
            if (opts.bills) { p.poly([[hx - 28 * u, hy - 30 * u], [hx - 6 * u, hy - 30 * u], [hx - 6 * u, hy - 20 * u], [hx - 28 * u, hy - 20 * u]], "#9fd39a", 1.2 * u); p.poly([[hx - 24 * u, hy - 33 * u], [hx - 9 * u, hy - 33 * u], [hx - 9 * u, hy - 24 * u], [hx - 24 * u, hy - 24 * u]], "#b9e2b2", 1.2 * u); }
            if (k >= 0 && k <= 1) { const mx = hx + (6 + 70 * k) * u, my = hy - (30 + 120 * k) * u + 8 * u * Math.sin(k * 30), fl = Math.abs(Math.sin(k * 60));
                for (const sd of [-1, 1]) p.ell(mx + sd * 7 * u, my, (5 + 4 * fl) * u, 6 * u, "#cbbfa8", 1.4 * u);
                p.ell(mx, my, 2.5 * u, 6 * u, "#8a7a62", 1.2 * u); }
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "mic") { // handheld news mic with a red "FN7" mic flag
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 10), R(0, -26)], "#2b2e36", 7 * u, 0, "round");
            const c = R(0, -40); p.ell(c[0], c[1], 10 * u, 10 * u, "#9aa3ad", 2.2 * u);
            p.stroke([R(-7, -42), R(7, -42)], 1.4 * u, "#5b6270"); p.stroke([R(-7, -37), R(7, -37)], 1.4 * u, "#5b6270");
            p.poly([R(-13, -30), R(13, -30), R(13, -14), R(-13, -14)], "#d63a3a", 1.8 * u);
            const t = R(0, -22), g = p.g; g.save(); g.translate(t[0], t[1]); g.rotate(A); g.fillStyle = "#ffffff"; g.font = `bold ${Math.round(11 * u)}px "Arial Black", Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("FN7", 0, 0.5 * u); g.restore();
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "tmic") { // toy karaoke mic (no text): pink handle, silver mesh ball
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 12), R(0, -26)], "#f06ea9", 8 * u, 2 * u, "round");
            p.band([R(0, -6), R(0, -10)], "#ffd84a", 8.4 * u, 0, "butt");
            const c = R(0, -38); p.ell(c[0], c[1], 12 * u, 12 * u, "#c9ccd2", 2.2 * u);
            p.stroke([R(-8, -40), R(8, -40)], 1.4 * u, "#8a919c"); p.stroke([R(-8, -35), R(8, -35)], 1.4 * u, "#8a919c"); p.stroke([R(0, -48), R(0, -28)], 1.4 * u, "#8a919c");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "phone") {
            p.poly(rrect(hx - 13 * u, hy - 44 * u, hx + 13 * u, hy + 4 * u, 4 * u), "#2c2f38", 2.4 * u);
            p.dot(hx - 6 * u, hy - 36 * u, 2.6 * u, "#555b66");
            p.dot(hx, hy, 5.5 * u);
            if (opts.grip) { // Dec 30: fingers wrapped round the phone's right edge + thumb on the left edge
                for (const dy of [-30, -22, -14]) p.ell(hx + 13 * u, hy + dy * u, 4.2 * u, 3.4 * u, skin, 1.6 * u);
                p.ell(hx - 13 * u, hy - 12 * u, 3.6 * u, 6.5 * u, skin, 1.6 * u); }
        } else if (prop === "remote") { // TV remote (Dec 29): long dark body held at its lower end, red power button + coloured keys; tilts with propAng; opts.press 0..1 = thumb on the big key, which lights up
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.poly([R(-7, 12), R(7, 12), R(8, -46), R(-8, -46)], "#2b2e36", 2.2 * u);
            const pw = R(0, -39); p.dot(pw[0], pw[1], 2.8 * u, "#e8483f");
            for (const [dx, dy, c] of [[-4, -30, "#9aa3ad"], [4, -30, "#9aa3ad"], [-4, -24, "#9aa3ad"], [4, -24, "#9aa3ad"]]) { const q = R(dx, dy); p.dot(q[0], q[1], 1.8 * u, c); }
            const pr = opts.press || 0, big = R(0, -14); p.dot(big[0], big[1], 4.2 * u, pr > 0.5 ? "#ffd84a" : "#4f8fd6");
            if (pr > 0.5) p.dot(big[0], big[1], 6.5 * u, "rgba(255,216,74,0.35)");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "cereal") {
            p.poly([[hx - 17 * u, hy - 66 * u], [hx + 17 * u, hy - 66 * u], [hx + 17 * u, hy + 6 * u], [hx - 17 * u, hy + 6 * u]], "#4f8fd6", 2.4 * u);
            p.poly([[hx - 17 * u, hy - 50 * u], [hx + 17 * u, hy - 50 * u], [hx + 17 * u, hy - 36 * u], [hx - 17 * u, hy - 36 * u]], "#ffd24a", 0);
            p.ell(hx, hy - 16 * u, 10 * u, 8 * u, "#ffffff", 1.6 * u);
            p.ell(hx - 4 * u, hy - 17 * u, 3 * u, 2.4 * u, "#f2c14e", 0); p.ell(hx + 4 * u, hy - 15 * u, 3 * u, 2.4 * u, "#f2c14e", 0);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "cerealz") {
            p.poly([[hx - 17 * u, hy - 66 * u], [hx + 17 * u, hy - 66 * u], [hx + 17 * u, hy + 6 * u], [hx - 17 * u, hy + 6 * u]], "#ffffff", 2.4 * u);
            p.poly([[hx - 17 * u, hy - 50 * u], [hx + 17 * u, hy - 50 * u], [hx + 17 * u, hy - 36 * u], [hx - 17 * u, hy - 36 * u]], "#e8483f", 0);
            p.ell(hx, hy - 16 * u, 10 * u, 8 * u, "#f2a02c", 1.6 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "pint" || prop === "pintq") {
            const c1 = prop === "pint" ? "#6b3e22" : "#ffffff", c2 = prop === "pint" ? "#f4f1ea" : "#4f8fd6";
            p.poly([[hx - 15 * u, hy - 34 * u], [hx + 15 * u, hy - 34 * u], [hx + 13 * u, hy + 6 * u], [hx - 13 * u, hy + 6 * u]], c1, 2.4 * u);
            p.poly([[hx - 14.5 * u, hy - 22 * u], [hx + 14.5 * u, hy - 22 * u], [hx + 14 * u, hy - 10 * u], [hx - 14 * u, hy - 10 * u]], c2, 0);
            p.ell(hx, hy - 35 * u, 16 * u, 4 * u, c2, 2 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "noodle") {
            p.poly([[hx - 16 * u, hy - 36 * u], [hx + 16 * u, hy - 36 * u], [hx + 12 * u, hy + 6 * u], [hx - 12 * u, hy + 6 * u]], "#ffffff", 2.4 * u);
            p.poly([[hx - 15 * u, hy - 24 * u], [hx + 15 * u, hy - 24 * u], [hx + 14 * u, hy - 12 * u], [hx - 14 * u, hy - 12 * u]], "#e8483f", 0);
            p.ell(hx, hy - 37 * u, 17 * u, 4 * u, "#f2c14e", 2 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "nugbox") {
            p.poly([[hx - 20 * u, hy - 50 * u], [hx + 20 * u, hy - 50 * u], [hx + 20 * u, hy + 6 * u], [hx - 20 * u, hy + 6 * u]], "#f2a02c", 2.4 * u);
            p.poly([[hx - 20 * u, hy - 38 * u], [hx + 20 * u, hy - 38 * u], [hx + 20 * u, hy - 26 * u], [hx - 20 * u, hy - 26 * u]], "#2a9d8f", 0);
            for (const [a2, b2] of [[-8, -12], [6, -14], [-1, -6]]) p.ell(hx + a2 * u, hy + b2 * u, 6 * u, 4.5 * u, "#e0a24a", 1.4 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "qchips") {
            p.poly([[hx - 18 * u, hy - 44 * u], [hx + 18 * u, hy - 44 * u], [hx + 20 * u, hy + 6 * u], [hx - 20 * u, hy + 6 * u]], "#c39be0", 2.4 * u);
            p.poly([[hx - 18.5 * u, hy - 32 * u], [hx + 18.5 * u, hy - 32 * u], [hx + 19 * u, hy - 22 * u], [hx - 19 * u, hy - 22 * u]], "#2a1630", 0);
            p.ell(hx, hy - 10 * u, 9 * u, 6 * u, "#f2c14e", 1.6 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "wglass") {
            // stemmed tasting glass held by the stem; rim at -44 u; tilts with propAng; opts.glassFill / glassLevel (0..1)
            const A = opts.propAng || 0, gs = opts.glassScale ?? 1, ca = Math.cos(A), sa = Math.sin(A), gp = opts.glassGrip || 0, R = (dx, dy0) => { const dy = dy0 + gp; return [hx + (dx * ca - dy * sa) * u * gs, hy + (dx * sa + dy * ca) * u * gs]; };
            const Q = (pts, c, w) => p.poly(pts.map(([a, b]) => R(a, b)), c, w);
            Q([[-9, 8], [9, 8], [9, 5], [-9, 5]], "#dfe8ee", 1.6 * u);
            Q([[-1.6, 5], [1.6, 5], [1.6, -20], [-1.6, -20]], "#dfe8ee", 1.4 * u);
            const bowl = [[-1.5, -20], [-9, -24], [-13, -32], [-13, -44], [13, -44], [13, -32], [9, -24], [1.5, -20]];
            Q(bowl, "#eef4f8", 2 * u);
            const lv = opts.glassLevel ?? 0.7;
            if (lv > 0.02) { const top = -24 - 18 * lv; Q([[-8.5, -24.5], [-12.4, -32], [-12.4, Math.min(-32, top)], [12.4, Math.min(-32, top)], [12.4, -32], [8.5, -24.5]], opts.glassFill || "#f3e3b8", 0); }
            const hl = R(-9, -40), hl2 = R(-9, -30); p.stroke([hl, hl2], 1.8 * u, "rgba(255,255,255,0.9)");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "noodfork") {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 4), R(2, -40)], "#c9ccd2", 3 * u, 1.2 * u, "round");
            for (const k of [-4, 0, 4]) p.stroke([R(2 + k, -40), R(2 + k, -50)], 1.6 * u, "#c9ccd2");
            for (const k of [-5, 0, 5]) { const t = R(2 + k, -48); p.stroke([t, [t[0] + k * 0.3 * u, t[1] + 20 * u]], 2.2 * u, "#f2c14e"); }
            p.dot(hx, hy, 5.5 * u);

        } else if (["cola","olipop","mwbar","bbar","nesq","fshake","cookie","qcookie","waffle","kwaffle","bar1","bar2","bar3","bar4","caramel","dud","brownie","pbrown","crisp","nchip","frap","ppcafe","clif","fbar","mgbar","pnbar","tnbar","pop1","puff1","olive1","candyk","david","granb","kindmax","larab","pretz1","pretzh","pretz3","fudge","fudgeh","gator"].includes(prop)) {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            const Q = (pts, c, w) => p.poly(pts.map(([a, b]) => R(a, b)), c, w);
            const C = { cola: ["#d63a3a", "#ffffff"], olipop: ["#3fb3a3", "#f6e7c8"], mwbar: ["#20243a", "#4f8fd6"], bbar: ["#f4ecd8", "#c0392b"], nesq: ["#ffd24a", "#7a4a2f"], fshake: ["#ffffff", "#2f6fb3"], bar1: ["#6b3e22", "#e8483f"], bar2: ["#2f6fb3", "#ffffff"], bar3: ["#e9c46a", "#7a4a2f"], bar4: ["#f4ecd8", "#56a85e"], frap: ["#6b3e22", "#f4ecd8"], ppcafe: ["#f4ecd8", "#7a4a2f"], clif: ["#3b3f52", "#e8833a"], fbar: ["#7cc36a", "#ffffff"], mgbar: ["#fff1d6", "#56a85e"], pnbar: ["#c98a4a", "#e8483f"], tnbar: ["#4f8fd6", "#f2c14e"], candyk: ["#6b3e22", "#e8483f"], david: ["#f4f1ea", "#1f2937"], granb: ["#e9d3a5", "#4f8fd6"], kindmax: ["#2a1630", "#f2a02c"], larab: ["#c98a4a", "#f4ecd8"], gator: ["#23232b", "#f26b1d"] }[prop] || ["#e0a24a", "#6b3e22"];
            if (prop === "cola" || prop === "olipop") {
                Q([[-10, -36], [10, -36], [10, 4], [-10, 4]], C[0], 2.4 * u);
                Q([[-10, -24], [10, -24], [10, -12], [-10, -12]], C[1], 0);
                Q([[-8, -40], [8, -40], [10, -36], [-10, -36]], "#c9ccd2", 1.8 * u);
            } else if (["mwbar","bbar","bar1","bar2","bar3","bar4","clif","fbar","mgbar","pnbar","tnbar","candyk","david","granb","kindmax","larab","gator"].includes(prop)) {
                const top = 4 - 48 * (opts.barLeft ?? 1);   // bitten bars get shorter from the top (hand end stays put)
                if (opts.peel) { // Dec 30: wrapper peeled back — the bar's top sticks out of the opened wrapper, flaps folded outward
                    const wt = Math.max(top + 10, -22);
                    Q([[-6, 4], [6, 4], [6, top], [-6, top]], "#6b3e22", 2.2 * u);
                    Q([[-7, 4], [7, 4], [7, wt], [-7, wt]], C[0], 2.2 * u);
                    if (wt < -12) Q([[-7, wt], [7, wt], [7, Math.min(-6, wt + 7)], [-7, Math.min(-6, wt + 7)]], C[1], 0);
                    Q([[-7, wt], [-13, wt - 7], [-10, wt - 10], [-3, wt]], C[0], 1.8 * u);
                    Q([[7, wt], [13, wt - 7], [10, wt - 10], [3, wt]], C[0], 1.8 * u);
                } else {
                Q([[-7, 4], [7, 4], [7, top], [-7, top]], C[0], 2.2 * u);
                if (top < -20) Q([[-7, Math.max(top, -28)], [7, Math.max(top, -28)], [7, -18], [-7, -18]], C[1], 0);
                }
                if ((opts.barLeft ?? 1) < 1) for (let i = 0; i < 3; i++) { const c = R(-5 + i * 5, top); p.ell(c[0], c[1], 2.6 * u, 2.2 * u, "#4a2a18", 0); }
                if (prop === "bbar") { const c = R(0, -40); p.ell(c[0], c[1], 5 * u, 3 * u, "#7a4a2f", 0); }
            } else if (prop === "nesq" || prop === "fshake" || prop === "frap" || prop === "ppcafe") {
                Q([[-11, -32], [11, -32], [11, 4], [-11, 4]], C[0], 2.4 * u);
                Q([[-6, -42], [6, -42], [11, -32], [-11, -32]], C[0], 2.2 * u);
                Q([[-11, -20], [11, -20], [11, -8], [-11, -8]], C[1], 0);
                Q([[-5, -48], [5, -48], [5, -42], [-5, -42]], prop === "nesq" ? "#7a4a2f" : prop === "frap" ? "#ffffff" : prop === "ppcafe" ? "#7a4a2f" : "#2f6fb3", 1.8 * u);
            } else if (prop === "waffle" || prop === "kwaffle") {
                const body = prop === "kwaffle" ? "#b9783f" : "#f2c14e", line = prop === "kwaffle" ? "#7a4a22" : "#c98a2c";
                // never-willpower: opts.barLeft shrinks the waffle from the top (bitten edge), opts.stack draws a second one behind, opts.syrup glazes it
                const left = Math.max(0, opts.barLeft ?? 1), top = -4 - 26 * left;
                const one = (ox, oy) => {
                    Q([[-12 + ox, top + oy], [12 + ox, top + oy], [12 + ox, -4 + oy], [-12 + ox, -4 + oy]], body, 2.2 * u);
                    for (const k of [-6, 0, 6]) if (top + oy < -6 + oy) p.band([R(k + ox, top + 1 + oy), R(k + ox, -5 + oy)], line, 1.6 * u, 0, "round");
                    for (const k of [-24, -17, -10]) if (k > top + 1) p.band([R(-11 + ox, k + oy), R(11 + ox, k + oy)], line, 1.6 * u, 0, "round");
                };
                if (left > 0.02) {
                    if (opts.stack) one(4, -3);
                    one(0, 0);
                    if (opts.syrup) { Q([[-12, top], [12, top], [12, top + 6], [6, top + 6], [5, top + 11], [3, top + 6], [-5, top + 6], [-6, top + 9], [-8, top + 6], [-12, top + 6]], "#b8641c", 1.2 * u); }
                    if (left < 1) for (let i = 0; i < 3; i++) { const c = R(-7 + i * 7, top); p.ell(c[0], c[1], 2.6 * u, 2.2 * u, line, 0); }
                }
            } else if (prop === "fudge" || prop === "fudgeh") { // fudge square (Dec 26): bitten half keeps the hand end
                const hh = prop === "fudge" ? 17 : 9;
                Q([[-9, -2 - hh], [9, -2 - hh], [9, -2], [-9, -2]], "#5a3420", 2 * u);
                Q([[-9, -2 - hh], [9, -2 - hh], [9, -hh + 2], [-9, -hh + 2]], "#7a4a2f", 0);
                if (prop === "fudgeh") for (const k of [-5, 0, 5]) { const c = R(k, -2 - hh); p.ell(c[0], c[1], 2.4 * u, 1.8 * u, "#3a2012", 0); }
            } else if (prop === "brownie" || prop === "pbrown") {
                const body = prop === "pbrown" ? "#8a5a36" : "#4a2a18", top = prop === "pbrown" ? "#5a3420" : "#6b3e22";
                Q([[-12, -26], [12, -26], [12, -2], [-12, -2]], body, 2.2 * u);
                Q([[-12, -26], [12, -26], [12, -20], [-12, -20]], top, 0);
                if (prop === "pbrown") { for (const k of [-15, -9]) p.band([R(-10, k), R(10, k - 2)], "#f4ecd8", 1.6 * u, 0, "round"); }
                else { for (const [a2, b2] of [[-5, -14], [4, -9], [-2, -7], [6, -17]]) { const c = R(a2, b2); p.ell(c[0], c[1], 1.8 * u, 1.4 * u, "#2a1610", 0); } }
            } else if (prop === "crisp") {
                Q([[-11, -24], [11, -24], [11, -2], [-11, -2]], "#e3b96a", 2 * u);
                for (const [a2, b2] of [[-5, -18], [3, -18], [-5, -9], [3, -9], [-1, -13.5]]) { const c = R(a2, b2); p.ell(c[0], c[1], 1.6 * u, 1.6 * u, "#b07a34", 0); }
            } else if (prop === "puff1") { const c = R(1, -12); p.poly([[c[0] - 13 * u, c[1] + 3 * u], [c[0] - 8 * u, c[1] - 6 * u], [c[0] + 2 * u, c[1] - 4 * u], [c[0] + 12 * u, c[1] - 7 * u], [c[0] + 14 * u, c[1] + 1 * u], [c[0] + 6 * u, c[1] + 6 * u], [c[0] - 4 * u, c[1] + 4 * u]], "#ff8a1a", 1.8 * u); p.ell(c[0] - 3 * u, c[1] - 1 * u, 2 * u, 1.4 * u, "#ffc25a", 0); p.ell(c[0] + 6 * u, c[1] + 1 * u, 1.6 * u, 1.2 * u, "#ffc25a", 0);
            } else if (prop === "pretz3") { // handful of three tiny twists (Dec 31, swim-pretzels)
                for (const [ox, oy, sc] of [[-6, -18, 0.62], [7, -16, 0.62], [0, -9, 0.66]]) { const c = R(1 + ox, oy), arc = (x, y, r, a0, a1) => { const pts = []; for (let i = 0; i <= 12; i++) { const a = a0 + (a1 - a0) * i / 12; pts.push([c[0] + (x + r * Math.cos(a)) * sc * u, c[1] + (y + r * Math.sin(a)) * sc * u]); } return pts; };
                  const L3 = [arc(0, 2, 12, 0.1 * Math.PI, 0.9 * Math.PI), arc(-6, -2, 6.5, 0, 2 * Math.PI), arc(6, -2, 6.5, 0, 2 * Math.PI)];
                  for (const L of L3) p.stroke(L, 6.4 * sc * u, "#2a1630"); for (const L of L3) p.stroke(L, 4.2 * sc * u, "#b5702f");
                  for (const [a2, b2] of [[-12.5, -2], [12.5, -3]]) p.ell(c[0] + a2 * sc * u, c[1] + b2 * sc * u, 1.1 * sc * u, 0.8 * sc * u, "#ffffff", 0); }
            } else if (prop === "pretz1" || prop === "pretzh") { const c = R(1, -14), half = prop === "pretzh";
                const arc = (x, y, r, a0, a1) => { const pts = []; for (let i = 0; i <= 14; i++) { const a = a0 + (a1 - a0) * i / 14; pts.push([c[0] + (x + r * Math.cos(a)) * u, c[1] + (y + r * Math.sin(a)) * u]); } return pts; };
                const knotLines = half ? [arc(0, 2, 12, 0.15 * Math.PI, 0.85 * Math.PI), arc(-6, -1, 6.5, 0.1 * Math.PI, 1.1 * Math.PI)] : [arc(0, 2, 12, 0.1 * Math.PI, 0.9 * Math.PI), arc(-6, -2, 6.5, 0, 2 * Math.PI), arc(6, -2, 6.5, 0, 2 * Math.PI)];
                for (const L of knotLines) p.stroke(L, 6.4 * u, "#2a1630");
                for (const L of knotLines) p.stroke(L, 4.2 * u, "#b5702f");
                if (half) for (const [a2, b2] of [[3, -6], [7, -4], [10, -1]]) p.ell(c[0] + a2 * u, c[1] + b2 * u, 2.4 * u, 2 * u, "#f6e7c8", 0);
                for (const [a2, b2] of [[-12.5, -2], [12.5, -3], [0, 14]]) if (!half || b2 > 0) p.ell(c[0] + a2 * u, c[1] + b2 * u, 1.1 * u, 0.8 * u, "#ffffff", 0);
            } else if (prop === "pop1") { const c = R(1, -11); for (const [a2, b2, r2] of [[-4, 0, 6], [4, -1, 6], [0, -5, 6.5], [0, 3, 5]]) p.ell(c[0] + a2 * u, c[1] + b2 * u, r2 * u, r2 * 0.9 * u, "#fff6dc", 1.6 * u); p.ell(c[0] + 1 * u, c[1] + 4 * u, 2.4 * u, 1.6 * u, "#f2c14e", 0);
        } else if (prop === "nchip") {
                const c = R(1, -12); p.ell(c[0], c[1], 11 * u, 8 * u, "#ff7a1a", 1.8 * u);
                for (const [a2, b2] of [[-4, -2], [3, 2], [0, -4]]) p.ell(c[0] + a2 * u, c[1] + b2 * u, 1.6 * u, 1.2 * u, "#ffb347", 0);
            } else if (prop === "olive1") { const c = R(1, -10); p.ell(c[0], c[1], 7 * u, 9 * u, "#3a2340", 1.8 * u); p.ell(c[0] - 2 * u, c[1] - 3 * u, 1.8 * u, 2.4 * u, "#7a5a8a", 0);
            } else if (prop === "caramel" || prop === "dud") {
                const c = R(1, -10); p.ell(c[0], c[1], 9 * u, 7 * u, prop === "dud" ? "#6b3e22" : "#d9a05a", 1.8 * u);
                if (prop === "caramel") { const d = R(-1, -12); p.ell(d[0], d[1], 1.6 * u, 1.2 * u, "#ffffff", 0); }
            } else if (prop === "cookie" || prop === "qcookie") {
                const c = R(2, -14); p.ell(c[0], c[1], 13 * u, 11 * u, prop === "qcookie" ? "#7a4a2f" : "#d9a05a", 2 * u);
                for (const [a2, b2] of [[-5, -4], [4, -7], [6, 3], [-2, 5], [0, -1]]) p.ell(c[0] + a2 * u, c[1] + b2 * u, 2.2 * u, 1.8 * u, prop === "qcookie" ? "#f4ecd8" : "#4a2a18", 0);
            }
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "taco" || prop === "burrito" || prop === "spat") { // Dec 31, taco-truck: small soft taco / big wrapped burrito (opts.barLeft 0..1, bitten end up) / griddle spatula
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            const Q = (pts, c, w) => p.poly(pts.map(([a, b]) => R(a, b)), c, w);
            const left = opts.barLeft ?? 1;
            if (prop === "taco") {
                const L = 10 + 46 * left, top = -2 - L, n = 14, shell = [];
                for (let i = 0; i <= n; i++) { const t = i / n, y = -2 - L * t, full = (y + 2) / -56; shell.push([-7 + 21 * Math.sqrt(Math.max(0, Math.sin(Math.PI * Math.min(1, full * 56 / 56))) ), y]); }
                const out = [[-8, -2], ...shell.map(([x, y]) => [x, y]), [-8, top]];
                Q(out, "#f2deb0", 2 * u);
                for (let i = 0; i < 6; i++) { const y = -6 - i * (L - 6) / 6; if (y < top + 3) break; Q([[-8, y + 2], [-13, y - 2], [-10, y - 6], [-7, y - 6]], i % 2 ? "#6fbf4a" : "#8a5530", 1.2 * u); }
                for (let i = 0; i < 4; i++) { const y = -10 - i * 12; if (y < top + 4) break; const c = R(-11, y); p.ell(c[0], c[1], 2.6 * u, 2.2 * u, "#d6332f", 0); }
                if (left < 0.99) { const c = R(-1, top + 1); p.ell(c[0], c[1], 7 * u, 3 * u, "#8a5530", 1.4 * u); }
                for (const k of [0.35, 0.7]) { const y = -2 - L * k; if (y > top + 3) Q([[2, y], [8, y - 1]], null, 1 * u); }
            } else if (prop === "burrito") {
                const L = 18 + 62 * left, top = -L, w = 13, O = -8; // body shifted up 8 so the hand grips just under the paper
                Q([[-w, 2], [w, 2], [w, top + 6], [w - 4, top], [-w + 4, top], [-w, top + 6]], "#f0d9a4", 2.2 * u);
                for (const k of [0.45, 0.75]) { const y = 2 + (top - 2) * k; p.stroke([R(-w + 3, y), R(w - 3, y - 6)], 1.2 * u, "#c9a466"); }
                if (left < 0.99) { const c = R(0, top + 2); p.ell(c[0], c[1], (w - 2) * u, 5 * u, "#f6f1e4", 1.4 * u); for (const [a2, b2, cl] of [[-6, 0, "#8a5530"], [3, -1, "#8a5530"], [8, 1, "#3a2a22"], [-1, 2, "#6fbf4a"], [-10, 1, "#d6332f"]]) { const q = R(a2, top + 2 + b2); p.ell(q[0], q[1], 2.8 * u, 1.8 * u, cl, 0); } }
                Q([[-w - 1.5, -5], [w + 1.5, -5], [w + 1.5, -30], [0, -36], [-w - 1.5, -28]], "#ffffff", 2 * u);
                p.stroke([R(-w, -20), R(w - 2, -24)], 1 * u, "#d0cec8");
            } else {
                Q([[-2.5, 10], [2.5, 10], [2.5, -26], [-2.5, -26]], "#3a2a22", 1.6 * u);
                Q([[-1.5, -26], [1.5, -26], [1.5, -34], [-1.5, -34]], "#9aa0a8", 1.2 * u);
                Q([[-12, -34], [12, -34], [13, -56], [-13, -56]], "#c9ccd2", 1.8 * u);
                for (const k of [-6, 0, 6]) p.stroke([R(k, -38), R(k, -52)], 1 * u, "#8a9098");
            }
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "ricec") { // plain rice cake (Dec 30, eat-a-ton): puffed disc held at its lower edge; opts.bites = bite notches taken from the top
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            const nb = opts.bites || 0, pts = [];
            for (let i = 0; i < 48; i++) { const t = (i / 48) * Math.PI * 2; let k = 1;
                for (let j = 0; j < nb; j++) { const tc = -Math.PI / 2 + (j - (nb - 1) / 2) * 0.55, d = Math.atan2(Math.sin(t - tc), Math.cos(t - tc)); if (Math.abs(d) < 0.42) k = Math.min(k, 1 - 0.32 * Math.cos(d / 0.42 * Math.PI / 2)); }
                pts.push(R(2 + 21 * k * Math.cos(t), -20 + 18 * k * Math.sin(t))); }
            p.poly(pts, "#f3e3c3", 2 * u);
            for (const [a2, b2] of [[-8, -18], [6, -24], [10, -14], [-3, -10], [-10, -26], [2, -20], [12, -22]]) { if (nb && b2 < -26 + 4 * nb) continue; const c = R(a2 + 2, b2); p.ell(c[0], c[1], 1.8 * u, 1.4 * u, "#d9b98a", 0); }
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "dchip") { // nacho tortilla chip (Dec 30): orange triangle with dusting, held at its lower edge; tilts with propAng
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.poly([R(-10, -2), R(12, -4), R(2, -24)], "#f08a2c", 1.8 * u);
            for (const [a, b] of [[-2, -9], [4, -13], [1, -6], [6, -7]]) { const c = R(a, b); p.dot(c[0], c[1], 1.3 * u, "#c0392b"); }
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "chip1") {
            p.ell(hx + 2 * u, hy - 12 * u, 9 * u, 7 * u, "#f2c14e", 1.8 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "nug1") {
            p.ell(hx + 2 * u, hy - 12 * u, 10 * u, 7 * u, "#e0a24a", 1.8 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "jerky") {
            p.poly([[hx - 4 * u, hy - 40 * u], [hx + 6 * u, hy - 40 * u], [hx + 9 * u, hy - 66 * u], [hx - 1 * u, hy - 68 * u]], "#8a4a2a", 2.2 * u);
            p.poly([[hx - 17 * u, hy - 44 * u], [hx + 17 * u, hy - 44 * u], [hx + 18 * u, hy + 8 * u], [hx - 18 * u, hy + 8 * u]], "#c0392b", 2.4 * u);
            p.poly([[hx - 17 * u, hy - 26 * u], [hx + 17 * u, hy - 26 * u], [hx + 17 * u, hy - 14 * u], [hx - 17 * u, hy - 14 * u]], "#f2c14e", 0);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "kaleb") {
            for (const [a2, b2, c2] of [[-8, -30, "#2f6f3a"], [6, -34, "#3f8f4f"], [-2, -42, "#56a85e"], [10, -22, "#2f6f3a"], [-10, -18, "#56a85e"]]) p.ell(hx + a2 * u, hy + b2 * u, 11 * u, 9 * u, c2, 1.6 * u);
            p.band([[hx, hy + 4 * u], [hx, hy - 14 * u]], "#9fd18a", 4 * u, 1.2 * u, "round");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "beanb") {
            p.poly([[hx - 15 * u, hy - 34 * u], [hx + 15 * u, hy - 34 * u], [hx + 16 * u, hy + 4 * u], [hx - 16 * u, hy + 4 * u]], "#c98a4a", 2.2 * u);
            for (const [a2, b2] of [[-6, -20], [4, -24], [-2, -12], [7, -14]]) p.ell(hx + a2 * u, hy + b2 * u, 4 * u, 3 * u, "#7a3b1f", 1 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "blueb") {
            p.poly([[hx - 16 * u, hy - 22 * u], [hx + 16 * u, hy - 22 * u], [hx + 16 * u, hy + 4 * u], [hx - 16 * u, hy + 4 * u]], "#e9f2f7", 2.2 * u);
            for (const [a2, b2] of [[-9, -14], [0, -15], [9, -14], [-5, -7], [5, -7]]) p.ell(hx + a2 * u, hy + b2 * u, 4.5 * u, 4.5 * u, "#3b4fa8", 1 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "popw" || prop === "popsk") {
            const c1 = prop === "popw" ? "#ffffff" : "#ffffff", c2 = prop === "popw" ? "#f2a02c" : "#2bb3a3";
            for (const [a2, b2] of [[-12, -46], [-3, -50], [7, -47], [14, -44], [-15, -41], [2, -43]]) p.ell(hx + a2 * u, hy + b2 * u, 6.5 * u, 5.5 * u, "#fff6d8", 1.4 * u);
            p.poly([[hx - 19 * u, hy - 42 * u], [hx + 19 * u, hy - 42 * u], [hx + 21 * u, hy + 6 * u], [hx - 21 * u, hy + 6 * u]], c1, 2.4 * u);
            p.poly([[hx - 19.5 * u, hy - 30 * u], [hx + 19.5 * u, hy - 30 * u], [hx + 20 * u, hy - 18 * u], [hx - 20 * u, hy - 18 * u]], c2, 0);
            p.ell(hx, hy - 6 * u, 8 * u, 6 * u, c2, 1.4 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "sardcr" || prop === "chkcr") {
            p.poly([[hx - 13 * u, hy - 14 * u], [hx + 13 * u, hy - 14 * u], [hx + 13 * u, hy + 2 * u], [hx - 13 * u, hy + 2 * u]], "#e9c46a", 2 * u);
            p.ell(hx, hy - 17 * u, 11 * u, 4 * u, prop === "chkcr" ? "#f0d2a8" : "#9fb4c7", 1.6 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "skpouch") {
            p.poly([[hx - 17 * u, hy - 40 * u], [hx + 17 * u, hy - 40 * u], [hx + 18 * u, hy + 4 * u], [hx - 18 * u, hy + 4 * u]], "#f2a02c", 2.4 * u);
            p.poly([[hx - 17.5 * u, hy - 30 * u], [hx + 17.5 * u, hy - 30 * u], [hx + 18 * u, hy - 20 * u], [hx - 18 * u, hy - 20 * u]], "#ffffff", 0);
            p.ell(hx, hy - 9 * u, 8 * u, 6 * u, "#c0392b", 1.4 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "pen") {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 6), R(0, -30)], "#2f6fb3", 4 * u, 1.2 * u, "round");
            p.band([R(0, 6), R(0, 12)], "#2a1630", 2 * u, 0, "round");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "wand") {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 8), R(0, -52)], "#1b1b22", 4.5 * u, 1.2 * u, "round");
            p.band([R(0, -44), R(0, -54)], "#ffffff", 4.5 * u, 1.2 * u, "round");
            p.band([R(0, 2), R(0, 10)], "#ffffff", 4.5 * u, 1.2 * u, "round");
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "flash") {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.poly([R(-5, 8), R(5, 8), R(5, -24), R(-5, -24)], "#2b2e36", 2 * u);
            p.poly([R(-8, -24), R(8, -24), R(8, -32), R(-8, -32)], "#4a4f5c", 2 * u);
            p.poly([R(-7, -32), R(7, -32), R(7, -34), R(-7, -34)], "#fff3b0", 1.2 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "chips" || prop === "bag2") {
            const c = prop === "chips" ? "#f2a02c" : "#7cc36a";
            p.poly([[hx - 18 * u, hy - 44 * u], [hx + 18 * u, hy - 44 * u], [hx + 20 * u, hy + 6 * u], [hx - 20 * u, hy + 6 * u]], c, 2.4 * u);
            p.ell(hx, hy - 20 * u, 10 * u, 8 * u, "#ffffff", 1.6 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "juice") {
            p.poly([[hx - 10 * u, hy - 36 * u], [hx + 10 * u, hy - 36 * u], [hx + 11 * u, hy + 4 * u], [hx - 11 * u, hy + 4 * u]], "#f7a23a", 2.4 * u);
            p.poly([[hx - 5 * u, hy - 46 * u], [hx + 5 * u, hy - 46 * u], [hx + 5 * u, hy - 36 * u], [hx - 5 * u, hy - 36 * u]], "#e8483f", 2 * u);
            p.ell(hx, hy - 16 * u, 6 * u, 6 * u, "#ffd24a", 1.4 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "bowl") {
            for (const [a2, b2, c2] of [[-10, -12, "#56a85e"], [2, -16, "#7cc36a"], [12, -11, "#3f8f4f"], [-3, -8, "#e8483f"]]) p.ell(hx + a2 * u, hy + b2 * u, 9 * u, 7 * u, c2, 1.6 * u);
            p.poly([[hx - 24 * u, hy - 8 * u], [hx + 24 * u, hy - 8 * u], [hx + 14 * u, hy + 8 * u], [hx - 14 * u, hy + 8 * u]], "#ffffff", 2.4 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "baklava") {
            p.poly([[hx, hy - 46 * u], [hx + 16 * u, hy - 24 * u], [hx, hy - 2 * u], [hx - 16 * u, hy - 24 * u]], "#d9a05a", 2.4 * u);
            p.poly([[hx, hy - 40 * u], [hx + 10 * u, hy - 26 * u], [hx, hy - 12 * u], [hx - 10 * u, hy - 26 * u]], "#e9b96a", 0);
            for (const [a2, b2] of [[-3, -28], [3, -22], [0, -34], [4, -30]]) p.ell(hx + a2 * u, hy + b2 * u, 2.4 * u, 2 * u, "#7cc36a", 0);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "spoon" || prop === "spoonv") {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 4), R(2, -40)], "#c9ccd2", 3 * u, 1.2 * u, "round");
            const b = R(2, -47), c = R(2, -48);
            p.ell(b[0], b[1], 8 * u, 6 * u, "#c9ccd2", 1.6 * u);
            if (opts.forkFood !== false) p.ell(c[0], c[1], 6 * u, 4 * u, opts.forkFoodColor || (prop === "spoon" ? "#7a4a2f" : "#f4ecd8"), 0);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "fork") {
            const A = opts.propAng || 0, ca = Math.cos(A), sa = Math.sin(A), R = (dx, dy) => [hx + (dx * ca - dy * sa) * u, hy + (dx * sa + dy * ca) * u];
            p.band([R(0, 4), R(2, -40)], "#c9ccd2", 3 * u, 1.2 * u, "round");
            for (const k of [-4, 0, 4]) p.stroke([R(2 + k, -40), R(2 + k, -50)], 1.6 * u, "#c9ccd2");
            if (opts.forkFood !== false) { const c = R(2, -50); p.ell(c[0], c[1], 7 * u, 5 * u, opts.forkFoodColor || "#7cc36a", 1.6 * u); }
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "magnifier") {
            p.band([[hx, hy + 6 * u], [hx + 6 * u, hy - 22 * u]], "#5a3b2a", 4.5 * u, 1.4 * u, "round");
            p.ell(hx + 9 * u, hy - 38 * u, 17 * u, 17 * u, "rgba(190,230,255,0.75)", 3.4 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "bar") {
            p.poly([[hx - 7 * u, hy + 4 * u], [hx + 7 * u, hy + 4 * u], [hx + 7 * u, hy - 44 * u], [hx - 7 * u, hy - 44 * u]], "#c0392b", 2.2 * u);
            p.poly([[hx - 7 * u, hy - 28 * u], [hx + 7 * u, hy - 28 * u], [hx + 7 * u, hy - 18 * u], [hx - 7 * u, hy - 18 * u]], "#ffd24a", 0);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "bagel") {
            p.ell(hx, hy - 16 * u, 20 * u, 16 * u, "#d9a05a", 2.4 * u);
            p.ell(hx, hy - 16 * u, 6 * u, 4.5 * u, "#ffffff", 2 * u);
            p.dot(hx, hy, 5.5 * u);
        } else if (prop === "cup") {
            p.poly([
                [
                    hx - 14 * u,
                    hy - 30 * u
                ],
                [
                    hx + 14 * u,
                    hy - 30 * u
                ],
                [
                    hx + 11 * u,
                    hy + 2 * u
                ],
                [
                    hx - 11 * u,
                    hy + 2 * u
                ]
            ], "#ffffff", 2.4 * u);
            p.poly([
                [
                    hx - 13 * u,
                    hy - 20 * u
                ],
                [
                    hx + 13 * u,
                    hy - 20 * u
                ],
                [
                    hx + 12.3 * u,
                    hy - 10 * u
                ],
                [
                    hx - 12.3 * u,
                    hy - 10 * u
                ]
            ], "#5fb3a6", 0);
            p.ell(hx, hy - 30 * u, 14 * u, 3.4 * u, "#f8f3e6", 2 * u);
            p.band([
                [
                    hx + 3 * u,
                    hy - 30 * u
                ],
                [
                    hx + 10 * u,
                    hy - 50 * u
                ]
            ], "#c9ccd2", 2.4 * u, 1.1 * u, "round");
            p.dot(hx, hy, 5.5 * u);
        } else if (Array.isArray(prop)) {
            const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
            const Rh = (pts)=>rotPts(pts, ang, hx, hy);
            p.band(Rh([
                [
                    hx,
                    hy + 12 * u
                ],
                [
                    hx,
                    hy - 44 * u
                ]
            ]), "#8a5a34", 5 * u, 1.5 * u, "round");
            p.poly(Rh([
                [
                    hx - 12 * u,
                    hy - 58 * u
                ],
                [
                    hx + 20 * u,
                    hy - 58 * u
                ],
                [
                    hx + 20 * u,
                    hy - 42 * u
                ],
                [
                    hx - 12 * u,
                    hy - 42 * u
                ]
            ]), "#7d848c", 2.2 * u);
            p.dot(hx, hy, 5.5 * u);
        }
    } };
    if (!opts.overHead) drawFrontArms();
    if (prop === "shako") {
        const [hx, hy] = arms[0].pts[2];
        p.poly([
            [
                hx - 14 * u,
                hy + 3 * u
            ],
            [
                hx + 14 * u,
                hy + 3 * u
            ],
            [
                hx + 16 * u,
                hy + 30 * u
            ],
            [
                hx - 16 * u,
                hy + 30 * u
            ]
        ], "#3a3d47", 2.2 * u);
        p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
        p.dot(hx, hy, 5.5 * u);
    }
    const Ah = A + headTilt, [cpx, cpy] = rotAbout([
        300,
        chin
    ], rad(A), [
        300,
        hipY
    ]);
    p.rot = Ah ? [
        rad(Ah),
        300,
        chin,
        cpx - 300,
        cpy - chin
    ] : null;
    hairBack(p, o, H, 300, hc, light, thick, ow, false);
    hatBehind(p, o, H, 300, hc, light, thick, ow, false);
    if (o.bun) { const bu = H.a / 50; p.ell(300 + 0.62 * H.a, hc + 0.78 * H.b, 17 * bu, 14 * bu, o.hair || "#3a2216", ow * 0.8); } // low bun behind the head (Dec 26)
    const hp = blobPts(300, hc, H);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
    p.inkRing(hp, ow, thick);
    hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
    hairFront(p, o, hp, H, 300, hc, light, thick, ow, facing, false);
    const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
    if (o.beard) { // Zeus beard (Dec 23): a full beard hanging under the mouth; the mouth stays drawn on top
        const bx = 300 + 7 * u * facing, by = hc + 26 * u, bpts = [];
        for (let i = 0; i <= 24; i++) { const a = Math.PI * (0.02 + 0.96 * i / 24), r = 1 + 0.06 * Math.sin(i * 1.7); bpts.push([bx + Math.cos(a) * 40 * u * r, by - 8 * u + Math.sin(a) * 44 * u * r]); }
        bpts.push([bx - 38 * u, by - 14 * u], [bx - 30 * u, by - 20 * u], [bx + 30 * u, by - 20 * u], [bx + 38 * u, by - 14 * u]);
        p.shadedFill(bpts, o.beard, mul(o.beard, SH_FELT), light, H.a, 0.35); p.poly(bpts, null, ow * 0.8);
        for (const k of [-18, 0, 18]) p.stroke([[bx + k * u, by + 8 * u], [bx + k * 1.1 * u, by + 26 * u]], 1.4 * u);
        p.ell(bx, by - 4 * u, 16 * u, 9 * u, skin, 0);
    }
    if (o.stubble) { const bx = 300 + 6 * u * facing, by = hc + 30 * u; // scruffy stubble along the jaw (drawn under the mouth)
        for (let i = 0; i < 26; i++) { const a = Math.PI * (0.08 + 0.84 * ((i * 0.618) % 1)), r = 0.8 + 0.2 * ((i * 0.37) % 1); p.dot(bx + Math.cos(a) * 34 * u * r, by - 6 * u + Math.sin(a) * 20 * u * r, 1.3 * u, o.stubble); } }
    if (o.sbeard) { // short full beard along the jaw (palmini, Dec 31); the mouth is drawn on top
        const bx = 300 + 6 * u * facing, by = hc + 22 * u, bp = [];
        for (let i = 0; i <= 20; i++) { const a = Math.PI * (-0.06 + 1.12 * i / 20), r = 1 + 0.05 * Math.sin(i * 2.3); bp.push([bx + Math.cos(a) * 41 * u * r, by + Math.sin(a) * 27 * u * r]); }
        bp.push([bx - 30 * u, by - 4 * u], [bx - 14 * u, by + 2 * u], [bx + 14 * u, by + 2 * u], [bx + 30 * u, by - 4 * u]);
        p.shadedFill(bp, o.sbeard, mul(o.sbeard, SH_FELT), light, H.a, 0.35); p.poly(bp, null, ow * 0.7);
        p.ell(bx, by + 4 * u, 13 * u, 6 * u, skin, 0);
    }
    faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout");
    if (o.wreath || o.diadem) { // laurel wreath / gold diadem around the hairline (Dec 23)
        let x0 = 1e9, x1 = -1e9, y0 = 1e9; for (const [x, y] of hp) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); }
        const rx = (x1 - x0) / 2 * 1.02, cxh = (x0 + x1) / 2, ry = (hc - y0) * 0.78, cy0 = hc - 2 * u;
        if (o.wreath) for (let i = 0; i <= 13; i++) { const a = Math.PI * (1.06 + 0.88 * i / 13), lx = cxh + Math.cos(a) * rx, ly = cy0 + Math.sin(a) * ry;
            p.ell(lx, ly, 9 * u, 4.6 * u, i % 2 ? '#6aa84f' : '#4f8f3f', 1.6 * u, 0, 360, (a * 180 / Math.PI) + 90 + (i % 2 ? 30 : -30)); }
        if (o.diadem) { const pts = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (1.18 + 0.64 * i / 12); pts.push([cxh + Math.cos(a) * rx, cy0 + Math.sin(a) * ry]); }
            const back = pts.map(([x, y]) => [x, y + 7 * u]).reverse(); const mid = pts[6];
            p.poly([...pts.slice(0, 6), [mid[0] - 9 * u, mid[1]], [mid[0], mid[1] - 18 * u], [mid[0] + 9 * u, mid[1]], ...pts.slice(7), ...back], '#e8b730', 1.6 * u);
            p.ell(mid[0], mid[1] - 4 * u, 4 * u, 4 * u, '#4f8fd6', 1.2 * u); }
    }
    if (o.headset) { // gaming headset (Dec 30, twelve-chips): band over the crown, ear cups, mic boom on the left
        const cx = 300 + 4 * u * facing, band = [];
        for (let i = 0; i <= 16; i++) { const a = Math.PI * (1 + i / 16); band.push([cx + Math.cos(a) * H.a * 1.04, hc - 6 * u + Math.sin(a) * H.b * 1.08]); }
        p.stroke(band, 9 * u, INK); p.stroke(band, 5.5 * u, '#2b2e36');
        for (const sd of [-1, 1]) { p.ell(cx + sd * H.a * 1.02, hc + 2 * u, 12 * u, 17 * u, o.headset, 2.6 * u); p.ell(cx + sd * H.a * 1.02, hc + 2 * u, 5 * u, 9 * u, '#2b2e36', 0); }
        p.stroke([[cx - H.a * 1.02, hc + 12 * u], [cx - H.a * 0.62, hc + H.b * 0.78]], 3.2 * u, '#2b2e36'); p.dot(cx - H.a * 0.6, hc + H.b * 0.8, 4 * u, o.headset);
    }
    if (o.goggles) { const gx = 300 + 7 * u * facing; // swim goggles (Dec 31): strap + two tinted lenses with a shine
        p.stroke([[gx - 1.05 * H.a, hc - 2 * u], [gx + 1.05 * H.a, hc - 2 * u]], 3.4 * u, o.gogStrap || "#2a1630");
        for (const sd of [-1, 1]) { p.ell(gx + sd * 13 * u, hc, 11.5 * u, 9.5 * u, o.goggles, 2.8 * u); p.ell(gx + sd * 13 * u - 4 * u, hc - 3 * u, 3 * u, 2 * u, "rgba(255,255,255,0.7)", 0); }
        p.stroke([[gx - 2 * u, hc], [gx + 2 * u, hc]], 2.8 * u); }
    if (o.sglasses) { const gx = 300 + 7 * u * facing, gy = hc - 0.52 * H.b; // safety glasses pushed up on the forehead (Jan 1, garage-mac)
        p.stroke([[gx - 1.02 * H.a, gy + 3 * u], [gx - 24 * u, gy]], 3 * u, INK); p.stroke([[gx + 24 * u, gy], [gx + 1.02 * H.a, gy + 3 * u]], 3 * u, INK);
        for (const sd of [-1, 1]) { const x0 = gx + sd * 13 * u; p.poly([[x0 - 12 * u, gy - 7 * u], [x0 + 12 * u, gy - 7 * u], [x0 + 11 * u, gy + 6 * u], [x0 - 11 * u, gy + 6 * u]], o.sglasses, 2.4 * u);
            p.stroke([[x0 - 6 * u, gy - 3 * u], [x0 - 1 * u, gy - 3 * u]], 2 * u, "rgba(255,255,255,0.85)"); }
        p.stroke([[gx - 2 * u, gy - 3 * u], [gx + 2 * u, gy - 3 * u]], 2.6 * u); }
    if (o.glasses) for (const sd of [
        -1,
        1
    ])p.ell(300 + 7 * u * facing + sd * 13 * u, hc, 11 * u, 9 * u, null, 2.6 * u);
    if (o.glasses) p.stroke([
        [
            300 + 7 * u * facing - 2 * u,
            hc
        ],
        [
            300 + 7 * u * facing + 2 * u,
            hc
        ]
    ], 2.6 * u);
    if (o.frost) {
        const mx = 300 + 8 * u * facing;
        p.ell(mx - 14 * u, hc + 24 * u, 9 * u, 5 * u, "#f48fb1", 1.4 * u, 0, 360, -15);
        p.ell(mx + 15 * u, hc + 13 * u, 6 * u, 4 * u, "#f48fb1", 1.4 * u, 0, 360, 20);
        p.ell(mx + 2 * u, hc + 34 * u, 5 * u, 3.5 * u, "#f48fb1", 1.4 * u);
    }
    p.rot = null;
    if (opts.overHead) drawFrontArms();
};
const ik = (hip, ank, l1, l2)=>{
    const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
    const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
    return [
        hip[0] + l1 * Math.cos(k),
        hip[1] + l1 * Math.sin(k)
    ];
};
const SWING_HIP = 733;
export const bodySide = (p, o, opts)=>{
    const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
    const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
    const H = {
        ...headBlob(seed, Bd.a, 1),
        asym: 0.12,
        rot: rad(3 + 3 * (rnd(seed, 7) - 0.5))
    };
    const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
    const thick = thickAngle(light), ow = 5 * u;
    const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
    const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
    const legs = [];
    let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
    if (mode === "march") {
        const S = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
        const st = (ph)=>{
            const c = ((phase + ph) % 1 + 1) % 1;
            if (c < 0.5) {
                const s = c / 0.5;
                return {
                    x: S / 2 - S * s,
                    h: 0,
                    stance: true,
                    s
                };
            }
            const s = (c - 0.5) / 0.5;
            return {
                x: -S / 2 + S * s - S / Math.PI * Math.sin(2 * Math.PI * s),
                h: liftH * Math.sin(Math.PI * s),
                stance: false,
                s
            };
        };
        const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
        const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
        hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
        for (const [L, near] of [
            [
                fL,
                false
            ],
            [
                nL,
                true
            ]
        ])legs.push({
            ank: [
                300 + L.x,
                ankY - L.h
            ],
            pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)),
            near
        });
        lean = 4 + 3 * Math.cos(2 * two * phase);
        nearFwd = nL.x / (S / 2);
    } else if (mode === "glide") { // skating glide (bagel-thin): knees bent, one blade pushed back, body leaning forward; opts.stride2 -1..1 swaps legs smoothly
        hipY = ankY - 0.86 * legLen; const k2 = opts.stride2 || 0;
        legs.push({ ank: [300 + (0.12 - 0.42 * Math.max(0, k2)) * legLen, ankY - 6 * u * Math.max(0, k2)], pitch: rad(-6) * Math.max(0, k2), near: false },
            { ank: [300 + (0.12 - 0.42 * Math.max(0, -k2)) * legLen, ankY - 6 * u * Math.max(0, -k2)], pitch: rad(-6) * Math.max(0, -k2), near: true });
        lean = opts.lean ?? 17;
    } else if (mode === "push") {
        hipY = ankY - 0.87 * legLen;
        legs.push({
            ank: [
                300 - 0.5 * legLen,
                ankY
            ],
            pitch: rad(-8),
            near: false
        }, {
            ank: [
                300 + 0.32 * legLen,
                ankY
            ],
            pitch: 0,
            near: true
        });
        lean = 14 * pose;
    } else if (mode === "swing") {
        hipY = SWING_HIP;
        const a = rad(60 * pose);
        for (const [dx, near] of [
            [
                -6,
                false
            ],
            [
                0,
                true
            ]
        ]){
            const knee = [
                300 + l1 * 0.98 + dx * u,
                hipY + 6 * u
            ];
            legs.push({
                ank: [
                    knee[0] + l2 * Math.sin(a),
                    knee[1] + l2 * Math.cos(a)
                ],
                pitch: -a * 0.5,
                near
            });
        }
    } else {
        legs.push({
            ank: [
                300 - 4 * u,
                ankY
            ],
            pitch: 0,
            near: false
        }, {
            ank: [
                300 + 4 * u,
                ankY
            ],
            pitch: 0,
            near: true
        });
    }
    const torsoBot = hipY + 0.12 * HH - (opts.breath || 0) * 0.006 * (1 + Bd.torso + Bd.legs) * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip = [
        300,
        hipY
    ];
    p.rot = null;
    for (const L of legs){
        const knee = mode === "swing" ? [
            300 + l1 * 0.98 + (L.near ? 0 : -6 * u),
            hipY + 6 * u
        ] : ik(hip, L.ank, l1, l2);
        const hp0 = [
            300 + (L.near ? 0 : -5 * u),
            hipY
        ];
        p.stroke([
            hp0,
            knee,
            L.ank
        ], 5.8 * u, L.near ? nearCol : farCol);
        const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
        footStroke(p, [
            L.ank[0] - 3 * u * c,
            L.ank[1] - 3 * u * s
        ], [
            L.ank[0] + 13 * u * c,
            L.ank[1] + 13 * u * s + 0.5 * u
        ], 7.5 * u, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
        if (o.skates) skateBlade(p, [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s], [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u], u);
    }
    p.rot = lean ? [
        rad(lean),
        300,
        hipY
    ] : null;
    const T = {
        a: (o.build === "stout" ? 0.36 : 0.31) * W,
        b: 0.5 * (torsoBot - (chin - 0.25 * HH)),
        nTop: 2.2,
        nBot: 2.5,
        egg: 0.1,
        asym: 0.06,
        rot: 0,
        noise: 0.006,
        seed: seed + 7
    };
    const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
    const armCol = mix(o.jacket, INK, 0.5), farArm = mix(o.jacket, INK, 0.68);
    const S = [
        tcx + 0.05 * T.a,
        chin + 0.14 * HH
    ], aLen = 0.95 * HH;
    const swingArm = (ang)=>{
        const e = [
            S[0] + Math.sin(ang) * aLen * 0.5,
            S[1] + Math.cos(ang) * aLen * 0.5
        ], a2 = ang + rad(16) * Math.sign(ang || 1);
        return [
            S,
            e,
            [
                e[0] + Math.sin(a2) * aLen * 0.5,
                e[1] + Math.cos(a2) * aLen * 0.5
            ]
        ];
    };
    const rifle = !!o.rifle && (mode === "march" || mode === "stand");
    const B0 = [
        tcx + 0.72 * T.a,
        chin + 0.58 * HH
    ], B1 = [
        tcx - 0.95 * T.a - 22 * u,
        crown - 0.4 * HH
    ];
    let near, far;
    if (mode === "swing") {
        near = [
            S,
            [
                S[0] + 12 * u,
                S[1] - 0.16 * HH
            ],
            [
                300 + 6 * u,
                chin - 0.3 * HH
            ]
        ];
        far = [
            S,
            [
                S[0] + 8 * u,
                S[1] - 0.18 * HH
            ],
            [
                300 + 2 * u,
                chin - 0.36 * HH
            ]
        ];
    } else if (mode === "glide") {
        const hN = [S[0] + 0.32 * HH, S[1] + 0.6 * HH], hF = [S[0] + 0.12 * HH, S[1] + 0.46 * HH];
        near = [S, [S[0] + 0.02 * HH, S[1] + 0.36 * HH], hN];
        far = [S, [S[0] - 0.04 * HH, S[1] + 0.3 * HH], hF];
        if (opts.stick !== false) { // stick from the top hand through the low hand to a blade on the ice ahead (drawn in the leaned frame)
            const th = -rad(lean), un = (q)=>[300 + (q[0] - 300) * Math.cos(th) - (q[1] - hipY) * Math.sin(th), hipY + (q[0] - 300) * Math.sin(th) + (q[1] - hipY) * Math.cos(th)];
            const g = un([300 + 0.95 * HH, sole - 3 * u]), dx = g[0] - hF[0], dy = g[1] - hF[1], L = Math.hypot(dx, dy), e0 = [hF[0] - dx / L * 10 * u, hF[1] - dy / L * 10 * u];
            far.stick = { e0, g, bl: un([300 + 0.95 * HH + 26 * u, sole - 2 * u]) };
        }
    } else if (mode === "push") {
        const reach = 0.55 * HH + 0.45 * HH * pose;
        let hN = [
            S[0] + reach,
            S[1] + 0.06 * HH
        ];
        if (opts.hand) {
            const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
            const tg = [
                300 + dx * Math.cos(th) - dy * Math.sin(th),
                hipY + dx * Math.sin(th) + dy * Math.cos(th)
            ];
            hN = [
                hN[0] + (tg[0] - hN[0]) * pose,
                hN[1] + (tg[1] - hN[1]) * pose
            ];
        }
        near = [
            S,
            [
                (S[0] + hN[0]) / 2,
                (S[1] + hN[1]) / 2 + 0.06 * HH
            ],
            hN
        ];
        far = [
            S,
            [
                (S[0] + hN[0]) / 2 - 4 * u,
                (S[1] + hN[1]) / 2 - 0.02 * HH
            ],
            [
                hN[0] - 6 * u,
                hN[1] - 0.08 * HH
            ]
        ];
    } else if (rifle) {
        near = [
            S,
            [
                S[0] - 4 * u,
                S[1] + 0.42 * HH
            ],
            B0
        ];
        far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0);
    } else {
        near = swingArm(rad(-30) * nearFwd);
        far = mode === "march" ? swingArm(rad(30) * nearFwd) : null;
    }
    if (far) {
        p.stroke(curve(far[0], far[1], far[2]), 5.2 * u, farArm);
        p.dot(far[2][0], far[2][1], 5.5 * u);
    }
    p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.clip(tp, ()=>{
        if (o.belt) p.band([
            [
                tcx - 0.65 * T.a,
                chin - 0.05 * HH
            ],
            [
                tcx + 0.75 * T.a,
                torsoBot - 0.1 * HH
            ]
        ], o.belt, 5.5 * u, 1.8 * u);
        if (o.sash) p.band([
            [
                tcx - 1.3 * T.a,
                torsoBot - 0.32 * HH
            ],
            [
                tcx + 1.3 * T.a,
                torsoBot - 0.32 * HH
            ]
        ], o.sash, 0.13 * HH, 1.8 * u);
        if (o.jersey) { for (const [yy, ww] of [[torsoBot - 0.22 * HH, 0.1 * HH], [torsoBot - 0.36 * HH, 0.045 * HH]]) p.band([[tcx - 2 * T.a, yy], [tcx + 2 * T.a, yy]], o.jersey, ww, 0);
            p.band([[tcx - 2 * T.a, chin + 0.03 * HH], [tcx + 2 * T.a, chin + 0.03 * HH]], o.jersey, 0.07 * HH, 0); }
        if (!o.dress && !o.jersey) for(let i = 0; i < 3; i++){
            const y = chin + 0.16 * HH + i * 0.24 * HH;
            p.dot(tcx + 0.8 * T.a, y, 3 * u, INK);
            p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
        }
    });
    p.inkRing(tp, ow, thick);
    if (rifle) {
        p.band([
            B0,
            B1
        ], "#7a4b2a", 5 * u, 1.5 * u, "round");
        p.band([
            lerp2(B0, B1, 0.6),
            B1
        ], "#8d949c", 2.4 * u, 1.2 * u, "round");
    }
    if (far && far.stick) { const K = far.stick; p.band([K.e0, K.g], "#2a1630", 4.2 * u, 1.6 * u, "round"); p.band([K.g, K.bl], "#2a1630", 5.5 * u, 1.6 * u, "round"); p.band([K.e0, lerp2(K.e0, K.g, 0.12)], "#f2f0ea", 4.2 * u, 0); }
    p.stroke(curve(near[0], near[1], near[2]), 5.2 * u, armCol);
    p.dot(near[2][0], near[2][1], 5.5 * u);
    if (o.gloves) { for (const hh of [near[2], far ? far[2] : null]) if (hh) { p.dot(hh[0], hh[1], 9.5 * u); p.dot(hh[0], hh[1], 7.2 * u, o.gloves); } }
    const hx = 300 + 4 * u;
    hairBack(p, o, H, hx, hc, light, thick, ow, true);
    hatBehind(p, o, H, hx, hc, light, thick, ow, true);
    const hp = blobPts(hx, hc, H);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
    p.inkRing(hp, ow, thick);
    hatOn(p, o, hp, H, hx, hc, light, seed, 1, true);
    hairFront(p, o, hp, H, hx, hc, light, thick, ow, 1, true);
    const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
    faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout");
    p.rot = null;
};
export const swingKid = (p, o, kick, expr, light = DEF_LIGHT, blink = 0)=>{
    const rope = 1830, k = 1.1, HH = 2 * headBlob(5, BUILD[o.build ?? "adult"].a, 1).b;
    const seat = rope + 18, x0 = 150, x1 = 550;
    p.line([
        [
            350,
            20
        ],
        [
            x0 + 16,
            seat + 4
        ]
    ], "#a07a4c", 10);
    p.poly(rrect(x0, seat, x1, seat + 36, 10), "#b5653f", 9);
    const g = p.g;
    g.save();
    g.translate(350 - 300 * k, rope + 18 - (SWING_HIP + 0.12 * HH) * k);
    g.scale(k, k);
    bodySide(new Pen(g), o, {
        expr,
        mode: "swing",
        pose: kick,
        light,
        seed: 5,
        blink
    });
    g.restore();
    p.line([
        [
            350,
            20
        ],
        [
            x1 - 16,
            seat + 4
        ]
    ], "#a07a4c", 10);
};
export const fxNote = (p, kind, col = "#1f2a44")=>{
    p.ell(70, 200, 46, 34, col, 8, 0, 360, -20);
    p.stroke([
        [
            110,
            190
        ],
        [
            110,
            40
        ]
    ], 14);
    if (kind === 0) p.poly([
        [
            110,
            40
        ],
        [
            170,
            70
        ],
        [
            170,
            110
        ],
        [
            110,
            82
        ]
    ], col, 8);
    else {
        p.ell(150, 170, 40, 30, col, 8, 0, 360, -20);
        p.stroke([
            [
                186,
                160
            ],
            [
                186,
                20
            ]
        ], 14);
        p.poly([
            [
                110,
                40
            ],
            [
                186,
                20
            ],
            [
                186,
                50
            ],
            [
                110,
                70
            ]
        ], col, 8);
    }
};
export const fxBurst = (p, t, col = "#fff3b0", rays = 10, r0 = 40, r1 = 230)=>{
    const c = 250, e = 1 - (1 - t) ** 3;
    for(let i = 0; i < rays; i++){
        const a = rad(i * 360 / rays + 7 * (i % 2)), ra = r0 + (r1 - r0) * e * (0.75 + 0.25 * (i % 2));
        p.poly([
            [
                c + r0 * 0.5 * Math.cos(a + 0.18),
                c + r0 * 0.5 * Math.sin(a + 0.18)
            ],
            [
                c + ra * Math.cos(a),
                c + ra * Math.sin(a)
            ],
            [
                c + r0 * 0.5 * Math.cos(a - 0.18),
                c + r0 * 0.5 * Math.sin(a - 0.18)
            ]
        ], col, Math.max(3, 8 * (1 - t)));
    }
    if (t < 0.5) p.ell(c, c, r0 * (1.4 - t), r0 * (1.4 - t), WHITE, 8);
};
export const fxSplash = (p, t)=>{
    const c = 400, size = 800, rise = Math.sin(Math.min(1, t * 1.3) * Math.PI);
    const blue = "#bfe8ff", deep = "#6cc0f0";
    if (rise > 0.02) {
        const pts = [];
        for(let i = 0; i < 19; i++){
            const h = (i % 2 ? 260 : 130) * rise * (0.7 + 0.3 * Math.sin(i * 1.7));
            pts.push([
                c - 330 + 660 * i / 18,
                size - 120 - h
            ]);
        }
        p.poly([
            ...pts,
            [
                c + 330,
                size - 90
            ],
            [
                c - 330,
                size - 90
            ]
        ], blue, 10);
        p.ell(c, size - 100, 360, 46, deep, 10);
    }
    for(let i = 0; i < 8; i++){
        const a = rad(200 + i * 18), d = 120 + 380 * t, y = size - 160 + d * Math.sin(a) + 520 * t * t, r = 26 * (1 - t) + 6;
        if (t > 0.08 && y < size - 40) p.ell(c + d * Math.cos(a), y, r, r * 1.25, blue, 7);
    }
};
export const fxPuff = (p, t)=>{
    for(let i = 0; i < 5; i++){
        const a = rad(160 + i * 55), d = 40 + 70 * t, r = (34 + 20 * (i % 2)) * (1 - 0.6 * t);
        p.ell(150 + d * Math.cos(a), 180 + d * 0.45 * Math.sin(a), r, r * 0.8, `rgba(238,225,205,${(1 - t).toFixed(3)})`, 0);
    }
};
export const fxStars = (p, t)=>{
    for(let i = 0; i < 4; i++){
        const a = t * Math.PI * 2 + i * Math.PI / 2, x = 210 + 150 * Math.cos(a), y = 110 + 40 * Math.sin(a), pts = [];
        for(let k = 0; k < 10; k++){
            const r = k % 2 ? 14 : 34, b = rad(k * 36 - 90);
            pts.push([
                x + r * Math.cos(b),
                y + r * Math.sin(b)
            ]);
        }
        p.poly(pts, "#ffd84a", 6);
    }
};
export const fxCreak = (p, t)=>{
    const j = 6 * Math.sin(t * 40);
    for (const a of [
        -30,
        0,
        30
    ]){
        const b = rad(a - 90);
        p.stroke([
            [
                150 + 70 * Math.cos(b) + j,
                230 + 70 * Math.sin(b)
            ],
            [
                150 + 100 * Math.cos(b) + 10 + j,
                230 + 100 * Math.sin(b)
            ],
            [
                150 + 130 * Math.cos(b) + j,
                230 + 130 * Math.sin(b)
            ]
        ], 10);
    }
};
export const fxRing = (p, t)=>{
    const g = p.g;
    for(let k = 0; k < 3; k++){
        const u = t - k * 0.22;
        if (u <= 0 || u >= 1) continue;
        g.beginPath();
        g.ellipse(300, 300, 60 + 230 * u, 60 + 230 * u, 0, 0, Math.PI * 2);
        g.strokeStyle = k === 0 ? "#f6fcff" : "#cfe8fa";
        g.lineWidth = 9 * (1 - u) + 3;
        g.stroke();
    }
};
export const fxSign = (p)=>{
    const g = p.g, RED = "#d42f2f";
    p.poly(rrect(14, 14, 686, 506, 40), "#f6ecd2", 0);
    p.poly(rrect(14, 14, 686, 506, 40), null, 14);
    p.poly(rrect(70, 352, 630, 384, 8), "#8a5a3a", 9);
    g.beginPath();
    g.moveTo(112, 470);
    g.quadraticCurveTo(350, 300, 588, 470);
    g.strokeStyle = INK;
    g.lineWidth = 16;
    g.lineCap = "round";
    g.stroke();
    for (const x of [
        88,
        612
    ])p.poly(rrect(x - 16, 384, x + 16, 470, 4), "#8a5a3a", 9);
    for (const x of [
        150,
        278,
        406,
        534
    ]){
        p.poly(rrect(x - 30, 150, x + 30, 214, 14), "#357650", 9);
        p.stroke([
            [
                x - 8,
                210
            ],
            [
                x + 34,
                262
            ],
            [
                x + 46,
                338
            ]
        ], 15, INK);
        p.stroke([
            [
                x + 6,
                210
            ],
            [
                x - 12,
                274
            ],
            [
                x - 36,
                336
            ]
        ], 15, INK);
        p.poly(rrect(x + 30, 330, x + 74, 350, 9), INK, 0);
        p.poly(rrect(x - 52, 328, x - 8, 348, 9), INK, 0);
    }
    for (const [a, b] of [
        [
            [
                96,
                70
            ],
            [
                604,
                452
            ]
        ],
        [
            [
                604,
                70
            ],
            [
                96,
                452
            ]
        ]
    ]){
        p.stroke([
            a,
            b
        ], 58, "#ffffff");
        p.stroke([
            a,
            b
        ], 42, RED);
    }
};
export const fxCloud = (p, seed)=>{
    const blobs = [
        [
            150,
            190,
            80
        ],
        [
            250,
            150,
            105
        ],
        [
            360,
            160,
            95
        ],
        [
            450,
            195,
            70
        ],
        [
            300,
            210,
            90
        ]
    ];
    for (const [x, y, r] of blobs)p.ell(x + seed * 37 % 20 - 10, y, r, r * 0.8, "#ffffff", 0);
    p.ell(300, 235, 230, 40, "#ffffff", 0);
};
export const fxShadow = (p, col)=>{
    const g = p.g;
    g.fillStyle = WHITE;
    g.fillRect(0, 0, 128, 256);
    g.save();
    g.filter = "blur(9px)";
    const lg = g.createLinearGradient(0, 205, 0, 22);
    lg.addColorStop(0, mix(col, WHITE, 0.08));
    lg.addColorStop(0.55, mix(col, WHITE, 0.3));
    lg.addColorStop(1, mix(col, WHITE, 0.85));
    g.fillStyle = lg;
    g.beginPath();
    g.moveTo(40, 205);
    g.bezierCurveTo(36, 120, 46, 50, 64, 30);
    g.bezierCurveTo(82, 50, 92, 120, 88, 205);
    g.closePath();
    g.fill();
    g.fillStyle = col;
    g.beginPath();
    g.ellipse(64, 205, 30, 17, 0, 0, Math.PI * 2);
    g.fill();
    g.restore();
};
export const fxContact = (p, col)=>{
    const g = p.g;
    g.fillStyle = WHITE;
    g.fillRect(0, 0, 128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [r, k] of [
        [
            0,
            0
        ],
        [
            0.32,
            0.02
        ],
        [
            0.5,
            0.22
        ],
        [
            0.66,
            0.58
        ],
        [
            0.82,
            0.88
        ],
        [
            1,
            1
        ]
    ])gr.addColorStop(r, mix(col, WHITE, k));
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
};
export const fxPlank = (p)=>{
    p.poly(rrect(14, 30, 306, 78, 10), "#a8744a", 9);
    p.line([
        [
            40,
            46
        ],
        [
            150,
            44
        ],
        [
            270,
            50
        ]
    ], "#7d5234", 4);
    p.line([
        [
            60,
            62
        ],
        [
            200,
            64
        ],
        [
            284,
            60
        ]
    ], "#7d5234", 4);
    p.dot(36, 54, 5, INK);
    p.dot(284, 54, 5, INK);
};
export const fxDrum = (p)=>{
    p.poly(rrect(40, 70, 220, 190, 16), "#f1ece0", 9);
    p.poly(rrect(32, 58, 228, 86, 12), "#c9373a", 8);
    p.poly(rrect(32, 176, 228, 204, 12), "#c9373a", 8);
    p.line([
        [
            52,
            88
        ],
        [
            82,
            172
        ],
        [
            112,
            88
        ],
        [
            142,
            172
        ],
        [
            172,
            88
        ],
        [
            202,
            172
        ]
    ], INK, 6);
    p.ell(130, 58, 98, 18, "#f7f3ea", 8);
};
export const fxBlob = (p, col)=>{
    const g = p.g;
    g.fillStyle = WHITE;
    g.fillRect(0, 0, 128, 128);
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [r, k] of [
        [
            0,
            0
        ],
        [
            0.5,
            0.04
        ],
        [
            0.64,
            0.18
        ],
        [
            0.76,
            0.42
        ],
        [
            0.87,
            0.72
        ],
        [
            0.95,
            0.92
        ],
        [
            1,
            1
        ]
    ])gr.addColorStop(r, mix(col, WHITE, k));
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
};
