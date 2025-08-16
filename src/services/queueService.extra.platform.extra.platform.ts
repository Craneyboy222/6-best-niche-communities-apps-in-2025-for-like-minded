import * as Bull from 'bull';

const jobQueue = new Bull('jobQueue');

class QueueService {
  static async addJob(jobData: object): Promise<void> {
    await jobQueue.add(jobData);
  }

  static processJobs(): void {
    jobQueue.process(async (job) => {
      // Process job
      console.log('Processing job:', job.data);
    });
  }
}

export default QueueService;