'use client';

import { ExternalLink } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';

export default function LicensePage() {
  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 border-b px-6 py-4 flex items-center gap-2">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold">License Information</h1>
      </header>

      <div className="flex-1 overflow-auto bg-white p-6">
        <div className="max-w-4xl mx-auto py-8">
          {/* Title removed here as it is in header now, or keep it larger? Keeping larger title in content is fine. */}
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-6">License Information</h1>

          {/* Material Icons License */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">Material Icons</h2>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xl font-semibold text-gray-900">Apache License 2.0</h3>
                <a
                  href="https://github.com/google/material-design-icons/blob/master/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">
                  Material design icons are created by Google and are licensed under the Apache License Version 2.0.
                </p>
                <p className="text-gray-700 mb-4">
                  You may use these icons freely in both personal and commercial projects. Attribution is appreciated
                  but not required.
                </p>
              </div>

              <div className="space-y-3 text-gray-700">
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Commercial use</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Modification</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Distribution</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Private use</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-gray-700">
                <span className="text-gray-900">Source:</span>{' '}
                <a
                  href="https://github.com/google/material-design-icons"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://github.com/google/material-design-icons
                </a>
              </p>
            </div>
          </section>

          {/* IBM Design Icons License */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">IBM Design Icons</h2>

            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-xl font-semibold text-gray-900">Apache License 2.0</h3>
                <a
                  href="https://github.com/carbon-design-system/carbon/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-4">
                <p className="text-gray-700 mb-4">
                  IBM Design Icons are part of the Carbon Design System and are licensed under the Apache License
                  Version 2.0.
                </p>
                <p className="text-gray-700 mb-4">
                  These icons are free to use in both personal and commercial projects. Attribution is appreciated but
                  not required.
                </p>
              </div>

              <div className="space-y-3 text-gray-700">
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Commercial use</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Modification</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Distribution</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-green-600">✓</span>
                  <p>Private use</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-gray-700">
                <span className="text-gray-900">Source:</span>{' '}
                <a
                  href="https://github.com/carbon-design-system/carbon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  https://github.com/carbon-design-system/carbon
                </a>
              </p>
            </div>
          </section>

          {/* Apache License Summary */}
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">About Apache License 2.0</h2>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <p className="text-gray-700 mb-4">
                The Apache License 2.0 is a permissive free software license that allows you to:
              </p>

              <div className="space-y-3 text-gray-700 mb-4">
                <div className="flex gap-3">
                  <span className="text-blue-600">•</span>
                  <p>Use the icons in any project, commercial or non-commercial</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-blue-600">•</span>
                  <p>Modify the icons to suit your needs</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-blue-600">•</span>
                  <p>Distribute the icons or modified versions</p>
                </div>
                <div className="flex gap-3">
                  <span className="text-blue-600">•</span>
                  <p>Use them privately without sharing your changes</p>
                </div>
              </div>

              <p className="text-gray-700">
                The license requires you to include the original license notice and copyright when distributing, but you
                don&apos;t need to release your modifications under the same license.
              </p>
            </div>

            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-gray-700">
                <span className="text-gray-900">Note:</span> This is a simplified summary. Please refer to the full
                license text for complete legal details.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
