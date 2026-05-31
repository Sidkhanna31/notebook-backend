import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';

import { Notes, NotesSchema } from 'src/models/Notes.models';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Notes.name,
        schema: NotesSchema,
      },
    ]),
    AuthModule,
  ],

  controllers: [DashboardController],

  providers: [DashboardService],
})
export class DashboardModule {}
