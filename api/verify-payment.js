const crypto = require('crypto');

const BUNDLE_FILES = [
  { title: '01 · Luxury Vendor Script Kit', type: 'PDF', url: '/product-files/01_PSPL_Luxury_Vendor_Script_Kit.pdf' },
  { title: '02 · Wedding Planning Quickstart Guide', type: 'PDF', url: '/product-files/02_PSPL_Wedding_Planning_Quickstart_Guide.pdf' },
  { title: '03 · Ritual Cheat Sheets (7 Functions)', type: 'PDF', url: '/product-files/03_PSPL_Ritual_Cheat_Sheets.pdf' },
  { title: '04 · Invitation Wording Kit', type: 'PDF', url: '/product-files/04_PSPL_Invitation_Wording_Kit.pdf' },
  { title: '05 · AI Wedding Prompt Pack (29 Prompts)', type: 'PDF', url: '/product-files/05_PSPL_AI_Wedding_Prompt_Pack.pdf' },
  { title: '06 · Luxury Colour Palettes', type: 'PDF', url: '/product-files/06_PSPL_Luxury_Color_Palettes.pdf' },
  { title: '07 · 2-Day Destination Wedding Timeline', type: 'XLSX', url: '/product-files/07_PSPL_2Day_Destination_Wedding_Timeline.xlsx' },
  { title: '08 · Wedding Budget Calculator', type: 'XLSX', url: '/product-files/08_PSPL_Wedding_Budget_Calculator.xlsx' }
];

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    return res.status(500).json({ error: 'Razorpay secret is not configured on server.' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: 'Missing Razorpay payment verification fields.' });
    }

    const expected = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const sigBuf = Buffer.from(String(razorpay_signature), 'utf8');
    const expBuf = Buffer.from(expected, 'utf8');

    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return res.status(400).json({ verified: false, error: 'Invalid payment signature.' });
    }

    return res.status(200).json({
      verified: true,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      downloads: BUNDLE_FILES,
      hubUrl: '/hub'
    });
  } catch (err) {
    return res.status(500).json({ error: 'Server error while verifying payment.' });
  }
};
