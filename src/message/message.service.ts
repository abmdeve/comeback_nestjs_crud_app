import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createTransport, SendMailOptions, Transporter } from 'nodemailer';
import { google } from 'googleapis';
import { SendEmailDto } from './dto/send-email.dto.js';

@Injectable()
export class MessageService {
  private mailTransport: Transporter;
  private oAuth2Client: any;

  private readonly GOOGLE_CLIENT_ID: string;
  private readonly GOOGLE_CLIENT_SECRET: string;
  private readonly GOOGLE_REDIRECT_URI: string;
  private readonly GOOGLE_REFRESH_TOKEN: string;

  constructor(private readonly configService: ConfigService) {
    this.GOOGLE_CLIENT_ID =
      this.configService.getOrThrow<string>('GOOGLE_CLIENT_ID');
    this.GOOGLE_CLIENT_SECRET = this.configService.getOrThrow<string>(
      'GOOGLE_CLIENT_SECRET',
    );
    this.GOOGLE_REDIRECT_URI = this.configService.getOrThrow<string>(
      'GOOGLE_REDIRECT_URI',
    );
    this.GOOGLE_REFRESH_TOKEN = this.configService.getOrThrow<string>(
      'GOOGLE_REFRESH_TOKEN',
    );

    // Initialize OAuth2 after loading environment variables
    this.oAuth2Client = new google.auth.OAuth2(
      this.GOOGLE_CLIENT_ID,
      this.GOOGLE_CLIENT_SECRET,
      this.GOOGLE_REDIRECT_URI,
    );

    this.oAuth2Client.setCredentials({
      refresh_token: this.GOOGLE_REFRESH_TOKEN,
    });
  }
  async sendEmail(data: SendEmailDto): Promise<{ success: boolean } | null> {
    const accessToken = await this.oAuth2Client.getAccessToken();

    this.mailTransport = createTransport({
      host: 'smtp.gmail.com', // SERVER SMTP DE GMAIL
      port: 465, // PORT POUR LES CONNEXIONS SECURISES
      secure: true, // UTILISATION DE SSL/TLS POUR LA SECURITE
      auth: {
        type: 'OAuth2',
        user: 'tundederome@gmail.com',
        clientId: this.GOOGLE_CLIENT_ID,
        clientSecret: this.GOOGLE_CLIENT_SECRET,
        refreshToken: this.GOOGLE_REFRESH_TOKEN,
        accessToken: accessToken.token || '', // UTILISATION DU TOKEN OAuth2
      },
    });

    const { sender, recipients, html, subject, text } = data;

    const mailOptions: SendMailOptions = {
      from: sender ?? {
        name: 'Tundé De Rome ---> JE TE CONSACRE MA VIE YEHOSHOUA',
        address: 'tundederome@gmail.com',
      },
      to: recipients,
      subject,
      html,
      text,
    };

    try {
      await this.mailTransport.sendMail(mailOptions);

      return { success: true };
    } catch (error) {
      console.log('MAIL TRANSPORT IS FALSE', error);
      throw new InternalServerErrorException(error);
    }
  }
}
