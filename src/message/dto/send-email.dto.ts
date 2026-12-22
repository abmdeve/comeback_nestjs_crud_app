import { Address } from 'nodemailer/lib/mailer'

export class SendEmailDto {
    sender?: Address
    recipients: Address | Address[]
    subject: string
    text?: string
    html?: string
}