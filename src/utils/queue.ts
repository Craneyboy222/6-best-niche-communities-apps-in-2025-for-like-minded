import { logError } from './logger';
import { Queue, Job } from 'bull';

const queue = new Queue('tasks');

export const addJobToQueue = async (jobName: string, data: any) => {
  try {
    await queue.add(jobName, data);
  } catch (error) {
    logError('Queue Add Job Error', error);
  }
};

export const processQueue = (jobName: string, processor: (job: Job) => void) => {
  try {
    queue.process(jobName, processor);
  } catch (error) {
    logError('Queue Process Error', error);
  }
};