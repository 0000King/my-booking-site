// api/book.js
export default function handler(req, res) {
  if (req.method === 'POST') {
    const { name, phone, vendor, slot } = req.body;
    
    // Log to console (visible in Vercel logs)
    console.log(`New Booking: ${name} (${phone}) for ${vendor} at ${slot}`);
    
    // Here you could add code to insert into MySQL or Trigger n8n Webhook
    
    res.status(200).json({ message: 'Booking Successful', id: Date.now() });
  } else {
    res.status(405).json({ message: 'Method Not Allowed' });
  }
}
