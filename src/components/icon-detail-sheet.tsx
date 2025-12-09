'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { useAppContext } from '@/context/app-context';
import * as JmkIcons from '@jmk101010/jmk-icon';
import { ElementType, useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';

export function IconDetailSheet() {
  const { selectedIcon, setSelectedIcon, iconSize, iconColor } = useAppContext();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const IconComponent = useMemo(() => {
    if (!selectedIcon) return null;
    return (JmkIcons as Record<string, ElementType>)[selectedIcon.name];
  }, [selectedIcon]);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  if (!selectedIcon) return null;

  const importCode = `import { ${selectedIcon.name} } from '@jmk101010/jmk-icon';`;
  const usageCode = `<${selectedIcon.name} size={${iconSize}} color="${iconColor}" />`;

  return (
    <Sheet
      open={!!selectedIcon}
      onOpenChange={(open) => {
        if (!open) setSelectedIcon(null);
      }}
      modal={false}
    >
      <SheetContent
        side="right"
        className="w-[400px] sm:max-w-sm overflow-y-auto" // p-0 제거
        onInteractOutside={(e) => e.preventDefault()}
      >
        <SheetHeader className="px-6 py-4 border-b sticky top-0 bg-background z-10">
          <SheetTitle className="text-xl">{selectedIcon.name}</SheetTitle>
        </SheetHeader>

        <div className="p-6 grid gap-8">
          {/* Icon Preview */}
          <div className="flex flex-col items-center justify-center p-10 bg-muted/20 rounded-xl border border-border/50 min-h-[240px]">
            {IconComponent && (
              <IconComponent
                style={{
                  width: iconSize * 2,
                  height: iconSize * 2,
                  color: iconColor,
                }}
                className="transition-all duration-300"
              />
            )}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Source</span>
              <p className="text-sm font-medium capitalize">{selectedIcon.libraryName}</p>
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</span>
              <p className="text-sm font-medium">{selectedIcon.categoryName}</p>
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Size (Current)
              </span>
              <p className="text-sm font-medium">{iconSize}px</p>
            </div>
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Color (Current)
              </span>
              <div className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-full border border-border shadow-sm"
                  style={{ backgroundColor: iconColor }}
                />
                <p className="text-sm font-medium truncate max-w-[150px]">
                  {iconColor !== 'currentColor' ? iconColor : '#000000'}
                </p>
              </div>
            </div>
          </div>

          {/* Implementation */}
          <div className="space-y-4 border-t pt-6">
            <h3 className="font-semibold text-lg">Implementation</h3>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground font-medium">React Import</span>
                <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => handleCopy(importCode, 'import')}>
                  {copiedField === 'import' ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <Check className="h-3.5 w-3.5" />
                      <span className="text-xs">Copied</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                      <Copy className="h-3.5 w-3.5" />
                      <span className="text-xs">Copy</span>
                    </div>
                  )}
                </Button>
              </div>
              <div className="bg-muted/50 border p-4 rounded-lg overflow-x-auto relative group">
                <code className="text-sm font-mono whitespace-pre-wrap break-all text-blue-600 dark:text-blue-400">
                  {importCode}
                </code>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground font-medium">React Usage</span>
                <Button variant="ghost" size="sm" className="h-8 px-2" onClick={() => handleCopy(usageCode, 'usage')}>
                  {copiedField === 'usage' ? (
                    <div className="flex items-center gap-1 text-green-600">
                      <Check className="h-3.5 w-3.5" />
                      <span className="text-xs">Copied</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                      <Copy className="h-3.5 w-3.5" />
                      <span className="text-xs">Copy</span>
                    </div>
                  )}
                </Button>
              </div>
              <div className="bg-muted/50 border p-4 rounded-lg overflow-x-auto relative group">
                <code className="text-sm font-mono whitespace-pre-wrap break-all text-blue-600 dark:text-blue-400">
                  {usageCode}
                </code>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
