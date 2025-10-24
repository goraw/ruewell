import { Injectable } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class StorageService {
  private s3: S3Client;
  private bucket: string;

  constructor(private readonly config: ConfigService) {
    const region = this.config.get<string>('AWS_REGION', 'us-east-1');
    this.bucket = this.config.get<string>('AWS_S3_BUCKET', '');
    this.s3 = new S3Client({ region });
  }

  async presignPut(key: string, contentType: string, expiresSeconds = 60 * 5) {
    const cmd = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });
    const url = await getSignedUrl(this.s3, cmd, { expiresIn: expiresSeconds });
    return { url, bucket: this.bucket, key, expiresIn: expiresSeconds };
  }
}
