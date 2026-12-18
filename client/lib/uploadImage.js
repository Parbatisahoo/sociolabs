const MAX_MB = 10;

// serve smaller, modern image formats automatically
export const optimizeUrl = (url) =>
  url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');

export async function uploadImage(file, api) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  if (file.size > MAX_MB * 1024 * 1024) {
    throw new Error(`This image is larger than ${MAX_MB} MB. Please make it smaller first.`);
  }

  // ask our server for a signature (only works when logged in)
  const sig = await api('/uploads/sign', 'POST');

  // send exactly what the server signed
  const body = new FormData();
  body.append('file', file);
  body.append('api_key', sig.apiKey);
  body.append('timestamp', sig.timestamp);
  body.append('signature', sig.signature);
  body.append('folder', sig.folder);
  body.append('allowed_formats', sig.allowedFormats);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${sig.cloudName}/image/upload`, {
    method: 'POST',
    body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message || `Upload failed (${res.status})`);

  return { url: optimizeUrl(data.secure_url), width: data.width, height: data.height };
}