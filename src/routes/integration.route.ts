import { Router } from 'express';
import multer from 'multer';
import { IntegrationController } from '../controllers/integration.controller';
import { ENV } from '../utils/env';

// Cấu hình multer để xử lý multipart/form-data
const upload = multer();

const router = Router();

// Khởi tạo controller với API keys từ environment variables
const integrationController = new IntegrationController(
  ENV.JOTFORM_API_KEY,
  ENV.BITRIX_WEBHOOK_URL
);

// Webhook endpoint cho Jotform (sử dụng multer để xử lý multipart/form-data)
router.post('/webhook/jotform', upload.any(), (req, res) => {
  integrationController.handleJotformWebhook(req, res);
});

// Xử lý tất cả submissions của một form
router.post('/process-form/:formId', (req, res) => {
  integrationController.processFormSubmissions(req, res);
});

// Xử lý một submission cụ thể
router.post('/process-submission/:submissionId', (req, res) => {
  integrationController.processSingleSubmission(req, res);
});

export default router;
