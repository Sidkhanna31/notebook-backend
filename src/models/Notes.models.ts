import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type NotesType = HydratedDocument<Notes>;

@Schema({ timestamps: true })
export class Notes {
  // USER (PREP FOR AUTH)
  @Prop({
    default: null,
  })
  user_id: string;

  // NOTE TITLE
  @Prop({
    required: true,
    trim: true,
  })
  title: string;

  // NOTE SLUG
  @Prop({
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  })
  slug: string;

  // SHORT DESCRIPTION
  @Prop({
    required: true,
    trim: true,
    lowercase: true,
  })
  short_desc: string;

  // MAIN CONTENT
  @Prop({
    required: true,
    trim: true,
    lowercase: true,
  })
  content: string;

  // PROCESS START DATE
  @Prop({
    default: null,
  })
  started_at: Date;

  // EXPECTED COMPLETION DATE
  @Prop({
    default: null,
  })
  expected_completion_date: Date;

  // PAUSED UNTIL DATE
  @Prop({
    default: null,
  })
  paused_until: Date;

  // COMPLETION DATE
  @Prop({
    default: null,
  })
  completed_at: Date;

  // WHETHER NOTE IS PAUSED
  @Prop({
    default: false,
  })
  is_paused: boolean;

  // PRIORITY (FUTURE READY)
  @Prop({
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  })
  priority: string;

  // TAGS (FUTURE READY)
  @Prop({
    type: [String],
    default: [],
  })
  tags: string[];

  // REMINDER SYSTEM (FUTURE READY)
  @Prop({
    default: false,
  })
  reminder_enabled: boolean;

  // OPTIONAL REMINDER DATE
  @Prop({
    default: null,
  })
  reminder_date: Date;
}

export const NotesSchema = SchemaFactory.createForClass(Notes);
