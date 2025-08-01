export let db_uri = 'mongodb://localhost:27017/';

export const setDbUri = (uri: string) => {
  db_uri = uri;
};