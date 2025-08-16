import AWS from 'aws-sdk';
import * as fs from 'fs';

AWS.config.update({ region: 'us-west-2' });
const s3 = new AWS.S3();

class FileService {
  static async uploadFile(filePath: string, bucketName: string): Promise<AWS.S3.ManagedUpload.SendData> {
    const fileContent = fs.readFileSync(filePath);
    const params = {
      Bucket: bucketName,
      Key: filePath,
      Body: fileContent,
    };
    return s3.upload(params).promise();
  }
}

export default FileService;