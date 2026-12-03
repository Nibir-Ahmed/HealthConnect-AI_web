const ALLOWED_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const MAX_PDF_BYTES = 550 * 1024; // Keep base64 well under Firestore's 1 MiB document limit
const MAX_IMAGE_RAW_BYTES = 10 * 1024 * 1024;

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function compressImageFile(file, maxDim = 1400, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        URL.revokeObjectURL(objectUrl);
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not process image file.'));
    };
    img.src = objectUrl;
  });
}

/**
 * Validates and prepares a user-uploaded PDF or image for Firestore persistence.
 */
export async function readAndPrepareFile(file) {
  if (!file) return null;

  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    throw new Error('Invalid file type. Only PDF, JPEG, and PNG files are accepted.');
  }

  if (file.type === 'application/pdf') {
    if (file.size > MAX_PDF_BYTES) {
      throw new Error(
        'PDF file is too large (max 550 KB for cloud storage). Please compress the PDF or upload a photo/screenshot of the report.'
      );
    }
    const fileData = await readFileAsDataUrl(file);
    return {
      fileData,
      fileType: file.type,
      fileName: file.name,
      fileSize: file.size,
    };
  }

  if (file.size > MAX_IMAGE_RAW_BYTES) {
    throw new Error('Image exceeds the 10 MB maximum limit.');
  }

  const fileData = await compressImageFile(file);
  const approxBytes = Math.round((fileData.length * 3) / 4);
  if (approxBytes > 750 * 1024) {
    const smaller = await compressImageFile(file, 1000, 0.65);
    return {
      fileData: smaller,
      fileType: 'image/jpeg',
      fileName: file.name.replace(/\.png$/i, '.jpg'),
      fileSize: Math.round((smaller.length * 3) / 4),
    };
  }

  return {
    fileData,
    fileType: 'image/jpeg',
    fileName: file.name.replace(/\.png$/i, '.jpg'),
    fileSize: approxBytes,
  };
}

export function getPersistentDataUrl(item) {
  if (!item) return null;
  if (typeof item.fileData === 'string' && item.fileData.startsWith('data:')) {
    return item.fileData;
  }
  if (typeof item.fileUrl === 'string' && item.fileUrl.startsWith('data:')) {
    return item.fileUrl;
  }
  return null;
}

export function dataUrlToBlob(dataUrl) {
  try {
    const [header, base64] = dataUrl.split(',');
    const mimeMatch = header.match(/data:([^;]+)/);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  } catch {
    return null;
  }
}

export function openAttachmentInNewTab(item) {
  const dataUrl = getPersistentDataUrl(item);
  if (!dataUrl) return false;
  const blob = dataUrlToBlob(dataUrl);
  if (!blob) return false;
  const blobUrl = URL.createObjectURL(blob);
  window.open(blobUrl, '_blank', 'noopener,noreferrer');
  setTimeout(() => URL.revokeObjectURL(blobUrl), 60_000);
  return true;
}

export function downloadAttachment(item) {
  const dataUrl = getPersistentDataUrl(item);
  const safeBase = (item?.fileName || item?.title || 'medical-document')
    .replace(/[^a-zA-Z0-9._-]+/g, '_');

  if (dataUrl) {
    const blob = dataUrlToBlob(dataUrl);
    if (!blob) return false;
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = safeBase;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    return true;
  }

  if (item?.notes) {
    const text = `${item.title || 'Medical Record'}\nDate: ${item.date || ''}\nCategory: ${item.category || ''}\n\n${item.notes}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = safeBase.endsWith('.txt') ? safeBase : `${safeBase}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
    return true;
  }

  return false;
}
