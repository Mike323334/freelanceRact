# EmailJS Setup Instructions

To make the contact form work and send emails to your personal email (miguelc.23.24.25@gmail.com), you need to set up EmailJS. Follow these steps:

## 1. Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## 2. Set Up Email Service

1. In your EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose your email provider (Gmail, Outlook, etc.)
4. Connect your email account that will send the emails
5. Note down the **Service ID** (something like "service_xxxxx")

## 3. Create Email Template

1. Go to "Email Templates" in your dashboard
2. Click "Create New Template"
3. Set up the template with these variables:
   - `{{from_name}}` - The sender's name
   - `{{from_email}}` - The sender's email
   - `{{subject}}` - The subject line
   - `{{message}}` - The message content
   - `{{to_email}}` - Your email (miguelc.23.24.25@gmail.com)
   - `{{timestamp}}` - When the message was sent

4. Example template content:
   ```
   Subject: {{title}}

   You have received a new message from your website:

   From: {{from_name}} ({{from_email}})
   Sent: {{timestamp}}

   Message:
   {{message}}

   ---
   This email was sent from your portfolio website contact form.
   ```

5. Note down the **Template ID** (something like "template_xxxxx")

## 4. Get Your Public Key

1. Go to "Account" in your dashboard
2. Copy your **Public Key** (something like "xxxxxxxxxxxxxx")

## 5. Update the JavaScript Code

In your `script.js` file, replace the placeholders with your actual IDs:

```javascript
// Replace these lines:
emailjs.init('YOUR_PUBLIC_KEY');
const result = await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);

// With your actual values:
emailjs.init('your_actual_public_key_here');
const result = await emailjs.send('your_service_id_here', 'your_template_id_here', templateParams);
```

## 6. Test the Form

1. Deploy your website to Firebase
2. Fill out the contact form and submit it
3. Check your email (miguelc.23.24.25@gmail.com) for the message
4. Also check your EmailJS dashboard for sent emails

## Important Notes

- **Free Plan Limits**: EmailJS free plan allows 200 emails per month
- **Security**: Never commit your EmailJS credentials to version control
- **Rate Limiting**: The form already has client-side rate limiting (30 seconds between submissions)
- **Spam Protection**: EmailJS provides basic spam protection

## Troubleshooting

If emails aren't being sent:
1. Check your browser console for errors
2. Verify all IDs are correct
3. Make sure your email service is properly connected
4. Check your EmailJS dashboard for any error messages

## Alternative Options

If you prefer not to use EmailJS, other client-side email services include:
- Formspree (formspree.io)
- Netlify Forms (but requires Netlify hosting)
- Custom backend solution (requires server/Node.js)

Let me know if you need help with any of these steps!
