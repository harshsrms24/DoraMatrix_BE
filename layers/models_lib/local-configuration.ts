export interface DatabaseConfig {
  DATABASE_NAME: string;
  USER_NAME: string;
  DATABASE_PASSWORD: string;
}

export const localConfig: DatabaseConfig = {
  DATABASE_NAME: "dora",
  USER_NAME: "root",
  DATABASE_PASSWORD: "12345678",
};
