import AWS from 'aws-sdk';
import { logError } from './logger';

const s3 = new AWS.S3();

export const uploadToS3 = async (bucket: string, key: string, body: Buffer | string) => {
  try {
    await s3.upload({ Bucket: bucket, Key: key, Body: body }).promise();
  } catch (error) {
    logError('S3 Upload Error', error);
  }
};

export const downloadFromS3 = async (bucket: string, key: string) => {
  try {
    const data = await s3.getObject({ Bucket: bucket, Key: key }).promise();
    return data.Body;
  } catch (error) {
    logError('S3 Download Error', error);
    return null;
  }
};