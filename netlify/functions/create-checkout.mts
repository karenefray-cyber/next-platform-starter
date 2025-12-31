import type { Context, Config } from "@netlify/functions";

// Product prices in cents (Stripe requires amounts in smallest currency unit)
const productPrices: Record<string, { name: string; priceInCents: number }> = {
  'general-nurse': { name: 'General Nurse Resume', priceInCents: 2000 },              // $20
  'remote-nurse': { name: 'Remote Nurse Resume Template', priceInCents: 3000 },       // $30
  'um-remote-nurse': { name: 'UM Remote Nurse Resume Template', priceInCents: 4000 }, // $40
  'cover-letter-template': { name: 'Cover Letter Template', priceInCents: 1000 },     // $10
  'self-paced-special': { name: 'Self Paced Special', priceInCents: 8000 },           // $80
  'resume-building-101': { name: 'Resume Building 101', priceInCents: 20000 },        // $200
  'interview-skills-101': { name: 'Interview Skills 101', priceInCents: 10000 },      // $100
};

interface CartItem {
  id: string;
  title: string;
  priceValue: number;
  quantity: number;
}

interface CheckoutRequest {
  items: CartItem[];
  successUrl?: string;
  cancelUrl?: string;
}

export default async (req: Request, context: Context) => {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const body: CheckoutRequest = await req.json();
    const { items, successUrl, cancelUrl } = body;

    // Validate request
    if (!items || !Array.isArray(items) || items.length === 0) {
      return new Response(JSON.stringify({ error: 'No items provided' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get Stripe secret key from environment
    const stripeSecretKey = Netlify.env.get('STRIPE_SECRET_KEY');
    if (!stripeSecretKey) {
      console.error('STRIPE_SECRET_KEY environment variable is not set. Please configure it in Netlify dashboard: Site Settings > Environment variables');
      return new Response(JSON.stringify({
        error: 'Payment system setup required. Please contact the site administrator.',
        details: 'STRIPE_SECRET_KEY environment variable is not configured'
      }), {
        status: 503,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Build line items for Stripe Checkout
    const lineItems = items.map((item) => {
      const productInfo = productPrices[item.id];

      // Use product info if available, otherwise fall back to cart data
      const name = productInfo?.name || item.title;
      const unitAmount = productInfo?.priceInCents || item.priceValue * 100;

      return {
        price_data: {
          currency: 'usd',
          product_data: {
            name: name,
          },
          unit_amount: unitAmount,
        },
        quantity: item.quantity || 1,
      };
    });

    // Get the origin for success/cancel URLs
    // Use request headers first, then fall back to Netlify URL environment variable
    const siteUrl = Netlify.env.get('URL') || '';
    const origin = req.headers.get('origin') || req.headers.get('referer')?.replace(/\/[^/]*$/, '') || siteUrl;

    // Create Stripe Checkout Session using the API directly
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: buildStripeFormData({
        mode: 'payment',
        success_url: successUrl || `${origin}/thank-you`,
        cancel_url: cancelUrl || `${origin}/cart`,
        line_items: lineItems,
      }),
    });

    const session = await response.json();

    if (!response.ok) {
      console.error('Stripe API error:', session);
      return new Response(JSON.stringify({ error: session.error?.message || 'Failed to create checkout session' }), {
        status: response.status,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Return the checkout URL
    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

// Helper function to build Stripe API form data
function buildStripeFormData(data: {
  mode: string;
  success_url: string;
  cancel_url: string;
  line_items: Array<{
    price_data: {
      currency: string;
      product_data: { name: string };
      unit_amount: number;
    };
    quantity: number;
  }>;
}): string {
  const params = new URLSearchParams();
  params.append('mode', data.mode);
  params.append('success_url', data.success_url);
  params.append('cancel_url', data.cancel_url);

  data.line_items.forEach((item, index) => {
    params.append(`line_items[${index}][price_data][currency]`, item.price_data.currency);
    params.append(`line_items[${index}][price_data][product_data][name]`, item.price_data.product_data.name);
    params.append(`line_items[${index}][price_data][unit_amount]`, item.price_data.unit_amount.toString());
    params.append(`line_items[${index}][quantity]`, item.quantity.toString());
  });

  return params.toString();
}

export const config: Config = {
  path: "/api/create-checkout",
};
