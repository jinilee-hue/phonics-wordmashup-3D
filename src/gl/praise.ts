// When Glee praises (the phonics games' shared rule, user 2026-12-02: "게임 중간에 독려를 너무 많이 하는것도 학습에
// 방해가 되는거 같아"): a praise line ("Yes!", "You did it!", "Great job!" …) plays only at the moments that matter - the
// child's first success of the game, and every 3rd success in a row (then the count starts again); the game's end keeps
// its own lines (end1, end2 - not gated here). Every other success keeps its sound, the word's voice and Glee's cheer,
// without a praise line. A miss (a wrong pair or answer, a wrong try, JUMP, silence) starts the count again.
// "Good try!" after two wrong tries is a miss's consolation, not praise: it is not gated here.
export class Praise {
  private had = false;
  private run = 0;

  /** a new game */
  reset() { this.had = false; this.run = 0; }

  /** a success: true = say the praise line now */
  success() {
    if (!this.had) { this.had = true; this.run = 1; return true; }
    if (++this.run >= 3) { this.run = 0; return true; }
    return false;
  }

  /** a miss: the count starts again */
  miss() { this.run = 0; }
}
