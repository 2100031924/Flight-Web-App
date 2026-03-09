/**
 * Email Service
 * Handles sending emails for booking confirmations, etc.
 */

const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

/**
 * Send booking confirmation email
 */
const sendBookingConfirmation = async (user, booking, flight) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@skyvoyage.com',
      to: user.email,
      subject: `Booking Confirmation - SkyVoyage #${booking.id}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .booking-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .detail-row:last-child { border-bottom: none; }
            .label { font-weight: bold; color: #666; }
            .value { color: #333; }
            .footer { text-align: center; margin-top: 20px; color: #888; font-size: 12px; }
            .btn { display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 20px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✈️ SkyVoyage</h1>
              <p>Booking Confirmed!</p>
            </div>
            <div class="content">
              <h2>Dear ${user.name},</h2>
              <p>Thank you for booking with SkyVoyage. Your flight has been confirmed!</p>

              <div class="booking-details">
                <h3>Booking Details</h3>
                <div class="detail-row">
                  <span class="label">Booking ID:</span>
                  <span class="value">#${booking.id}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Booking Reference:</span>
                  <span class="value">${booking.booking_reference || 'N/A'}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Status:</span>
                  <span class="value" style="color: green;">Confirmed ✓</span>
                </div>
              </div>

              <div class="booking-details">
                <h3>Flight Details</h3>
                <div class="detail-row">
                  <span class="label">Airline:</span>
                  <span class="value">${flight.airline}</span>
                </div>
                <div class="detail-row">
                  <span class="label">From:</span>
                  <span class="value">${flight.source}</span>
                </div>
                <div class="detail-row">
                  <span class="label">To:</span>
                  <span class="value">${flight.destination}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Passengers:</span>
                  <span class="value">${booking.passengers}</span>
                </div>
                <div class="detail-row">
                  <span class="label">Total Paid:</span>
                  <span class="value" style="font-size: 18px; font-weight: bold; color: #3b82f6;">$${booking.total_price}</span>
                </div>
              </div>

              <p>Please arrive at the airport at least 2 hours before your flight for domestic flights and 3 hours for international flights.</p>

              <div class="footer">
                <p>© 2024 SkyVoyage. All rights reserved.</p>
                <p>This is an automated email. Please do not reply.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Booking confirmation email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error('Error sending booking confirmation email:', error);
    return false;
  }
};

/**
 * Send booking cancellation email
 */
const sendCancellationEmail = async (user, booking, flight) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@skyvoyage.com',
      to: user.email,
      subject: `Booking Cancellation - SkyVoyage #${booking.id}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #dc2626; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .footer { text-align: center; margin-top: 20px; color: #888; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✈️ SkyVoyage</h1>
              <p>Booking Cancelled</p>
            </div>
            <div class="content">
              <h2>Dear ${user.name},</h2>
              <p>Your booking has been cancelled as requested.</p>

              <h3>Cancelled Booking Details</h3>
              <p><strong>Booking ID:</strong> #${booking.id}</p>
              <p><strong>Flight:</strong> ${flight.source} → ${flight.destination}</p>
              <p><strong>Airline:</strong> ${flight.airline}</p>
              <p><strong>Refund Amount:</strong> $${booking.total_price}</p>

              <p>Your refund will be processed within 5-7 business days.</p>

              <div class="footer">
                <p>© 2024 SkyVoyage. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Cancellation email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error('Error sending cancellation email:', error);
    return false;
  }
};

/**
 * Send welcome email
 */
const sendWelcomeEmail = async (user) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@skyvoyage.com',
      to: user.email,
      subject: 'Welcome to SkyVoyage!',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e40af, #3b82f6); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .footer { text-align: center; margin-top: 20px; color: #888; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✈️ Welcome to SkyVoyage!</h1>
            </div>
            <div class="content">
              <h2>Dear ${user.name},</h2>
              <p>Welcome to SkyVoyage! We're excited to have you on board.</p>

              <p>With SkyVoyage, you can:</p>
              <ul>
                <li>Search and book flights at the best prices</li>
                <li>Find great hotel deals</li>
                <li>Rent cars for your journey</li>
                <li>Get exclusive travel deals</li>
              </ul>

              <p>Start exploring today!</p>

              <div class="footer">
                <p>© 2024 SkyVoyage. All rights reserved.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to ${user.email}`);
    return true;
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return false;
  }
};

module.exports = {
  sendBookingConfirmation,
  sendCancellationEmail,
  sendWelcomeEmail
};
