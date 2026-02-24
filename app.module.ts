import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { TicketsModule } from './tickets/tickets.module';
import { TicketCommentsModule } from './ticket_comments/ticket_comments.module';
import { TicketStatusLogsModule } from './ticket_status_logs/ticket_status_logs.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [UsersModule, TicketsModule, TicketCommentsModule, TicketStatusLogsModule,  AuthModule, TypeOrmModule.forRoot(
    {
      type:'mysql',
      host:'localhost',
      port:3306,
      username:'root',
      password:'Kirti0!3@5$',
      database:'tickets',
      autoLoadEntities:true,
      synchronize:true
    }
  ),
  ConfigModule.forRoot({
      isGlobal: true, // Makes ConfigService available globally
    }),
],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
