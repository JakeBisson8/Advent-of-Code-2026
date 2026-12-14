import fs from "node:fs";

export const getInput = (path) => {
  return fs.readFileSync(path, "utf-8").split(/\r?\n/);
};
