import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Notes } from 'src/models/Notes.models';

@Injectable()
export class DashboardService {
  constructor(
    @InjectModel(Notes.name)
    private notesModel: Model<Notes>,
  ) {}

  async getDashboardStats(userId: string, role: string) {
    const now = new Date();

    const filter = role === 'admin' ? {} : { user_id: userId };

    const notes = await this.notesModel.find(filter);

    const total_notes = notes.length;

    const completed = notes.filter((note) => note.completed_at).length;

    const paused = notes.filter(
      (note) =>
        note.is_paused &&
        note.paused_until &&
        now <= new Date(note.paused_until),
    ).length;

    const delayed = notes.filter(
      (note) =>
        !note.completed_at &&
        note.expected_completion_date &&
        now > new Date(note.expected_completion_date),
    ).length;

    const in_progress = notes.filter(
      (note) =>
        note.started_at &&
        !note.completed_at &&
        !note.is_paused &&
        (!note.expected_completion_date ||
          now <= new Date(note.expected_completion_date)),
    ).length;

    const pending = notes.filter((note) => !note.started_at).length;

    return {
      total_notes,
      pending,
      in_progress,
      paused,
      delayed,
      completed,
    };
  }
}
