# Contact Form Setup Instructions

This document provides instructions for setting up the contact form functionality in your portfolio website.

## Prerequisites

1. A Gmail account (or another email service)
2. Node.js and npm installed
3. MongoDB installed and running locally (for message storage)

## Email Configuration

### Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication**:
   - Go to your Google Account settings
   - Navigate to Security > 2-Step Verification
   - Enable 2-Step Verification if not already enabled

2. **Generate an App Password**:
   - In your Google Account, go to Security > App passwords
   - Select "Mail" as the app
   - Select your device or select "Other" and name it "Portfolio Contact Form"
   - Copy the generated 16-character password

3. **Update Environment Variables**:
   In your `.env.local` file, update the following:
   ```
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-generated-app-password
   CONTACT_EMAIL=your-email@gmail.com  # Where you want to receive messages
   ```

### Alternative Email Services

If you prefer not to use Gmail, you can configure other email services:

#### Outlook/Hotmail
```
EMAIL_SERVICE=hotmail
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
EMAIL_USER=your-email@outlook.com
EMAIL_PASS=your-password
```

#### Custom SMTP
```
EMAIL_HOST=your-smtp-host.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=your-email@domain.com
EMAIL_PASS=your-password
```

## Database Configuration

The contact form stores messages in MongoDB. Make sure MongoDB is running locally:

1. Install MongoDB locally or use a cloud service
2. Update the MongoDB URI in `.env.local`:
   ```
   MONGODB_URI=mongodb://localhost:27017/portfolioDB
   DB_NAME=portfolioDB
   ```

## Testing the Contact Form

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Navigate to the contact page (usually `/contact`)

3. Fill out the form with:
   - Name: Your name
   - Email: A valid email address
   - Subject: Test message
   - Message: This is a test message

4. Click "Send Message"

5. Check your email for the received message

## Troubleshooting

### Common Issues

1. **Email not sending**:
   - Check that EMAIL_USER and EMAIL_PASS are correctly set
   - Ensure you're using an App Password, not your regular Gmail password
   - Verify that 2-Factor Authentication is enabled

2. **Database connection errors**:
   - Ensure MongoDB is running
   - Check that MONGODB_URI is correct
   - Verify MongoDB is accessible

3. **Form validation errors**:
   - Ensure all fields are filled
   - Check that the email address is valid

### Debugging

To enable detailed logging:

1. Check the terminal where you ran `npm run dev` for console.log messages
2. Look for error messages in the browser's developer console
3. Check your email provider's security settings

## Security Considerations

1. Never commit `.env.local` to version control
2. Use App Passwords instead of regular passwords
3. Consider using OAuth2 for production applications
4. For production, set environment variables in your hosting platform

## Production Deployment

When deploying to production:

1. Set environment variables in your hosting platform (Vercel, Netlify, etc.)
2. Use a production MongoDB instance (MongoDB Atlas, etc.)
3. Consider using a dedicated email service like SendGrid or Mailgun
4. Enable proper SSL/TLS certificates