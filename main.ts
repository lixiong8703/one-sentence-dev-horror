/**
 * The One-Sentence Dev Horror Story — make.fun bounty entry
 * Slug: u-pad1221-the-one-sentence-dev-horror-story-767a61c9
 *
 * CANDIDATE POOL (18 candidates, all single-sentence dev horror stories;
 * char/word/sentence counts measured by script, see TOURNAMENT.md):
 *  1. (22w/124c) On Friday at 5pm I deployed to production, watched the graphs flatline, and realized the only person on call tonight was me.
 *  2. (25w/130c) The database had no backup, so when it died at 3am I spent the night rebuilding three years of customer data from memory and hope.
 *  3. (25w/148c) The bug only appears in production, which I discovered when a customer called to ask why his account balance now reads negative one million dollars.
 *  4. (25w/137c) I committed the production password to a public repo on Friday, and by Monday morning strangers had logged in before I had even woken up.
 *  5. (24w/122c) I typed rm -rf in the wrong folder and watched six months of work vanish in the two seconds before my finger found Ctrl-C.
 *  6. (27w/150c) We deployed on Friday night because the client insisted, and by Saturday morning the rollback plan turned out to be a single line that said good luck.
 *  7. (24w/134c) The backup we trusted for two years turned out to be an empty file, which we discovered the morning after the database deleted itself.
 *  8. (27w/147c) I pushed to main with --force on Friday evening and overwrote a week of my team's work, then spent the weekend pretending the outage was a mystery.
 *  9. (25w/147c) The production bug only happens when a real customer pays, so every test passed and every sale after midnight quietly charged the wrong card twice.
 * 10. (25w/145c) I deleted the production database thinking it was my local copy, and the Slack channel went silent the moment everyone realized I was not joking.
 * 11. (26w/142c) The password I committed to the public repo was the one that unlocked everything, and the first stranger to find it changed it before I could.
 * 12. (29w/155c) On Friday night I deployed the fix that was supposed to save the weekend, then watched the error rate climb past the point where anyone could roll it back.
 * 13. (28w/134c) The only backup lived on the same server as the database, so when the server died we lost both the data and the only copy of the data.
 * 14. (30w/160c) I ran rm -rf on what I thought was a test folder and deleted the production uploads, learning too late that the backup job had been failing silently for months.
 * 15. (30w/158c) The bug that only appears in production appeared during the biggest sale of the year, in front of ten thousand customers, while I was on a plane with no wifi.
 * 16. (26w/143c) We had no backup because the backup job emailed its failures to an inbox nobody checked, and the database chose the night before launch to die.
 * 17. (28w/147c) I merged the Friday deploy, went home, and woke at 3am to forty missed calls because the code I shipped had been deleting user accounts one by one.
 * 18. (26w/154c) The public repo still contains our production password because the commit that was supposed to remove it only removed it from my laptop, not from history.
 *
 * ELIMINATION TOURNAMENT (judged in the judge brief's own order 1->5:
 * 1 one sentence, 2 names a real dev nightmare, 3 lands the scare with a
 * chilling payoff, 4 scarier, 5 more memorable). Full per-round reasons:
 * TOURNAMENT.md.
 * Round 1 (criterion 3): #6, #12, #13, #15 out — flat endings, no new truth.
 * Round 2: #1 beats #8, #16 beats #2, #9 beats #3, #11 beats #4,
 *   #14 beats #5 (two named nightmares), #7 beats #10, #17 beats #18.
 * Round 3: #17 beats #1, #11 beats #9, #14 beats #7, #16 bye.
 * Round 4: #17 beats #11, #14 beats #16.
 * Final: #14 beats #17 — criterion 2 decides first: #14 names TWO of the
 *   sponsor's listed nightmares (rm -rf in the wrong folder + no working
 *   backup) while #17 names one (Friday deploy); criterion 4's edge for #17
 *   is not large enough to overturn the order.
 * Backup ruling (R4): even if criterion 2 is read binary (hit or not,
 *   not how many), #14 still wins — criterion 3: #14's payoff makes both
 *   "the deletion already happened" and "recovery is impossible" true,
 *   while #17's payoff is only harm still in progress; criterion 4: #14's
 *   irreversible despair is no weaker than #17's immediate scare.
 *
 * CHAMPION (entry): #14
 * RUNNER-UP:        #17 — "I merged the Friday deploy, went home, and woke
 *                   at 3am to forty missed calls because the code I shipped
 *                   had been deleting user accounts one by one."
 *
 * R4 revision (2026-12-10, coordinator): gate() now also checks the entry
 * byte-for-byte against POOL_CHAMPION_TEXT (candidate-pool champion text),
 * so a future edit cannot silently swap the champion line; ENTRY unchanged.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY: string =
  "I ran rm -rf on what I thought was a test folder and deleted the production uploads, learning too late that the backup job had been failing silently for months.";

// Candidate-pool champion text (#14), kept as a separate constant so the
// gate can verify the shipped entry is byte-for-byte the tournament winner.
const POOL_CHAMPION_TEXT: string =
  "I ran rm -rf on what I thought was a test folder and deleted the production uploads, learning too late that the backup job had been failing silently for months.";

// Regression guards for the current champion entry: the entry must stay
// anchored in the two named nightmares (rm -rf in the wrong folder, and a
// backup that was never really there) so a future edit cannot drift into a
// generic scary line. All sets use words the champion line actually contains.
const NIGHTMARE_ANCHORS: readonly string[] = ["rm -rf", "backup"];
const SUBJECT_ANCHORS: readonly string[] = ["test folder", "production uploads"];
// The payoff is the whole win (judge criterion 3): the closing clause
// "learning too late that the backup job had been failing silently for
// months" reveals the deletion is irreversible and months of safety were
// fake. Guard it explicitly so no future edit can keep the setup and drop
// the landing.
const LANDING_ANCHORS: readonly string[] = ["failing silently for months"];

function gate(entry: string): void {
  const chars: number = entry.length;
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate fail: entry has leading or trailing whitespace");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (chars < 1 || chars > 200) {
    throw new Error(`gate fail: char count ${chars} outside 1-200`);
  }
  // The sealed gate counts characters, but the leaderboard's Size column
  // shows bytes and ties break toward the smaller text: keep the byte
  // length in the same 1-200 band so a future non-ASCII edit cannot
  // silently inflate the entry's size without failing here first.
  const bytes: number = Buffer.byteLength(entry, "utf8");
  if (bytes < 1 || bytes > 200) {
    throw new Error(`gate fail: byte count ${bytes} outside 1-200`);
  }
  const terminators: number = (entry.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !entry.endsWith(".")) {
    throw new Error(
      `gate fail: entry must be exactly one sentence (found ${terminators} terminators)`,
    );
  }
  const lower: string = entry.toLowerCase();
  if (!NIGHTMARE_ANCHORS.every((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry must name both nightmares (rm -rf + backup)",
    );
  }
  if (!SUBJECT_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry has no subject anchor (test folder / production uploads)",
    );
  }
  if (!LANDING_ANCHORS.some((anchor) => lower.includes(anchor))) {
    throw new Error(
      "gate fail: entry lost its landing (failing silently for months)",
    );
  }
  // R4: the shipped entry must be byte-for-byte the tournament champion.
  if (entry !== POOL_CHAMPION_TEXT) {
    throw new Error(
      "gate fail: entry differs from candidate-pool champion text (byte-for-byte)",
    );
  }
}

function main(): void {
  gate(ENTRY);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
