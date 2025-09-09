import clientPromise from '@/lib/db';
import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    console.log('=== Contact Form Submission Started ===');
    
    const { name, email, subject, message } = await request.json();
    console.log('Form data received:', { name, email, subject: subject?.substring(0, 20) + '...' });

    // Validate required fields
    if (!name || !email || !subject || !message) {
      console.log('Validation failed: Missing required fields');
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      console.log('Validation failed: Invalid email format');
      return NextResponse.json({ error: 'Invalid email format' }, { status: 400 });
    }

    // Validate environment variables
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Configuration error: Missing email credentials');
      return NextResponse.json({
        error: 'Email service not configured properly. Please check server configuration.'
      }, { status: 500 });
    }

    // Connect to MongoDB using clientPromise
    console.log('Connecting to database...');
    try {
      const client = await clientPromise;
      const db = client.db(process.env.DB_NAME || 'portfolioDB');
      
      // Save to database
      console.log('Saving message to database...');
      await db.collection('messages').insertOne({
        name,
        email,
        subject,
        message,
        createdAt: new Date(),
      });
      console.log('Message saved to database successfully');
    } catch (dbError) {
      console.error('Database error:', dbError);
      // Continue with email sending even if database fails
    }

    // Create transporter
    console.log('Setting up email transporter...');
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: false // Set to true in production with proper certificates
      }
    });

    // Verify transporter configuration
    try {
      await transporter.verify();
      console.log('Email transporter verified successfully');
    } catch (verifyError) {
      console.error('Email transporter verification failed:', verifyError);
      return NextResponse.json({
        error: 'Email service configuration error. Please check server configuration.'
      }, { status: 500 });
    }

    // Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL || 'makamemawe10@gmail.com',
      subject: `Contact Form: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">New Contact Form Submission</h2>
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
          </div>
          <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h3 style="color: #374151; margin-top: 0;">Message:</h3>
            <p style="line-height: 1.6; color: #4b5563;">${message}</p>
          </div>
          <div style="margin-top: 20px; padding: 15px; background-color: #ecfdf5; border-radius: 8px; border-left: 4px solid #10b981;">
            <p style="margin: 0; color: #065f46; font-size: 14px;">
              This message was sent from your portfolio contact form.
            </p>
          </div>
        </div>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        
        Message:
        ${message}
        
        This message was sent from your portfolio contact form.
      `,
    };

    // Send email
    console.log('Sending email to:', process.env.CONTACT_EMAIL || 'makamemawe10@gmail.com');
    await transporter.sendMail(mailOptions);
    console.log(`Contact form submitted by ${email} - Subject: ${subject}`);
    
    return NextResponse.json({ message: 'Message saved and email sent successfully' }, { status: 200 });

  } catch (error) {
    console.error('=== Contact Form Error ===');
    console.error('Error details:', {
      name: error.name,
      code: error.code,
      message: error.message,
      stack: error.stack
    });

    // Check error types and return appropriate responses
    if (error.name === 'MongoNetworkError' || error.name === 'MongoServerSelectionError') {
      return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
    }

    // Nodemailer errors
    if (error.code === 'EAUTH') {
      return NextResponse.json({
        error: 'Email authentication failed. Please check email credentials.'
      }, { status: 500 });
    } else if (error.code === 'ENOTFOUND') {
      return NextResponse.json({
        error: 'Email service unavailable. Please check email configuration.'
      }, { status: 503 });
    } else if (error.code === 'ECONNREFUSED') {
      return NextResponse.json({
        error: 'Email service connection refused. Please check email configuration.'
      }, { status: 503 });
    } else if (error.code === 'ESOCKET' || error.code === 'ECONNRESET') {
      return NextResponse.json({
        error: 'Email service connection error. Please try again later.'
      }, { status: 503 });
    } else {
      // Generic error message
      return NextResponse.json({
        error: 'Failed to send message. Please try again later.'
      }, { status: 500 });
    }
  }
}

// Handle GET and other unsupported methods
export async function GET() {
  return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
}
