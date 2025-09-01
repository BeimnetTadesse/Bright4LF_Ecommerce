// app/api/exchange-rate/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { currencyCode } = await request.json();
    const apiKey = process.env.EXCHANGE_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    const apiUrl = `https://v6.exchangerate-api.com/v6/${apiKey}/latest/USD`;
    
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`API responded with status ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data.result === 'success' && data.conversion_rates) {
      const rate = data.conversion_rates[currencyCode];
      
      if (rate && typeof rate === 'number' && rate > 0) {
        return NextResponse.json({ rate });
      }
    }
    
    return NextResponse.json(
      { error: 'Currency not found' },
      { status: 404 }
    );
  } catch (error) {
    console.error('Exchange rate API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch exchange rate' },
      { status: 500 }
    );
  }
}