/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Retain backups for 30 days
  storageLocation: 's3://enterprise-app-backups',
  encryption: true, // Ensure backups are encrypted
  notificationEmail: 'admin@enterpriseapp.com',
  enableLogging: true
};

export function validateBackupConfig(config) {
  if (!config.storageLocation) throw new Error('Backup storage location is required.');
  if (!['hourly', 'daily', 'weekly'].includes(config.frequency)) {
    throw new Error('Invalid backup frequency.');
  }
  return true;
}