// The textbook's recurring characters, drawn the same way in every lesson.
// Each takes the usual person() options (pose, face, props…) to override.
import { person } from "./kit.mjs";

const adult = (base) => (o = {}) => person({ kind: "adult", ...base, ...o });
const kid = (base) => (o = {}) => person({ kind: "kid", ...base, ...o });

// Overseas setting
export const wangyifei = adult({ hair: "long", hairColor: "#2E1F18", shirt: "#F28C8C", skirt: "#3D4B7A", shoes: "#3D4B7A" }); // teacher
export const xiaoyu = adult({ hair: "xiaoyu", hairColor: "#5A3828", shirt: "#FFFFFF", collar: "#DCEBFF", text: "HSK", pants: "#2D3142", shoes: "#2D3142" }); // AI assistant
export const baijiayue = adult({ hair: "long", hairColor: "#E2B66B", shirt: "#7C5CFF", skirt: "#2D3142", shoes: "#2D3142" }); // French student
export const annie = adult({ hair: "long", hairColor: "#9A5B32", shirt: "#22A565", pants: "#3D4B7A" }); // Canadian student
export const chentianzhong = adult({ hair: "short", hairColor: "#1F1A17", shirt: "#F2781F", pants: "#3D3A4B" }); // Thai student
export const liwen = adult({ hair: "short", hairColor: "#2B211C", shirt: "#2FA4E7", pants: "#2D3142" }); // student from Beijing, medicine

// Domestic setting (the Liu family and colleagues)
export const wangyixue = adult({ hair: "bob", hairColor: "#2B1E18", shirt: "#E5484D", skirt: "#2D3142", shoes: "#2D3142" }); // office worker
export const liuming = adult({ hair: "short", hairColor: "#2B211C", glasses: true, shirt: "#5B7DB1", pants: "#3D3A4B" }); // doctor, Wang Yixue's husband
export const liuxiaoxue = kid({ hair: "pigtails", shirt: "#FF8FB1", skirt: "#7C5CFF" }); // daughter, 12
export const liuxiaoming = kid({ hair: "short", shirt: "#FFC53D", pants: "#2FA4E7" }); // son, 5 — draw a little smaller
export const yangtongle = adult({ hair: "short", hairColor: "#3B2A22", shirt: "#14B8A6", pants: "#3D4B7A" }); // colleague from Shanghai

// Generic extras
export const elder = adult({ hair: "elder", glasses: true, beard: true, brows: "#E6E6E6", shirt: "#8E6FBF", pants: "#4A4752" });
export const boy = kid({ hair: "short", shirt: "#2FA4E7", pants: "#3D4B7A" });
export const boy2 = kid({ hair: "short", hairColor: "#5A3B2A", shirt: "#F2781F", pants: "#4A5568" });
export const girl = kid({ hair: "pigtails", shirt: "#FF8FB1", skirt: "#7C5CFF" });
export const girl2 = kid({ hair: "bun", shirt: "#FFC53D", skirt: "#E5484D" });
export const girl3 = kid({ hair: "bob", shirt: "#22A565", skirt: "#3D4B7A" });
export const doctorCoat = { shirt: "#FFFFFF", collar: "#9FD3F5" };
