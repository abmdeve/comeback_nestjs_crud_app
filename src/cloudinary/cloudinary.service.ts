import { Injectable } from '@nestjs/common';
import { v2 as cloudinary, UploadApiResponse } from 'cloudinary';

@Injectable()
export class CloudinaryService {
  async uploadImage(file: Buffer, filename: string): Promise<string> {
    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            public_id: filename,
            folder: 'profile_image',
            resource_type: 'image',
          },
          (error: Error | undefined, result: UploadApiResponse | undefined) => {
            if (error) return reject(error);

            if (!result) {
              new Error("ECHEC DE Ln'UPLOAD VERS CLOUDYNARY");
            }
            resolve(result!.secure_url);
          },
        )
        .end(file);
    });
  }
}
