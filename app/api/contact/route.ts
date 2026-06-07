import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, goal, message } = body

    // Basic validation
    if (!name || !email || !goal || !message) {
      return NextResponse.json(
        { error: 'All fields are required.' },
        { status: 400 }
      )
    }

    const goalLabels: Record<string, string> = {
      'weight-loss': 'Weight Loss',
      'muscle-gain': 'Muscle & Strength Gain',
      'athletic-performance': 'Athletic Performance',
      'general-fitness': 'General Fitness & Health',
      'lifestyle': 'Lifestyle & Habit Change',
      'other': 'Other',
    }

    const goalLabel = goalLabels[goal] ?? goal

    const { error } = await resend.emails.send({
      from: 'Meridian Contact Form <onboarding@resend.dev>', // change to your verified domain later
      to: process.env.CONTACT_EMAIL!,
      replyTo: email,
      subject: `New inquiry from ${name} — ${goalLabel}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <div style="border-bottom: 1px solid #e5e5e5; padding-bottom: 24px; margin-bottom: 24px;">
            <h1 style="font-size: 28px; font-weight: 300; margin: 0 0 4px 0;">New Contact Form Submission</h1>
            <p style="font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: #888; margin: 0;">Meridian Coaching</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #888; width: 140px; vertical-align: top;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #888; vertical-align: top;">Email</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px;"><a href="mailto:${email}" style="color: #1a1a1a;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #888; vertical-align: top;">Primary Goal</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px;">${goalLabel}</td>
            </tr>
          </table>

          <div style="margin-bottom: 32px;">
            <p style="font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #888; margin: 0 0 12px 0;">Message</p>
            <p style="font-size: 14px; line-height: 1.7; white-space: pre-wrap; margin: 0;">${message}</p>
          </div>

          <div style="border-top: 1px solid #e5e5e5; padding-top: 20px;">
            <a href="mailto:${email}" style="display: inline-block; background: #1a1a1a; color: #fff; text-decoration: none; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; padding: 14px 28px;">Reply to ${name}</a>
          </div>
        </div>
      `,
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 })
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err) {
    console.error('Contact route error:', err)
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 })
  }
}