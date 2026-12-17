// Prepara a pasta dist/ para o GitHub Pages:
// 1. Remove arquivos copiados de public/ que não estão no git (assim, arquivos
//    pessoais deixados em public/ nunca são publicados).
// 2. Cria o 404.html para que rotas como /profile funcionem ao recarregar a página.
import { execSync } from "node:child_process";
import { copyFileSync, existsSync, readdirSync, rmSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const tracked = new Set(
  execSync("git ls-files -z public", { encoding: "utf8" })
    .split("\0")
    .filter(Boolean)
    .map((file) => file.replace(/^public\//, ""))
);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

for (const file of walk("public")) {
  const rel = relative("public", file).split(sep).join("/");
  const built = join("dist", rel);
  if (!tracked.has(rel) && existsSync(built)) {
    rmSync(built);
    console.log(`removido do deploy (não está no git): ${rel}`);
  }
}

copyFileSync("dist/index.html", "dist/404.html");
console.log("dist/ pronta para o GitHub Pages.");
