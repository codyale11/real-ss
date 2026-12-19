import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}','./components/**/*.{ts,tsx}'],
theme:{extend:{colors:{carbon:'#1C1B19',warm:'#FAF7F2',sand:'#E8DFD0',gold:'#B8975A'},
fontFamily:{serif:['var(--font-playfair)','serif'],sans:['var(--font-inter)','sans-serif']}}},plugins:[]} satisfies Config;
