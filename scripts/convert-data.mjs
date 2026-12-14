import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import OpenCC from "opencc-js";

const root = process.cwd();
const input = resolve(root, "data/wuying-lines.original.json");
const output = resolve(root, "public/data/hexagrams.json");
const source = JSON.parse(await readFile(input, "utf8"));
const convert = OpenCC.Converter({ from: "tw", to: "cn" });
function deep(value) {
  if (typeof value === "string") return convert(value);
  if (Array.isArray(value)) return value.map(deep);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,deep(v)]));
  return value;
}
const simplified = deep(source);
await mkdir(dirname(output), { recursive:true });
await writeFile(output, JSON.stringify(simplified, null, 2) + "\n", "utf8");
await writeFile(resolve(root, "public/data/hexagrams-traditional.json"), JSON.stringify(source, null, 2) + "\n", "utf8");
console.log("易数：已生成简体中文经文数据。卦数 "+simplified.hexagrams.length+"，爻辞 "+simplified.hexagrams.reduce((n,x)=>n+x.lines.length,0)+" 条。");