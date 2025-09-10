
import React, { useState, useCallback } from 'react';
import { extractTextFromImage } from '../services/geminiService';
import { StudyTools } from './StudyTools';
import { Icon } from './Icon';
import { Spinner } from './Spinner';

export const NoteScanner: React.FC = () => {
  const [extractedText, setExtractedText] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleFileChange = useCallback(async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setError(null);
    setExtractedText('');
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      try {
        const base64String = (reader.result as string).split(',')[1];
        setImagePreview(reader.result as string);
        const text = await extractTextFromImage(base64String, file.type);
        setExtractedText(text);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
        setError('Failed to read file.');
        setIsLoading(false);
    }
  }, []);

  const UploadPlaceholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50">
        <Icon name="upload" className="w-12 h-12 text-slate-400 mb-4" />
        <h3 className="text-lg font-semibold text-slate-700">Scan Your Notes</h3>
        <p className="text-slate-500 mt-1">Upload an image or PDF of your notes to get started.</p>
        <label htmlFor="note-upload" className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-md shadow-sm hover:bg-indigo-700 cursor-pointer transition-colors">
            Upload File
        </label>
        <input id="note-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
    </div>
  );
  
  const SkeletonLoader: React.FC = () => (
    <div className="p-4 w-full mx-auto">
      <div className="animate-pulse flex space-x-4">
        <div className="flex-1 space-y-4 py-1">
          <div className="h-4 bg-slate-200 rounded w-3/4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-slate-200 rounded"></div>
            <div className="h-4 bg-slate-200 rounded w-5/6"></div>
             <div className="h-4 bg-slate-200 rounded w-4/6"></div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg h-[400px]">
            {!imagePreview && !isLoading && <UploadPlaceholder />}
            {isLoading && !imagePreview && (
                <div className="flex items-center justify-center h-full">
                    <Spinner />
                </div>
            )}
            {imagePreview && <img src={imagePreview} alt="Note preview" className="object-contain w-full h-full rounded-md" />}
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg h-[400px] flex flex-col">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <Icon name="scanner" className="w-6 h-6 mr-2 text-indigo-600" />
            Extracted Text
          </h2>
          <div className="flex-1 overflow-y-auto pr-2">
            {isLoading ? (
                <SkeletonLoader />
            ) : error ? (
              <div className="flex items-center justify-center h-full text-red-500">
                <p>{error}</p>
              </div>
            ) : extractedText ? (
              <textarea
                className="w-full h-full p-2 border-none rounded-md bg-slate-50 focus:ring-0 resize-none text-slate-700"
                value={extractedText}
                readOnly
              />
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400">
                <p>Your extracted text will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
      {extractedText && !isLoading && <StudyTools text={extractedText} />}
    </div>
  );
};
