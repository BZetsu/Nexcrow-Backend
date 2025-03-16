import archiver from 'archiver';
import axios from 'axios';
import fs from 'fs';
import path from 'path';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { Body, Controller, Get, HttpException, HttpStatus, Post, Req, Res } from '@nestjs/common';
import { RECAPTCHA_PRIVATE_KEY } from './common/configs';
import { Response } from 'express';

@Controller()
@ApiTags('Default')
export class AppController {
  private readonly logFolderPath: string = path.join(__dirname, '..', 'logs');
  constructor(private readonly appService: AppService) {}

  @Post('submit')
  @ApiOperation({ summary: 'Testing reCAPTCHA' })
  async verifyRecaptcha(@Req() req: Request, @Res() res: Response) {
    // console.log(req.body);
    const token = req.body['g-recaptcha-response'];
    const body = req.body as any;

    if (!token) {
      throw new HttpException(
        { success: false, message: 'No reCAPTCHA token provided' },
        HttpStatus.BAD_REQUEST,
      );
    }

    try {
      const response = await axios.post('https://www.google.com/recaptcha/api/siteverify', null, {
        params: {
          secret: RECAPTCHA_PRIVATE_KEY,
          response: token,
        },
      });

      const data = response.data;
      // console.log(data);

      if (data.success) {
        return res.send({
          success: true,
          message: 'reCAPTCHA verified successfully',
          email: body?.email,
        });
      } else {
        throw new HttpException(
          {
            success: false,
            message: 'reCAPTCHA verification failed',
            errors: data['error-codes'],
            email: body?.email,
          },
          HttpStatus.BAD_REQUEST,
        );
      }
    } catch (error) {
      throw new HttpException(
        { success: false, message: 'Internal server error' },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get()
  @ApiOperation({ summary: 'Default health check route' })
  getHello() {
    const message = this.appService.getHello();
    return { success: true, message };
  }

  @Get('logs')
  @ApiOperation({ summary: 'Download server logs as a ZIP file' })
  @ApiResponse({
    status: 200,
    description: 'The logs have been successfully downloaded.',
  })
  @ApiResponse({
    status: 500,
    description: 'Error downloading or archiving the logs.',
  })
  async downloadLogs(@Res() res: Response) {
    const output = fs.createWriteStream(path.join(__dirname, 'logs.zip'));
    const archive = archiver('zip', {
      zlib: { level: 9 }, // Compression level
    });

    output.on('close', () => {
      console.log(`Logs.zip has been created, total bytes: ${archive.pointer()}`);
      res.download(path.join(__dirname, 'logs.zip'), 'logs.zip', (err) => {
        if (err) {
          throw new HttpException('Error downloading the logs', HttpStatus.INTERNAL_SERVER_ERROR);
        }
        fs.unlinkSync(path.join(__dirname, 'logs.zip')); // Clean up the zip file after download
      });
    });

    archive.on('error', (e: unknown) => {
      if (e instanceof Error)
        throw new HttpException(
          `Error archiving the logs: ${e.message}`,
          HttpStatus.INTERNAL_SERVER_ERROR,
        );
    });

    archive.pipe(output);

    // Append files from a directory to the archive
    archive.directory(this.logFolderPath, false);

    await archive.finalize();
  }
}
