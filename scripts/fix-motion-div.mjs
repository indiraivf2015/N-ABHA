import fs from "fs";
import path from "path";

const CLOSE_WRONG = "</" + "motion.div>";
const CLOSE_RIGHT = "</div>";
const OPEN_WRONG = "<" + "motion.div";
const OPEN_RIGHT = "<div";

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".tsx")) {
      const s = fs.readFileSync(p, "utf8");
      let fixed = s.split(CLOSE_WRONG).join(CLOSE_RIGHT);
      fixed = fixed.split(OPEN_WRONG).join(OPEN_RIGHT);
      if (fixed !== s) {
        fs.writeFileSync(p, fixed);
        console.log("fixed", p);
      }
    }
  }
}

walk("src/app");
