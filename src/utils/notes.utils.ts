interface NoteStatusType {
  completed_at?: Date | null;
  started_at?: Date | null;
  is_paused?: boolean;
  paused_until?: Date | null;
  expected_completion_date?: Date | null;
}

export const getComputedStatus = (note: NoteStatusType) => {
  const now = new Date();

  // Completed
  if (note.completed_at) {
    return 'completed';
  }

  // Pending
  if (!note.started_at) {
    return 'pending';
  }

  // Paused
  if (
    note.is_paused &&
    note.paused_until &&
    now <= new Date(note.paused_until)
  ) {
    return 'paused';
  }

  // Delayed
  if (
    note.expected_completion_date &&
    now > new Date(note.expected_completion_date)
  ) {
    return 'delayed';
  }

  // In Progress
  return 'in_progress';
};
