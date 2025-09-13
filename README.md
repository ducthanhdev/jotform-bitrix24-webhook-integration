# Jotform-Bitrix24 Integration API

Ứng dụng API tích hợp Jotform với Bitrix24 CRM, tự động chuyển dữ liệu từ form Jotform sang Bitrix24 Contact module.

## 🚀 Tính năng

- ✅ **Webhook Integration**: Nhận dữ liệu tự động từ Jotform
- ✅ **Contact Management**: Tạo mới và cập nhật contact trong Bitrix24
- ✅ **Field Mapping**: Xử lý thông minh dữ liệu từ Jotform (object → string)
- ✅ **Error Handling**: Xử lý lỗi và logging chi tiết
- ✅ **TypeScript**: Code type-safe và maintainable
- ✅ **Clean Architecture**: Tách biệt services, controllers, routes

## 📋 Yêu cầu hệ thống

- Node.js >= 16.0.0
- npm >= 8.0.0
- TypeScript >= 4.5.0
- Tài khoản Jotform (miễn phí)
- Tài khoản Bitrix24 (miễn phí)

## 🛠️ Cài đặt

### 1. Clone repository
```bash
git clone <repository-url>
cd node-ts-starter
```

### 2. Cài đặt dependencies
```bash
npm install
```

### 3. Cấu hình environment variables
```bash
# Copy file .env.example
cp .env.example .env

# Chỉnh sửa file .env với thông tin thực tế
PORT=3000
NODE_ENV=development
JOTFORM_API_KEY=your_jotform_api_key_here
BITRIX_WEBHOOK_URL=your_bitrix_webhook_url_here
```

### 4. Chạy ứng dụng
```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

## 🔧 Cấu hình Jotform

### 1. Tạo tài khoản Jotform
1. Truy cập [https://www.jotform.com](https://www.jotform.com)
2. Đăng ký tài khoản miễn phí
3. Xác thực email

### 2. Lấy API Key
1. Đăng nhập Jotform
2. Vào **My Account** → **API**
3. Click **Create New Key**
4. Copy API Key và paste vào file `.env`

### 3. Tạo form
1. Vào **My Forms** → **Create Form**
2. Thêm các trường:
   - **Full Name** (control_fullname)
   - **Phone Number** (control_phone)
   - **Email** (control_email)
3. Publish form và lưu **Form ID**

### 4. Cấu hình webhook
1. Vào form đã tạo
2. **Settings** → **Webhooks**
3. **Add New Webhook**
4. **Webhook URL**: `https://your-domain.com/api/integration/webhook/jotform`
5. **Method**: POST
6. **Save** webhook

## 🔧 Cấu hình Bitrix24

### 1. Tạo tài khoản Bitrix24
1. Truy cập [https://www.bitrix24.com](https://www.bitrix24.com)
2. Đăng ký tài khoản miễn phí
3. Chọn **CRM** plan

### 2. Lấy Webhook URL
1. Đăng nhập Bitrix24
2. Vào **Settings** → **Development** → **Webhooks**
3. **Add Webhook**
4. **Webhook Type**: Incoming
5. **Access Rights**: CRM
6. **Event**: OnCrmContactAdd, OnCrmContactUpdate
7. Copy **Webhook URL** và paste vào file `.env`

### 3. Cấu hình Contact fields
Đảm bảo Contact module có các fields:
- **NAME**: Tên đầy đủ
- **PHONE**: Số điện thoại
- **EMAIL**: Email

## 🚀 Deployment

### 1. Sử dụng ngrok (Development)
```bash
# Cài đặt ngrok
npm install -g ngrok

# Chạy ngrok
ngrok http 3000

# Cập nhật webhook URL trong Jotform
# https://your-ngrok-url.ngrok-free.app/api/integration/webhook/jotform
```

### 2. Sử dụng VPS/Cloud (Production)
```bash
# Build ứng dụng
npm run build

# Chạy production
npm start

# Sử dụng PM2 để quản lý process
npm install -g pm2
pm2 start dist/index.js --name "jotform-bitrix-api"
pm2 save
pm2 startup
```

### 3. Sử dụng Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY dist ./dist
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

## 📚 API Endpoints

### Health Check
```http
GET /api/health
```

### Webhook Jotform
```http
POST /api/integration/webhook/jotform
Content-Type: multipart/form-data
```

### Process Form (Manual)
```http
POST /api/integration/process-form/:formId
```

### Process Submission (Manual)
```http
POST /api/integration/process-submission/:submissionId
```

## 🔍 Testing

### 1. Test webhook
```bash
# Test webhook endpoint
curl -X POST https://your-domain.com/api/integration/webhook/jotform \
  -H "Content-Type: application/json" \
  -d '{"formID": "your_form_id", "submissionID": "test123"}'
```

### 2. Test form processing
```bash
# Test process form
curl -X POST https://your-domain.com/api/integration/process-form/your_form_id
```

### 3. Test health check
```bash
# Test health endpoint
curl https://your-domain.com/api/health
```

## 📝 Logging

Ứng dụng sử dụng Winston logger với các level:
- **info**: Thông tin hoạt động bình thường
- **warn**: Cảnh báo
- **error**: Lỗi

Logs được lưu trong thư mục `logs/`:
- `combined.log`: Tất cả logs
- `error.log`: Chỉ logs lỗi

## 🏗️ Kiến trúc

```
src/
├── config/          # Cấu hình (logger, database)
├── controllers/     # Controllers xử lý request
├── middlewares/     # Middleware (error handling, validation)
├── models/          # Data models và interfaces
├── routes/          # API routes
├── services/        # Business logic
├── utils/           # Utilities (env, helpers)
└── index.ts         # Entry point
```

## 🔧 Troubleshooting

### 1. Webhook không hoạt động
- Kiểm tra ngrok có chạy không
- Kiểm tra webhook URL trong Jotform
- Kiểm tra logs để xem lỗi

### 2. Dữ liệu không sync đến Bitrix24
- Kiểm tra BITRIX_WEBHOOK_URL
- Kiểm tra quyền truy cập webhook
- Kiểm tra field mapping

### 3. Lỗi field mapping
- Kiểm tra cấu trúc dữ liệu từ Jotform
- Cập nhật field mapping trong code
- Kiểm tra logs debug

## 📄 License

MIT License

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## 📞 Support

Nếu gặp vấn đề, vui lòng tạo issue trên GitHub hoặc liên hệ:
- Email: support@example.com
- GitHub Issues: [Link to issues]

---

**Lưu ý**: Đây là ứng dụng demo, trong production cần thêm các tính năng bảo mật như authentication, rate limiting, và validation input.
