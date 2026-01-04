export const normalizeStatus = (status: string | null | undefined): string | null => {
  if (!status) return null;

  const s = status.toLowerCase();

  // ---------------------------
  // TO DO STATES
  // ---------------------------
  if (s.includes("to do")) return "todo";
  if (s.includes("selected for development")) return "todo";
  if (s.includes("backlog")) return "todo";

  // ---------------------------
  // DEV STATES
  // ---------------------------
  if (s.includes("dev in progress")) return "development";
  if (s.includes("in progress")) return "development";

  // ---------------------------
  // REVIEW / HANDOVER
  // ---------------------------
  if (s.includes("review")) return "review";
  if (s.includes("handover")) return "handover";

  // ---------------------------
  // QA STATES
  // ---------------------------
  if (s.includes("ready for qa")) return "ready_for_qa";
  if (s.includes("qa in progress")) return "qa";
  if (s.includes("qa review")) return "qa_review";

  // ---------------------------
  // QA FAILED
  // ---------------------------
  if (s.includes("qa failed")) return "qa_failed";

  // ---------------------------
  // ROLLOUT → DONE
  // ---------------------------
  if (s.includes("pending rollout")) return "ready_for_deploy";
  if (s.includes("done")) return "completed";

  return s;
};
