import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Request,
  UseGuards,
} from '@nestjs/common';

import { NotesService } from './notes.service';

import { getnotesDto, NotesDto } from 'src/dto/Notes.dto';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

interface AuthRequest {
  user: {
    userId: string;
    email: string;
    role: string;
  };
}

@UseGuards(JwtAuthGuard)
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

    @Request() req: AuthRequest,
  ) {
    return this.notesService.getNotesByStatus(
      status,
      req.user.userId,
      req.user.role,
    );
  }

  // =========================
  // GET ALL NOTES
  // =========================
  @Get('/get-all')
  getNotes(@Request() req: AuthRequest) {
    return this.notesService.getNotes(req.user.userId, req.user.role);
  }

  // =========================
  // GET SINGLE NOTE
  // =========================
  @Get('/get/:id')
  getNoteById(
    @Param()
    data: getnotesDto,

    @Request() req: AuthRequest,
  ) {
    return this.notesService.getNoteById(
      data.id,
      req.user.userId,
      req.user.role,
    );
  }

  // =========================
  // CREATE NOTE
  // =========================
  @Post('/create')
  createNote(
    @Body()
    data: NotesDto,

    @Request() req: AuthRequest,
  ) {
    return this.notesService.createNote(data, req.user.userId);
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

    @Request() req: AuthRequest,
  ) {
    return this.notesService.updateNote(
      param.id,
      data,
      req.user.userId,
      req.user.role,
    );
  }

  // =========================
  // DELETE NOTE
  // =========================
  @Post('/delete/:id')
  deleteNote(
    @Param()
    data: getnotesDto,

    @Request() req: AuthRequest,
  ) {
    return this.notesService.deleteNote(
      data.id,
      req.user.userId,
      req.user.role,
    );
  }

  // =========================
  // START NOTE
  // =========================
  @Patch('/start/:id')
  startNote(
    @Param()
    param: getnotesDto,

    @Body()
    body: { expected_completion_date: Date },

    @Request() req: AuthRequest,
  ) {
    return this.notesService.startProcess(
      param.id,
      body.expected_completion_date,
      req.user.userId,
      req.user.role,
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
    body: { paused_until: Date },

    @Request() req: AuthRequest,
  ) {
    return this.notesService.pauseProcess(
      param.id,
      body.paused_until,
      req.user.userId,
      req.user.role,
    );
  }

  // =========================
  // RESUME NOTE
  // =========================
  @Patch('/resume/:id')
  resumeNote(
    @Param()
    param: getnotesDto,

    @Request() req: AuthRequest,
  ) {
    return this.notesService.resumeProcess(
      param.id,
      req.user.userId,
      req.user.role,
    );
  }

  // =========================
  // COMPLETE NOTE
  // =========================
  @Patch('/complete/:id')
  completeNote(
    @Param()
    param: getnotesDto,

    @Request() req: AuthRequest,
  ) {
    return this.notesService.completeProcess(
      param.id,
      req.user.userId,
      req.user.role,
    );
  }
}
