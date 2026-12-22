import { copyFile, mkdir, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Next.js bundles the custom-output Prisma Client, so at runtime Prisma looks
// for schema.prisma and the query engine under process.cwd()/generated/prisma.
// On Vercel, cwd is the app directory (/var/task/apps/web or apps/admin), not
// packages/database. Stage those files next to each app before next build.
const generatedDir = join(
  dirname(fileURLToPath(import.meta.url)),
  "../generated/prisma",
);
const targetDir = join(process.cwd(), "generated/prisma");

await mkdir(targetDir, { recursive: true });

const files = await readdir(generatedDir);
const toCopy = files.filter(
  (file) => file === "schema.prisma" || file.endsWith(".node"),
);

if (!toCopy.includes("schema.prisma")) {
  console.error(
    `Prisma Client is incomplete: missing ${join(generatedDir, "schema.prisma")}.`,
  );
  process.exit(1);
}

if (!toCopy.some((file) => file.includes("rhel-openssl-3.0.x"))) {
  console.error(
    `Prisma Client is incomplete: missing rhel-openssl-3.0.x query engine in ${generatedDir}.`,
  );
  process.exit(1);
}

for (const file of toCopy) {
  await copyFile(join(generatedDir, file), join(targetDir, file));
}

console.log(
  `Staged Prisma query engine files for Next.js runtime in ${targetDir}`,
);
