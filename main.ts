import { readdirSync, readFileSync, writeFileSync } from "fs";

for (const name of readdirSync("/input")) {
  const text = readFileSync("/input/" + name, "utf8");
  const result = text.replace(/[a-zA-Z]/g, function (letter) {
    return letter < "a" ? letter.toLowerCase() : letter.toUpperCase();
  });
  writeFileSync("/output/" + name.replace(/\.in$/, ".out"), result);
}
