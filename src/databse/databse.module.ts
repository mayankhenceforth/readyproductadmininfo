import { Module } from '@nestjs/common';
import { getDatabaseConnection } from './database.connection';

@Module({})
export class DatabaseModule {}

export { getDatabaseConnection };