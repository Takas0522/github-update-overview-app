'use client';

import { useState } from 'react';
import { UpdateItem } from '@/lib/types';
import { PrintLayout } from './PrintLayout';
import { Button } from './ui/Button';

interface PrintPreviewProps {
  updates: UpdateItem[];
  initialAspectRatio?: '16:9' | '4:3';
}

export function PrintPreview({ updates, initialAspectRatio = '16:9' }: PrintPreviewProps) {
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '4:3'>(initialAspectRatio);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Controls (hidden in print) */}
      <div className="no-print sticky top-0 z-50 bg-gray-900 border-b border-gray-800 p-4 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-white">印刷プレビュー</h1>
            <p className="text-sm text-gray-400">{updates.length}件の更新情報</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Aspect Ratio Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="aspect-ratio" className="text-sm font-medium text-gray-300">
                アスペクト比:
              </label>
              <select
                id="aspect-ratio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value as '16:9' | '4:3')}
                className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white text-sm focus:ring-2 focus:ring-blue-500"
              >
                <option value="16:9">16:9 (ワイド)</option>
                <option value="4:3">4:3 (スタンダード)</option>
              </select>
            </div>

            {/* Print Button */}
            <Button onClick={handlePrint} className="bg-blue-600 hover:bg-blue-700">
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              印刷する
            </Button>

            <a
              href="/"
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white"
            >
              戻る
            </a>
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="p-8">
        <div className="max-w-7xl mx-auto bg-white shadow-lg rounded-lg p-8">
          <PrintLayout updates={updates} aspectRatio={aspectRatio} />
        </div>
      </div>
    </div>
  );
}
