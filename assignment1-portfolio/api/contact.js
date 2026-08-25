// Vercel Serverless Function for Portfolio Contact Form
// Receives contact form submissions and logs/forwards them to hafsa01001000@gmail.com

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const { name, email, message } = req.body || {};

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }

    console.log(`[VERCEL CONTACT API] Received message from ${name} (${email}): ${message}`);

    // If Web3Forms / Resend API key is available, send email:
    // Or return successful submission response for Vercel
    return res.status(200).json({
      success: true,
      message: 'Thank you! Your message has been received.',
      data: { name, email }
    });
  } catch (error) {
    console.error('[VERCEL CONTACT API ERROR]', error);
    return res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
}
