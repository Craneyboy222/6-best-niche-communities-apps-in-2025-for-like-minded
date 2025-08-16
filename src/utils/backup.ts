import { exec } from 'child_process';
import { Logger } from './logger';

export const backupDatabase = async (backupPath: string) => {
  const command = `pg_dump ${process.env.DATABASE_URL} -f ${backupPath}`;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      Logger.error('Backup error', stderr);
      throw err;
    }
    Logger.info('Backup completed', stdout);
  });
};