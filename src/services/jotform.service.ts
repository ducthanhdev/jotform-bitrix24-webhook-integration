import axios from 'axios';
import logger from '../config/logger';
import { JotformSubmission, ContactData } from '../models/contact.interface';

// Jotform API service
export class JotformService {
  private readonly apiKey: string;
  private readonly baseUrl: string = 'https://api.jotform.com';

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error('Jotform API key is required');
    }
    this.apiKey = apiKey;
  }

  // Lấy danh sách submissions từ form
  async getSubmissions(formId: string, limit: number = 10): Promise<JotformSubmission[]> {
    try {
      const response = await axios.get(`${this.baseUrl}/form/${formId}/submissions`, {
        params: {
          apiKey: this.apiKey,
          limit,
          orderby: 'created_at',
          filter: JSON.stringify({ 'created_at:gt': new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() })
        }
      });

      if (response.data.responseCode === 200) {
        logger.info(`Retrieved ${response.data.content.length} submissions from Jotform`);
        return response.data.content;
      } else {
        throw new Error(`Jotform API error: ${response.data.message}`);
      }
    } catch (error) {
      logger.error('Error fetching submissions from Jotform:', error);
      throw error;
    }
  }

  // Lấy chi tiết một submission
  async getSubmission(submissionId: string): Promise<JotformSubmission> {
    try {
      const response = await axios.get(`${this.baseUrl}/submission/${submissionId}`, {
        params: {
          apiKey: this.apiKey
        }
      });

      if (response.data.responseCode === 200) {
        return response.data.content;
      } else {
        throw new Error(`Jotform API error: ${response.data.message}`);
      }
    } catch (error) {
      logger.error(`Error fetching submission ${submissionId}:`, error);
      throw error;
    }
  }

  // Chuyển đổi dữ liệu Jotform sang ContactData
  extractContactData(submission: JotformSubmission): ContactData | null {
    try {
      const answers = submission.answers;
      
      let name = '';
      let phone = '';
      let email = '';

      // Parse answers từ Jotform
      for (const key in answers) {
        const answer = answers[key];
        
        // Xử lý object/array data
        let answerValue: any = answer.answer;
        if (Array.isArray(answerValue)) {
          answerValue = answerValue.join(' ');
        } else if (typeof answerValue === 'object' && answerValue !== null) {
          if (answerValue.first && answerValue.last) {
            answerValue = `${answerValue.first} ${answerValue.last}`.trim();
          } else if (answerValue.full) {
            answerValue = answerValue.full;
          } else {
            answerValue = JSON.stringify(answerValue);
          }
        }
        
        // Map fields
        if (answer.name.toLowerCase().includes('name') || answer.name.toLowerCase().includes('họ')) {
          name = answerValue;
        } else if (answer.name.toLowerCase().includes('phone') || answer.name.toLowerCase().includes('điện thoại')) {
          phone = answerValue;
        } else if (answer.name.toLowerCase().includes('email')) {
          email = answerValue;
        }
      }
      
      // Validate data
      if (!name || !phone || !email) {
        logger.warn(`Incomplete contact data in submission ${submission.id}:`, { name, phone, email });
        return null;
      }

      return { name, phone, email };
    } catch (error) {
      logger.error('Error extracting contact data:', error);
      return null;
    }
  }
}
