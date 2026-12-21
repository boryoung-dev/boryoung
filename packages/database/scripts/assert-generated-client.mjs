import { access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const generatedDir = join(dirname(fileURLToPath(import.meta.url)), "../generated/prisma");
const requiredFiles = [
  "index.js",
  "schema.prisma",
  "libquery_engine-rhel-openssl-3.0.x.so.node",
];

for (const file of requiredFiles) {
  const filePath = join(generatedDir, file);
  try {
    await access(filePath);
  } catch {
    console.error(
      `Prisma Client is incomplete: missing ${filePath}. Run prisma generate in @repo/database.`,
    );
    process.exit(1);
  }
}
