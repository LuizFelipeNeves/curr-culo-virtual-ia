import React from 'react';
import { ResumeEditor } from './components/ResumeEditor';
import { ResumePreview } from './components/ResumePreview';
import { Download } from 'lucide-react';

export default function App() {
  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden font-sans print:h-auto print:bg-white print:overflow-visible">
      {/* Left Panel: Editor */}
      <div className="w-full lg:w-1/2 h-full flex flex-col shadow-xl z-10 print:hidden">
        <ResumeEditor />
      </div>

      {/* Right Panel: Preview & Export */}
      <div className="hidden lg:flex w-1/2 h-full flex-col bg-gray-200 relative print:flex print:w-full print:h-auto print:bg-white print:static">
        {/* Toolbar */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md shadow-sm flex items-center justify-end px-6 z-20 print:hidden">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
          >
            <Download size={18} />
            Exportar PDF
          </button>
        </div>

        {/* Scrollable Preview Area */}
        <div className="flex-1 overflow-y-auto pt-24 pb-12 px-8 flex justify-center print:p-0 print:overflow-visible print:block">
          <div className="shadow-2xl bg-white print:shadow-none print:w-full">
            <ResumePreview />
          </div>
        </div>
      </div>
    </div>
  );
}
