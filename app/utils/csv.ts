import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { parse } from "csv-parse/sync";
import { rootDir } from "@/config";
import path from "node:path";

export class CsvUtil {
  static async read<T>(filename: string): Promise<T[]> {
    const filepath = path.resolve(rootDir, `app/service/seed/csv/${filename}`);
    console.log(filepath);

    const content = await readFile(filepath, "utf-8");

    const records = parse(content, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
      bom: true,
    }) as Record<string, string>[];

    return records.map((record) => {
      const cleaned: Record<string, unknown> = {};

      for (const [key, value] of Object.entries(record)) {
        if (value === "NULL" || value === "") {
          cleaned[key] = null;
        } else if (value === "True") {
          cleaned[key] = true;
        } else if (value === "False") {
          cleaned[key] = false;
        } else if (value.startsWith("{") && value.endsWith("}")) {
          cleaned[key] = value.slice(1, -1).split(",").filter(Boolean);
        } else {
          cleaned[key] = value;
        }
      }

      return cleaned as T;
    });
  }
}
