'use client';

import { Icon } from '@/constant/icon-info';
import { Card } from '@/components/ui/card';
import * as JmkIcons from '@jmk101010/jmk-icon';
import { ElementType } from 'react';
import { useAppContext } from '@/context/app-context';
import { cn } from '@/lib/utils';

interface IconItemProps {
  icon: Icon;
  size: number;
  color: string;
}

export function IconItem({ icon, size, color }: IconItemProps) {
  const { selectedIcon, setSelectedIcon } = useAppContext();
  const IconComponent = (JmkIcons as Record<string, ElementType>)[icon.name];

  const isSelected = selectedIcon?.name === icon.name && selectedIcon?.libraryType === icon.libraryType;

  const handleClick = () => {
    setSelectedIcon(icon);
  };

  if (!IconComponent) {
    return (
      <Card className="flex flex-col items-center justify-between p-4 h-full opacity-50 cursor-not-allowed">
        <div className="flex-1 flex items-center justify-center min-h-[64px] w-full py-4">
          <div className="flex flex-col items-center justify-center text-muted-foreground/50 bg-red-700">
            <span className="text-2xl font-bold">?</span>
            <span className="text-[10px]">Not Found</span>
          </div>
        </div>
        <div className="mt-2 text-center w-full pt-2 border-t border-border/50">
          <p className="text-xs font-medium truncate w-full px-1">{icon.name}</p>
        </div>
      </Card>
    );
  }

  return (
    <Card
      onClick={handleClick}
      className={cn(
        'icon-item-trigger flex flex-col items-center justify-between p-4 transition-all cursor-pointer h-full group border-2',
        isSelected
          ? 'border-primary bg-accent/50 ring-2 ring-primary/20'
          : 'border-transparent hover:border-border hover:bg-accent/50'
      )}
    >
      <div className="flex-1 flex items-center justify-center min-h-[64px] w-full py-4">
        <IconComponent
          style={{ width: size, height: size, color: color }}
          className="transition-transform group-hover:scale-110"
        />
      </div>

      <div className="mt-2 text-center w-full pt-2 border-t border-border/50">
        <p className="text-xs font-medium truncate w-full px-1" title={icon.name}>
          {icon.name}
        </p>
        <p className="text-[10px] text-muted-foreground truncate w-full">{icon.libraryType.toUpperCase()}</p>
      </div>
    </Card>
  );
}
