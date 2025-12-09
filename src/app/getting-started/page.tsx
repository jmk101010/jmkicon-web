'use client';

import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { SidebarTrigger } from '@/components/ui/sidebar';

// 내부 컴포넌트를 외부로 분리하고 필요한 상태와 핸들러를 props로 받도록 수정
interface CopyButtonProps {
  text: string;
  field: string;
  copiedField: string | null;
  onCopy: (text: string, field: string) => void;
}

const CopyButton = ({ text, field, copiedField, onCopy }: CopyButtonProps) => (
  <button
    onClick={() => onCopy(text, field)}
    className="flex items-center gap-1 px-2 py-1 text-blue-600 hover:bg-blue-50 rounded transition-colors text-sm font-medium"
  >
    {copiedField === field ? (
      <>
        <Check size={14} />
        <span>Copied</span>
      </>
    ) : (
      <>
        <Copy size={14} />
        <span>Copy</span>
      </>
    )}
  </button>
);

export default function GettingStartedPage() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const npmInstall = 'npm install @jmk101010/jmk-icon';
  const yarnInstall = 'yarn add @jmk101010/jmk-icon';
  const pnpmInstall = 'pnpm add @jmk101010/jmk-icon';

  const usageExample = `import { Add, Home } from '@jmk101010/jmk-icon';

function App() {
  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      {/* Basic usage (default size and color) */}
      <Add />
      
      {/* Custom size (e.g., 32px) and color (e.g., blue) */}
      <Home size={32} color="blue" />
      
      {/* Custom size via style prop and Tailwind CSS classes */}
      <Add size={48} className="text-red-500 hover:scale-110 transition-transform" />
      
      {/* All standard SVG props are supported */}
      <Home aria-label="Home icon" fill="purple" />
    </div>
  );
}`;

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60 border-b px-6 py-4 flex items-center gap-2">
        <SidebarTrigger />
        <h1 className="text-lg font-semibold">Getting Started</h1>
      </header>

      <div className="flex-1 overflow-auto bg-white p-6">
        <div className="max-w-4xl mx-auto py-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 mb-6">Getting Started</h1>

          <div className="prose prose-slate max-w-none mb-12">
            <p className="text-lg text-gray-600">
              JMK Icon Library is a comprehensive collection of icons from various design systems, including{' '}
              <strong>IBM Carbon</strong> and <strong>Google Material Design</strong>, optimized for React applications.
            </p>
          </div>

          {/* Installation */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">Installation</h2>

            <div className="space-y-4">
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">npm</span>
                  <CopyButton text={npmInstall} field="npm" copiedField={copiedField} onCopy={handleCopy} />
                </div>
                <code className="text-sm text-gray-900 font-mono block overflow-x-auto">{npmInstall}</code>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">yarn</span>
                  <CopyButton text={yarnInstall} field="yarn" copiedField={copiedField} onCopy={handleCopy} />
                </div>
                <code className="text-sm text-gray-900 font-mono block overflow-x-auto">{yarnInstall}</code>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-500">pnpm</span>
                  <CopyButton text={pnpmInstall} field="pnpm" copiedField={copiedField} onCopy={handleCopy} />
                </div>
                <code className="text-sm text-gray-900 font-mono block overflow-x-auto">{pnpmInstall}</code>
              </div>
            </div>
          </section>

          {/* Usage */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">Usage</h2>
            <p className="text-gray-600 mb-4">
              Import icons directly as React components. You can control their appearance using standard SVG props like{' '}
              <code>size</code>, <code>color</code>, <code>className</code>, <code>style</code>, or any other standard
              SVG attributes.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 relative mb-6">
              <div className="absolute top-4 right-4">
                <CopyButton text={usageExample} field="usage" copiedField={copiedField} onCopy={handleCopy} />
              </div>
              <pre className="text-sm text-gray-900 font-mono overflow-x-auto p-4">
                <code>{usageExample}</code>
              </pre>
            </div>

            <h3 className="text-xl font-semibold text-gray-900 mb-3">Available Props</h3>
            <div className="border border-gray-200 rounded-lg">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Prop</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Default</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">size</TableCell>
                    <TableCell>
                      <code>number</code>
                    </TableCell>
                    <TableCell>Sets the width and height of the icon in pixels.</TableCell>
                    <TableCell>
                      <code>24</code>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">color</TableCell>
                    <TableCell>
                      <code>string</code>
                    </TableCell>
                    <TableCell>Sets the fill color of the icon. Accepts any valid CSS color string.</TableCell>
                    <TableCell>
                      <code>&quot;currentColor&quot;</code>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">className</TableCell>
                    <TableCell>
                      <code>string</code>
                    </TableCell>
                    <TableCell>Applies Tailwind CSS classes or any custom CSS classes to the SVG element.</TableCell>
                    <TableCell>
                      <code>&quot;&quot;</code>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">style</TableCell>
                    <TableCell>
                      <code>React.CSSProperties</code>
                    </TableCell>
                    <TableCell>Applies inline CSS styles to the SVG element.</TableCell>
                    <TableCell>
                      <code>{}</code>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">...rest</TableCell>
                    <TableCell>
                      <code>SVGProps&lt;SVGSVGElement&gt;</code>
                    </TableCell>
                    <TableCell>All other standard SVG attributes are passed directly to the SVG element.</TableCell>
                    <TableCell>
                      <code>-</code>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </section>

          {/* Props & Features (기존 섹션 이름 변경) */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">Features</h2> {/* 이름 변경 */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Styling</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>Accepts all standard SVG attributes</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>
                      Support for <code>className</code> (Tailwind, etc.)
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-blue-500">•</span>
                    <span>
                      Inline <code>style</code> support for dynamic styling
                    </span>
                  </li>
                </ul>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-3">Performance</h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>Tree-shakable (import only what you use)</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>Zero runtime dependencies</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-green-500">•</span>
                    <span>Lightweight SVG components</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Icon Sets */}
          <section>
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-4">Included Icon Sets</h2>
            <div className="space-y-4">
              <div className="flex gap-4 items-start p-4 bg-blue-50 rounded-lg">
                <div className="font-bold text-blue-700 shrink-0 w-24">IBM Carbon</div>
                <p className="text-blue-900 text-sm">
                  A complete set of icons from the IBM Carbon Design System, suitable for enterprise and productivity
                  applications.
                </p>
              </div>
              <div className="flex gap-4 items-start p-4 bg-green-50 rounded-lg">
                <div className="font-bold text-green-700 shrink-0 w-24">Google Material</div>
                <p className="text-green-900 text-sm">
                  The official Material Design icons, perfect for modern, clean, and mobile-friendly interfaces.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
