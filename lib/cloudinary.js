// lib/cloudinary.js
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function uploadImage(filePath) {
  // filePath should be a local temporary path; for now we accept base64 data via upload API.
  const result = await cloudinary.uploader.upload(filePath, {
    folder: 'portfolio_blog',
    resource_type: 'image',
  });
  return result.secure_url;
}

export default cloudinary;
