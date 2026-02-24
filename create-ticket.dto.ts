import { IsNumber, IsOptional, IsString, MinLength } from "class-validator"
import { Column, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm"
import { Status } from "../ticket-status.enum"
import { Priority } from "../priority.enum"
import { User } from "src/users/entities/user.entity"

export class CreateTicketDto {
    @IsNumber()
        @PrimaryGeneratedColumn()
        id:number
        @IsString()
        @Column()
        @MinLength(5,{message:'Title must be atleast of 5 letters'})
        title:string
        @IsString()
        @Column()
        @MinLength(10,{message:'description must be atleast of 10 letters'})
        description:string
        @Column({
            type:'enum',
            enum:Status,
            default:Status.OPEN
        })
        @IsOptional()
        status: Status
        @Column({
            type:'enum',
            enum:Priority,
            default:Priority.LOW
        })
        @IsOptional()
        priority: Priority
        @Column()
        @IsOptional()
        created_by: number
        @Column()
        @IsOptional()
        assigned_to: number
        @Column()
        @IsOptional()
        created_at: string
}
