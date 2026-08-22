import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { SlidingWindowRateLimiter, getClientIp } from '@/lib/rate-limiter';

// Contact form limiter: 5 requests per 5 minutes per client IP
const contactLimiter = new SlidingWindowRateLimiter({
  windowMs: 5 * 60 * 1000,
  maxRequests: 5,
  maxEntries: 5000,
});

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    // 1. Resolve client IP and check sliding-window rate limit
    const headersList = await headers();
    const clientIp = getClientIp(headersList);

    const rateLimit = contactLimiter.check(clientIp);
    const rateLimitHeaders = contactLimiter.getHeaders(rateLimit);

    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error: `Too many submissions. Please wait ${rateLimit.retryAfter} seconds before trying again.`,
        },
        {
          status: 429,
          headers: rateLimitHeaders,
        }
      );
    }

    // 2. Parse request body safely
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON request body.' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    // Honeypot spam trap (silent success if bot fills hidden field)
    if (body.website || body.honeypot || body._gotcha) {
      return NextResponse.json({ success: true }, { headers: rateLimitHeaders });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    // 3. Validate input requirements and limits
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    if (name.length > 100) {
      return NextResponse.json(
        { error: 'Name cannot exceed 100 characters.' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    if (message.length > 3000) {
      return NextResponse.json(
        { error: 'Message cannot exceed 3000 characters.' },
        { status: 400, headers: rateLimitHeaders }
      );
    }

    // 4. Check Telegram bot server configuration
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!botToken || !chatId) {
      console.error('Telegram Bot Token or Chat ID is not configured.');
      return NextResponse.json(
        { error: 'Server configuration error.' },
        { status: 500, headers: rateLimitHeaders }
      );
    }

    // 5. Safely format and send message to Telegram
    const formattedText = `📬 <b>New Portfolio Message</b>\n\n<b>Name:</b> ${escapeHtml(name)}\n<b>Email:</b> ${escapeHtml(email)}\n\n<b>Message:</b>\n${escapeHtml(message)}`;
    const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const res = await fetch(telegramUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: formattedText,
        parse_mode: 'HTML',
      }),
    });

    const data = await res.json();

    if (!res.ok || !data.ok) {
      console.error('Telegram API Error:', data);
      return NextResponse.json(
        { error: 'Failed to send message. Please try again later.' },
        { status: 500, headers: rateLimitHeaders }
      );
    }

    return NextResponse.json({ success: true }, { headers: rateLimitHeaders });
  } catch (error: unknown) {
    console.error('API Contact Route Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}


