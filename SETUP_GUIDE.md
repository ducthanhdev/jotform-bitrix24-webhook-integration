# Hướng dẫn Setup Chi tiết

## 📋 Bước 1: Thiết lập Jotform

### 1.1 Tạo tài khoản Jotform
1. Truy cập [https://www.jotform.com](https://www.jotform.com)
2. Click **"Sign Up Free"**
3. Điền thông tin:
   - **Email**: your-email@example.com
   - **Password**: your-password
   - **Full Name**: Your Name
4. Click **"Create My Account"**
5. Xác thực email qua link được gửi

### 1.2 Lấy API Key
1. Đăng nhập Jotform
2. Click **"My Account"** (góc trên bên phải)
3. Chọn **"API"** từ menu
4. Click **"Create New Key"**
5. Điền thông tin:
   - **Key Name**: "Bitrix24 Integration"
   - **Description**: "API key for Bitrix24 integration"
6. Click **"Create Key"**
7. **Copy API Key** và lưu vào file `.env`

### 1.3 Tạo form
1. Vào **"My Forms"** → **"Create Form"**
2. Chọn **"Start from Scratch"**
3. Thêm các trường:

#### Trường 1: Full Name
- **Field Type**: "Name"
- **Field Label**: "Họ và tên (Full Name)"
- **Required**: ✅ Yes

#### Trường 2: Phone Number
- **Field Type**: "Phone Number"
- **Field Label**: "Số điện thoại (Phone Number)"
- **Required**: ✅ Yes

#### Trường 3: Email
- **Field Type**: "Email"
- **Field Label**: "Email"
- **Required**: ✅ Yes

4. **Publish Form**
5. **Copy Form ID** từ URL: `https://form.jotform.com/FORM_ID`

### 1.4 Cấu hình webhook
1. Vào form đã tạo
2. Click **"Settings"** → **"Webhooks"**
3. Click **"Add New Webhook"**
4. Điền thông tin:
   - **Webhook URL**: `https://your-domain.com/api/integration/webhook/jotform`
   - **Method**: POST
5. Click **"Save"**
6. Click **"COMPLETE INTEGRATION"**

## 📋 Bước 2: Thiết lập Bitrix24

### 2.1 Tạo tài khoản Bitrix24
1. Truy cập [https://www.bitrix24.com](https://www.bitrix24.com)
2. Click **"Get Started Free"**
3. Chọn **"CRM"** plan
4. Điền thông tin:
   - **Company Name**: Your Company
   - **Your Name**: Your Name
   - **Email**: your-email@example.com
   - **Phone**: Your Phone
5. Click **"Create My Bitrix24"**

### 2.2 Lấy Webhook URL
1. Đăng nhập Bitrix24
2. Click **"Settings"** (⚙️) → **"Development"**
3. Chọn **"Webhooks"**
4. Click **"Add Webhook"**
5. Điền thông tin:
   - **Webhook Type**: "Incoming"
   - **Access Rights**: "CRM"
   - **Event**: "OnCrmContactAdd, OnCrmContactUpdate"
   - **Description**: "Jotform Integration Webhook"
6. Click **"Save"**
7. **Copy Webhook URL** và lưu vào file `.env`

### 2.3 Cấu hình Contact fields
1. Vào **"CRM"** → **"Contacts"**
2. Click **"Settings"** → **"Fields"**
3. Đảm bảo có các fields:
   - **NAME**: Tên đầy đủ
   - **PHONE**: Số điện thoại
   - **EMAIL**: Email

## 📋 Bước 3: Cài đặt ứng dụng

### 3.1 Cài đặt Node.js
1. Truy cập [https://nodejs.org](https://nodejs.org)
2. Download **LTS version** (>= 16.0.0)
3. Cài đặt với default settings
4. Kiểm tra: `node --version` và `npm --version`

### 3.2 Clone và cài đặt
```bash
# Clone repository
git clone <repository-url>
cd node-ts-starter

# Cài đặt dependencies
npm install

# Copy file environment
cp .env.example .env
```

### 3.3 Cấu hình environment
Chỉnh sửa file `.env`:
```env
PORT=3000
NODE_ENV=development
JOTFORM_API_KEY=your_jotform_api_key_here
BITRIX_WEBHOOK_URL=your_bitrix_webhook_url_here
```

### 3.4 Chạy ứng dụng
```bash
# Development mode
npm run dev

# Production mode
npm run build
npm start
```

## 📋 Bước 4: Testing

### 4.1 Test với ngrok (Development)
```bash
# Cài đặt ngrok
npm install -g ngrok

# Chạy ngrok
ngrok http 3000

# Cập nhật webhook URL trong Jotform
# https://your-ngrok-url.ngrok-free.app/api/integration/webhook/jotform
```

### 4.2 Test form submission
1. Mở form Jotform
2. Điền thông tin:
   - **Họ và tên**: "Nguyễn Văn A"
   - **Số điện thoại**: "(012) 345-6789"
   - **Email**: "test@example.com"
3. Click **"Submit"**
4. Kiểm tra logs trong terminal
5. Kiểm tra contact trong Bitrix24

### 4.3 Test API endpoints
```bash
# Health check
curl http://localhost:3000/api/health

# Process form manually
curl -X POST http://localhost:3000/api/integration/process-form/YOUR_FORM_ID

# Process submission manually
curl -X POST http://localhost:3000/api/integration/process-submission/YOUR_SUBMISSION_ID
```

## 🔧 Troubleshooting

### Lỗi thường gặp:

#### 1. "Missing environment variable"
- Kiểm tra file `.env` có tồn tại không
- Kiểm tra các biến môi trường có đúng không

#### 2. "Jotform API error"
- Kiểm tra API key có đúng không
- Kiểm tra form ID có đúng không

#### 3. "Bitrix24 webhook error"
- Kiểm tra webhook URL có đúng không
- Kiểm tra quyền truy cập webhook

#### 4. "Webhook không hoạt động"
- Kiểm tra ngrok có chạy không
- Kiểm tra webhook URL trong Jotform
- Kiểm tra logs để xem lỗi

#### 5. "Field mapping error"
- Kiểm tra cấu trúc dữ liệu từ Jotform
- Cập nhật field mapping trong code

## 📞 Support

Nếu gặp vấn đề:
1. Kiểm tra logs trong thư mục `logs/`
2. Tạo issue trên GitHub
3. Liên hệ support: support@example.com

---

**Lưu ý**: Đây là hướng dẫn setup cơ bản. Trong production cần thêm các tính năng bảo mật và monitoring.
