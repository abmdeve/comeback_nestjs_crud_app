import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { v2 as cloudinary } from 'cloudinary';

@Injectable()
export class CloudinaryConfig {
  constructor(private configureService: ConfigService) {
    cloudinary.config({
      cloud_name: this.configureService.get<string>('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configureService.get<string>('CLOUDINARY_API_KEY'),
      api_secret: this.configureService.get<string>('CLOUDINARY_API_SECRET'),
    });
  }

  getCloudinary() {
    return cloudinary;
  }
}
