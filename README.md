# GCSE Mathematics Contact Backend

Backend API for handling contact form submissions from the GCSE Mathematics website.

## Features

- 📧 Sends contact form submissions to drgdswfrgg@gmail.com
- 🔒 Rate limiting (5 requests per 15 minutes)
- 🛡️ CORS protection
- ✅ Email validation
- 🎨 Beautiful HTML email templates

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Gmail App Password

You need a Gmail App Password to send emails:

1. Go to https://myaccount.google.com/security
2. Enable **2-Step Verification**
3. Go to https://myaccount.google.com/apppasswords
4. Select "Mail" and your device
5. Copy the 16-character password

### 3. Set Environment Variables

Create a `.env` file:

```env
EMAIL_USER=drgdswfrgg@gmail.com
EMAIL_PASSWORD=your_16_char_app_password
PORT=3000
```

### 4. Run Locally

```bash
npm start
```

Server will run on http://localhost:3000

## Deploy to Render.com

### 1. Create New Web Service

1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository (or upload files)

### 2. Configure Service

- **Name**: gcse-math-contact-api
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `npm start`

### 3. Add Environment Variables

In Render dashboard, add:
- `EMAIL_USER`: drgdswfrgg@gmail.com
- `EMAIL_PASSWORD`: your_gmail_app_password

### 4. Deploy

Click "Create Web Service" and wait for deployment.

Your API will be live at: `https://gcse-math-contact-api.onrender.com`

## API Endpoints

### GET /
Health check endpoint

**Response:**
```json
{
  "status": "ok",
  "message": "GCSE Mathematics Contact API is running",
  "timestamp": "2026-12-31T01:43:00.000Z"
}
```

### POST /api/contact
Submit contact form

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "message": "Your message here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

## Security

- Rate limiting: 5 requests per 15 minutes per IP
- CORS enabled only for gcse-mathematics.vercel.app
- Helmet.js for security headers
- Input validation and sanitization

## Author

Sam314 (drgdswfrgg@gmail.com)
