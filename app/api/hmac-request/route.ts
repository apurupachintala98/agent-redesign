import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const { endpoint, method = 'GET', body } = await request.json()

    const hmacSecret = process.env.HMAC_SECRET_KEY
    if (!hmacSecret) {
      return NextResponse.json({ error: 'HMAC_SECRET_KEY not configured' }, { status: 500 })
    }

    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL
    if (!baseUrl) {
      return NextResponse.json({ error: 'API_BASE_URL not configured' }, { status: 500 })
    }

    // Create HMAC signature
    const timestamp = Math.floor(Date.now() / 1000)
    const nonce = crypto.randomBytes(16).toString('hex')

    // Prepare message for signing
    let messageToSign = `${method}|${endpoint}|${timestamp}|${nonce}`
    if (body) {
      messageToSign += `|${JSON.stringify(body)}`
    }

    // Create HMAC SHA256 signature
    const signature = crypto
      .createHmac('sha256', hmacSecret)
      .update(messageToSign)
      .digest('hex')

    // Make the API call with HMAC headers
    const fullUrl = `${baseUrl}${endpoint}`
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'X-HMAC-Signature': signature,
      'X-HMAC-Timestamp': timestamp.toString(),
      'X-HMAC-Nonce': nonce,
    }

    const response = await fetch(fullUrl, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.message || 'API request failed' }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('[v0] HMAC API error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'An error occurred' },
      { status: 500 }
    )
  }
}
