import {  IsNotEmpty,  IsNumber, IsString } from "class-validator";
import { Column, PrimaryGeneratedColumn } from "typeorm";

export class CreateUserDto {
    @IsNumber()
    @PrimaryGeneratedColumn()
    id:number
    @IsString()
    @IsNotEmpty()
    @Column()
    name: string
    @IsString()
    @Column()
    email:string
    @IsString()
    @IsNotEmpty()
    @Column()
    password:string
    @IsNumber()
    @IsNotEmpty()
    @Column()
    role_id:number
    @IsString()
    @IsNotEmpty()
    @Column()
    created_at:Date | string
}
