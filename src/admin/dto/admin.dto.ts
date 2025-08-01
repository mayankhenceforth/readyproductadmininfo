import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class DatabaseInfo {
   @ApiProperty({ required: true, default: "name...." })
   @IsString({ message: "Enter admin name" })
   @IsNotEmpty()
   name: string

   @ApiProperty({ required: true, default: "12bhdh1233dce09921..." })
   @IsString({ message: "Enter admin id" })
   @IsNotEmpty()
   id: string
}