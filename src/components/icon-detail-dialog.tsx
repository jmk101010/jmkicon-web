'use client';

import { Icon } from '@/constant/icon-info';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ElementType, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface IconDetailDialogProps {
  icon: Icon;
  IconComponent: ElementType;
  currentSize: number;
  currentColor: string;
  children: React.ReactNode; // Trigger로 사용될 자식 컴포넌트 (Card)
}

export function IconDetailDialog({ icon, IconComponent, currentSize, currentColor, children }: IconDetailDialogProps) {
  const [open, setOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const importCode = `import { ${icon.name} } from '@jmk101010/jmk-icon';`;
  const usageCode = `<${icon.name} size={${currentSize}} color="${currentColor}" />`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-xl">{icon.name}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Icon Preview */}
          <div className="flex flex-col items-center justify-center p-8 bg-muted/20 rounded-lg border border-border/50 min-h-[200px]">
            {IconComponent && (
              <IconComponent
                style={{
                  width: currentSize * 2, // 2배 확대
                  height: currentSize * 2,
                  color: currentColor,
                }}
                className="transition-all duration-300"
              />
            )}
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <span className="text-sm font-medium text-muted-foreground">Source</span>
              <p className="text-sm font-medium capitalize">{icon.libraryName}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-muted-foreground">Category</span>
              <p className="text-sm font-medium">{icon.categoryName}</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-muted-foreground">Size (Current)</span>
              <p className="text-sm font-medium">{currentSize}px</p>
            </div>
            <div className="space-y-1">
              <span className="text-sm font-medium text-muted-foreground">Color (Current)</span>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: currentColor }} />
                <p className="text-sm font-medium truncate max-w-[150px]">
                  {currentColor !== '#000000' ? currentColor : 'black'}
                </p>
              </div>
            </div>
          </div>

          {/* Implementation */}
          <div className="space-y-4 border-t pt-4">
            <h3 className="font-semibold">Implementation</h3>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium">React Import</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => handleCopy(importCode, 'import')}
                >
                  {copiedField === 'import' ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3 text-muted-foreground" />
                  )}
                </Button>
              </div>
              <div className="bg-muted p-3 rounded-md overflow-x-auto">
                <code className="text-xs font-mono whitespace-nowrap">{importCode}</code>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground font-medium">React Usage</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => handleCopy(usageCode, 'usage')}>
                  {copiedField === 'usage' ? (
                    <Check className="h-3 w-3 text-green-500" />
                  ) : (
                    <Copy className="h-3 w-3 text-muted-foreground" />
                  )}
                </Button>
              </div>
              <div className="bg-muted p-3 rounded-md overflow-x-auto">
                <code className="text-xs font-mono whitespace-nowrap">{usageCode}</code>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
