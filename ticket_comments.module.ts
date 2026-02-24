import { Module } from '@nestjs/common';
import { TicketCommentsService } from './ticket_comments.service';
import { TicketCommentsController } from './ticket_comments.controller';

@Module({
  controllers: [TicketCommentsController],
  providers: [TicketCommentsService],
})
export class TicketCommentsModule {}
