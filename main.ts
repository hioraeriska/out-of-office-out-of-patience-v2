import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REPLY =
  "Thank you for your message. I am away, deleting 9,412 unread prompts about the printer, which has started printing its own resignation letter. In color.";

function outbox(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : "/output";
}

function checkReply(text: string): void {
  if (text.length !== 152) {
    throw new Error("entry line must be exactly 152 characters");
  }
}

function fileAway(): void {
  const folder = outbox();
  checkReply(REPLY);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), REPLY, "utf8");
}

fileAway();
