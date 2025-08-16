import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  auth: {
    user: 'your_email@example.com',
    pass: 'your_email_password'
  }
});

export class EmailService {
  static async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await transporter.sendMail({ from: 'no-reply@example.com', to, subject, text });
      Logger.info('Email sent successfully');
    } catch (error) {
      Logger.error('Error sending email:', error);
      throw error;
    }
  }
}
