import { Debug, Email2 } from '@jmk101010/jmk-icon';

export default function BugReport() {
  return (
    <div className="flex-1 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Debug className="shrink-0" size={20} color="red" />

            <h1 className="text-gray-900">Bug Report</h1>
          </div>
          <p className="text-gray-600">Found a bug? Let us know!</p>
        </div>

        <div className="p-6 bg-white rounded-lg">
          <div className="flex items-center gap-4">
            <Email2 size={24} color="blue" />
            <div>
              <p className="text-gray-700 mb-1">Send bug reports to:</p>
              <a href="mailto:jung.myung.gi9@gmail.com" className="text-blue-600 hover:text-blue-700 underline">
                jung.myung.gi9@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
