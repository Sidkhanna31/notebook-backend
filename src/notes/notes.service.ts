import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { NotesDto } from 'src/dto/Notes.dto';

import { Notes } from 'src/models/Notes.models';

import slugify from 'slugify';

import { getComputedStatus } from 'src/utils/notes.utils';

@Injectable()
export class NotesService {
  constructor(
    @InjectModel(Notes.name)
    private notesModel: Model<Notes>,
  ) {}

  // helper: build user filter
  private userFilter(userId: string, role: string) {
    return role === 'admin' ? {} : { user_id: userId };
  }

  // GET ALL NOTES
  async getNotes(userId: string, role: string) {
    const filter = this.userFilter(userId, role);

    const all_notes = await this.notesModel
      .find(filter)
      .sort({ createdAt: -1 })
      .exec();

    const notes = all_notes.map((note) => ({
      ...note.toObject(),
      computed_status: getComputedStatus(note),
    }));

    return { notes, total: notes.length };
  }

  // CREATE NOTE
  async createNote(data: NotesDto, userId: string) {
    const { title, short_desc, content } = data;

    const slug = slugify(title + ' ' + new Date().getTime(), {
      lower: true,
      replacement: '-',
      trim: true,
    });

    await this.notesModel.create({
      slug,
      content,
      short_desc,
      title,
      user_id: userId,
    });

    return { msg: 'Note created successfully' };
  }

  // DELETE NOTE
  async deleteNote(id: string, userId: string, role: string) {
    const note = await this.notesModel.findById(id);

    if (!note) return { msg: 'Note not found' };

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('You can only delete your own notes');
    }

    await this.notesModel.findByIdAndDelete(id).exec();

    return { msg: 'Note deleted successfully' };
  }

  // GET SINGLE NOTE
  async getNoteById(id: string, userId: string, role: string) {
    const note = await this.notesModel.findById(id);

    if (!note) throw new NotFoundException('Note not found');

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('Access denied');
    }

    return { ...note.toObject(), computed_status: getComputedStatus(note) };
  }

  // UPDATE NOTE
  async updateNote(id: string, data: NotesDto, userId: string, role: string) {
    const note = await this.notesModel.findById(id);

    if (!note) throw new NotFoundException('Note not found');

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('You can only update your own notes');
    }

    const slug = slugify(data.title + ' ' + new Date().getTime(), {
      lower: true,
      replacement: '-',
      trim: true,
    });

    data['slug'] = slug;

    await this.notesModel.findByIdAndUpdate(id, { ...data });

    return { msg: 'Note updated successfully' };
  }

  // START PROCESS
  async startProcess(
    id: string,
    expected_completion_date: Date,
    userId: string,
    role: string,
  ): Promise<{ msg: string }> {
    const note = await this.notesModel.findById(id);

    if (!note) throw new NotFoundException('Note not found');

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('Access denied');
    }

    await this.notesModel.findByIdAndUpdate(id, {
      started_at: new Date(),
      expected_completion_date: new Date(expected_completion_date),
      is_paused: false,
      paused_until: null,
      completed_at: null,
    });

    return { msg: 'Process started successfully' };
  }

  // PAUSE PROCESS
  async pauseProcess(
    id: string,
    paused_until: Date,
    userId: string,
    role: string,
  ) {
    const note = await this.notesModel.findById(id);

    if (!note) throw new NotFoundException('Note not found');

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('Access denied');
    }

    await this.notesModel.findByIdAndUpdate(id, {
      is_paused: true,
      paused_until: new Date(paused_until),
    });

    return { msg: 'Process paused successfully' };
  }

  // RESUME PROCESS
  async resumeProcess(id: string, userId: string, role: string) {
    const note = await this.notesModel.findById(id);

    if (!note) throw new NotFoundException('Note not found');

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('Access denied');
    }

    await this.notesModel.findByIdAndUpdate(id, {
      is_paused: false,
      paused_until: null,
    });

    return { msg: 'Process resumed successfully' };
  }

  // COMPLETE PROCESS
  async completeProcess(id: string, userId: string, role: string) {
    const note = await this.notesModel.findById(id);

    if (!note) throw new NotFoundException('Note not found');

    if (role !== 'admin' && note.user_id !== userId) {
      throw new ForbiddenException('Access denied');
    }

    await this.notesModel.findByIdAndUpdate(id, {
      completed_at: new Date(),
      is_paused: false,
      paused_until: null,
    });

    return { msg: 'Process completed successfully' };
  }

  // GET NOTES BY STATUS
  async getNotesByStatus(status: string, userId: string, role: string) {
    const filter = this.userFilter(userId, role);

    const notes = await this.notesModel.find(filter).sort({ createdAt: -1 });

    if (status === 'all') {
      return { status, total: notes.length, notes };
    }

    const now = Date.now();

    const filteredNotes = notes.filter((note: Notes) => {
      if (status === 'completed') return !!note.completed_at;

      if (status === 'pending') return !note.started_at;

      if (status === 'paused') {
        return (
          note.is_paused &&
          note.paused_until &&
          new Date(note.paused_until).getTime() >= now
        );
      }

      if (status === 'delayed') {
        return (
          note.expected_completion_date &&
          !note.completed_at &&
          new Date(note.expected_completion_date).getTime() < now
        );
      }

      if (status === 'in_progress') {
        return (
          note.started_at &&
          !note.completed_at &&
          !note.is_paused &&
          note.expected_completion_date &&
          new Date(note.expected_completion_date).getTime() >= now
        );
      }

      return false;
    });

    return { status, total: filteredNotes.length, notes: filteredNotes };
  }
}
