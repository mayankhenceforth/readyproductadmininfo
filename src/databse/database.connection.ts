
import * as mongoose from 'mongoose';
import { db_uri } from 'src/comman/db-uri.store';

const connectionCache = new Map<string, mongoose.Connection>();

export const getDatabaseConnection = async (): Promise<mongoose.Connection> => {
  if (!db_uri) {
    throw new Error('DB URI is not set');
  }

  if (connectionCache.has(db_uri)) {
    return connectionCache.get(db_uri)!;
  }

  const connection = await mongoose.createConnection(db_uri).asPromise();

  connectionCache.set(db_uri, connection);

  console.log("database connected")
  return connection;
};
