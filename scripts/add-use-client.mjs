import fs from "fs";
import path from "path";

const root = "src";
const needClient = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (/\.(tsx|ts)$/.test(name)) {
      const content = fs.readFileSync(p, "utf8");
      if (content.startsWith('"use client"') || content.startsWith("'use client'")) continue;
      if (
        /from ["']framer-motion["']/.test(content) ||
        /useState|useEffect|useRef|useMemo|useCallback|useContext|createContext/.test(content) ||
        p.includes(`${path.sep}contexts${path.sep}`)
      ) {
        needClient.push(p);
      }
    }
  }
}

walk(root);

for (const file of needClient) {
  const content = fs.readFileSync(file, "utf8");
  fs.writeFileSync(file, `"use client";\n\n${content}`);
  console.log("client:", file);
}

console.log(`Updated ${needClient.length} files`);
