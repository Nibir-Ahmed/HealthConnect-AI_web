import { useEffect, useMemo } from 'react';
import {
  HiOutlineX,
  HiOutlineDownload,
  HiOutlineExternalLink,
  HiOutlineDocumentText,
  HiOutlineExclamationCircle,
} from 'react-icons/hi';
import {
  getPersistentDataUrl,
  dataUrlToBlob,
  openAttachmentInNewTab,
  downloadAttachment,
} from './fileUtils';

const FilePreviewModal = ({ file, onClose }) => {
  const dataUrl = getPersistentDataUrl(file);
  const isImage = Boolean(dataUrl && dataUrl.startsWith('data:image/'));
  const isPdf = Boolean(dataUrl && dataUrl.startsWith('data:application/pdf'));

  const pdfBlobUrl = useMemo(() => {
    if (!dataUrl || !isPdf) return null;
    const blob = dataUrlToBlob(dataUrl);
    return blob ? URL.createObjectURL(blob) : null;
  }, [dataUrl, isPdf]);

  useEffect(() => {
    return () => {
      if (pdfBlobUrl) URL.revokeObjectURL(pdfBlobUrl);
    };
  }, [pdfBlobUrl]);

  if (!file) return null;

  const hasContent = Boolean(dataUrl || file.notes);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#1E7A6E] flex items-center justify-center shrink-0">
              <HiOutlineDocumentText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base truncate">
                {file.title || file.fileName || 'Medical Document'}
              </h3>
              <p className="text-[11px] text-gray-500 truncate">
                {file.category ? String(file.category).replace('_', ' ') : 'Document'}
                {file.date ? ` • ${file.date}` : ''}
                {file.fileName ? ` • ${file.fileName}` : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer shrink-0"
          >
            <HiOutlineX className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50 space-y-4">
          {isImage && (
            <div className="bg-white rounded-2xl border border-gray-200 p-3 flex items-center justify-center">
              <img
                src={dataUrl}
                alt={file.title || 'Medical document'}
                className="max-h-[60vh] w-auto object-contain rounded-xl"
              />
            </div>
          )}

          {isPdf && pdfBlobUrl && (
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
              <iframe
                src={pdfBlobUrl}
                title={file.title || 'PDF Preview'}
                className="w-full h-[60vh] border-0"
              />
            </div>
          )}

          {file.notes && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Clinical Notes / Summary
              </p>
              <p className="text-sm text-gray-800 whitespace-pre-line leading-relaxed">
                {file.notes}
              </p>
            </div>
          )}

          {!hasContent && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center space-y-2">
              <HiOutlineExclamationCircle className="w-8 h-8 text-amber-600 mx-auto" />
              <p className="font-bold text-amber-900 text-sm">File Unavailable</p>
              <p className="text-xs text-amber-800 max-w-md mx-auto leading-relaxed">
                This file was uploaded before persistent cloud storage was enabled (or without an attached file), so its temporary link has expired. Please re-upload the document in My Medical Records and share it again.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-gray-100 bg-white flex flex-wrap items-center justify-end gap-2">
          {dataUrl && (
            <button
              type="button"
              onClick={() => openAttachmentInNewTab(file)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-colors cursor-pointer"
            >
              <HiOutlineExternalLink className="w-4 h-4" />
              <span>Open in New Tab</span>
            </button>
          )}
          {hasContent && (
            <button
              type="button"
              onClick={() => downloadAttachment(file)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E7A6E] hover:bg-[#176359] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
            >
              <HiOutlineDownload className="w-4 h-4" />
              <span>Download</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilePreviewModal;
