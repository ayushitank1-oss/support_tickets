import { Module } from '@nestjs/common';
import { TicketStatusLogsService } from './ticket_status_logs.service';
import { TicketStatusLogsController } from './ticket_status_logs.controller';

@Module({
  controllers: [TicketStatusLogsController],
  providers: [TicketStatusLogsService],
})
export class TicketStatusLogsModule {}
