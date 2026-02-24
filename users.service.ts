import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UsersService {
  
  constructor(
    @InjectRepository(User)
    private userRepo:Repository<User>,
    
  ){}
  
  create(createUserDto: CreateUserDto) {
    return this.userRepo.save(createUserDto);
  }

  findAll() :Promise<User[]> {
    return this.userRepo.find();
  }

  findOne(id: number) :Promise<User | null> {
    return this.userRepo.findOneBy({id});
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return this.userRepo.update(id,updateUserDto);
  }

   async remove(id: number) : Promise<void> {
    await this.userRepo.delete({id});
  }
  
}
