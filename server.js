const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// Enhanced CORS configuration
app.use(cors({
    origin: [
        'https://gcse-mathematics.vercel.app',
        'https://revision-book-store.vercel.app',
        'http://localhost:3000',
        'http://127.0.0.1:3000'
    ],
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Handle preflight requests
app.options('*', cors());

app.use(express.json());

// Rate limiting - 5 messages per 15 minutes per IP
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    message: { error: 'Too many contact requests. Please try again later.' }
});

// Email transporter configuration with better error handling
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'drgdswfrgg@gmail.com',
        pass: process.env.EMAIL_PASSWORD
    },
    timeout: 10000 // 10 second timeout
});

// Verify transporter on startup
transporter.verify(function(error, success) {
    if (error) {
        console.error('❌ Email transporter error:', error);
        console.error('⚠️ Check EMAIL_PASSWORD environment variable!');
    } else {
        console.log('✓ Email server is ready');
    }
});

// Health check endpoint
app.get('/', (req, res) => {
    res.json({ 
        status: 'ok', 
        message: 'GCSE Mathematics & Revision Book Store Contact API',
        timestamp: new Date().toISOString(),
        allowedOrigins: [
            'https://gcse-mathematics.vercel.app',
            'https://revision-book-store.vercel.app'
        ]
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: 'online',
        message: 'Backend API is running',
        timestamp: new Date().toISOString()
    });
});

// Contact form endpoint
app.post('/api/contact', contactLimiter, async (req, res) => {
    try {
        const { name, email, message, website } = req.body;

        // Validate input
        if (!name || !email || !message) {
            return res.status(400).json({ 
                error: 'All fields are required' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                error: 'Invalid email address' 
            });
        }

        // Check if EMAIL_PASSWORD is configured
        if (!process.env.EMAIL_PASSWORD) {
            console.error('❌ EMAIL_PASSWORD not configured!');
            return res.status(500).json({ 
                error: 'Email service not configured. Contact admin.',
                hint: 'Set EMAIL_PASSWORD environment variable on Render'
            });
        }

        // Determine which website the message came from
        const origin = req.headers.origin || 'Unknown';
        const websiteName = origin.includes('gcse-mathematics') 
            ? 'GCSE Mathematics' 
            : origin.includes('revision-book-store')
            ? 'Revision Book Store'
            : website || 'Website';

        // Prepare email
        const mailOptions = {
            from: process.env.EMAIL_USER || 'drgdswfrgg@gmail.com',
            to: 'drgdswfrgg@gmail.com',
            replyTo: email,
            subject: `📚 ${websiteName}: Message from ${name}`,
            html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 3px solid #1a2744;">
                    <h2 style="color: #1a2744; border-bottom: 3px solid #ffd932; padding-bottom: 10px;">
                        New Contact Form Submission
                    </h2>
                    
                    <div style="background: #faf8f3; padding: 20px; margin: 20px 0;">
                        <p style="margin: 10px 0;"><strong>Website:</strong> ${websiteName}</p>
                        <p style="margin: 10px 0;"><strong>From:</strong> ${name}</p>
                        <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
                        <p style="margin: 10px 0;"><strong>Date:</strong> ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}</p>
                        <p style="margin: 10px 0;"><strong>Origin:</strong> ${origin}</p>
                    </div>
                    
                    <div style="background: white; padding: 20px; border-left: 4px solid #1a2744;">
                        <h3 style="color: #1a2744; margin-top: 0;">Message:</h3>
                        <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
                    </div>
                    
                    <div style="margin-top: 20px; padding: 15px; background: #d1fae5; border-left: 4px solid #059669;">
                        <p style="margin: 0; color: #059669; font-weight: bold;">
                            💡 Reply directly to this email to respond to ${name}
                        </p>
                    </div>
                    
                    <footer style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #1a2744; text-align: center; color: #666; font-size: 12px;">
                        <p>Sent from ${websiteName} Contact Form</p>
                        <p>${origin}</p>
                    </footer>
                </div>
            `,
            text: `
New Contact Form Submission

Website: ${websiteName}
From: ${name}
Email: ${email}
Date: ${new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' })}
Origin: ${origin}

Message:
${message}

---
Reply to this email to respond to ${name}
Sent from: ${origin}
            `
        };

        // Send email
        await transporter.sendMail(mailOptions);

        console.log(`✓ Email sent from ${name} (${email}) via ${websiteName}`);

        res.status(200).json({ 
            success: true, 
            message: 'Message sent successfully' 
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({ 
            error: 'Failed to send message. Please try again later.' 
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Server error:', err);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Contact API server running on port ${PORT}`);
    console.log(`📧 Emails will be sent to: drgdswfrgg@gmail.com`);
    console.log(`🌐 Allowed origins: gcse-mathematics.vercel.app & revision-book-store.vercel.app`);
});
