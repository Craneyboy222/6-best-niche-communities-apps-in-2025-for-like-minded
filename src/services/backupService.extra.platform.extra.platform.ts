import { exec } from 'child_process';

class BackupService {
  async backupDatabase() {
    try {
      exec('pg_dump your_database > backup.sql', (error, stdout, stderr) => {
        if (error) {
          console.error('Error during backup:', error);
          throw new Error('BackupError');
        }
        console.log('Database backup completed successfully');
      });
    } catch (error) {
      console.error('Backup service error:', error);
      throw new Error('BackupError');
    }
  }
}

export default BackupService;