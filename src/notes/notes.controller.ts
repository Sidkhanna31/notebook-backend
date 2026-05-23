import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';

import { NotesService } from './notes.service';

import { getnotesDto, NotesDto } from 'src/dto/Notes.dto';

@Controller('notes')
export class NotesController {
  constructor(private notesService: NotesService) {}

  // =========================
  // GET NOTES BY STATUS
  // =========================
  @Get('/status/:status')
  getNotesByStatus(
    @Param('status')
    status: string,
  ) {
    return this.notesService.getNotesByStatus(status);
  }

  // =========================
  // GET ALL NOTES
  // =========================
  @Get('/get-all')
  getNotes() {
    return this.notesService.getNotes();
  }

  // =========================
  // GET SINGLE NOTE
  // =========================
  @Get('/get/:id')
  getNoteById(
    @Param()
    data: getnotesDto,
  ) {
    return this.notesService.getNoteById(data.id);
  }

  // =========================
  // CREATE NOTE
  // =========================
  @Post('/create')
  createNote(
    @Body()
    data: NotesDto,
  ) {
    return this.notesService.createNote(data);
  }

  // =========================
  // UPDATE NOTE
  // =========================
  @Patch('/update/:id')
  updateNote(
    @Param()
    param: getnotesDto,

    @Body()
    data: NotesDto,
  ) {
    return this.notesService.updateNote(param.id, data);
  }

  // =========================
  // DELETE NOTE
  // =========================
  @Post('/delete/:id')
  deleteNote(
    @Param()
    data: getnotesDto,
  ) {
    return this.notesService.deleteNote(data.id);
  }

  // =========================
  // START NOTE
  // =========================
  @Patch('/start/:id')
  startNote(
    @Param()
    param: getnotesDto,

    @Body()
    body: {
      expected_completion_date: Date;
    },
  ) {
    return this.notesService.startProcess(
      param.id,
      body.expected_completion_date,
    );
  }

  // =========================
  // PAUSE NOTE
  // =========================
  @Patch('/pause/:id')
  pauseNote(
    @Param()
    param: getnotesDto,

    @Body()
    body: {
      paused_until: Date;
    },
  ) {
    return this.notesService.pauseProcess(param.id, body.paused_until);
  }

  // =========================
  // RESUME NOTE
  // =========================
  @Patch('/resume/:id')
  resumeNote(
    @Param()
    param: getnotesDto,
  ) {
    return this.notesService.resumeProcess(param.id);
  }

  // =========================
  // COMPLETE NOTE
  // =========================
  @Patch('/complete/:id')
  completeNote(
    @Param()
    param: getnotesDto,
  ) {
    return this.notesService.completeProcess(param.id);
  }
}
