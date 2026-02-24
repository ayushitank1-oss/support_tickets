import { Injectable } from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ticket } from './entities/ticket.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TicketsService {
  constructor(
    @InjectRepository(Ticket)
    private ticRepo:Repository<Ticket>
  ){}
  create(createTicketDto: CreateTicketDto) {
    return this.ticRepo.save(createTicketDto);
  }

  findAll():Promise<Ticket[]> {
    return this.ticRepo.find();
  }

  findOne(id: number): Promise<Ticket|null> {
    return this.ticRepo.findOneBy({id});
  }

  update(id: number, updateTicketDto: UpdateTicketDto) {
    return this.ticRepo.update(id,updateTicketDto);
  }

  async remove(id: number): Promise<void> {
    await this.ticRepo.delete({id});
  }
}
