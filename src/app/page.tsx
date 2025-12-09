'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { IconGrid } from '@/components/icon-grid';
import { Search } from '@/components/search';
import { ICON_LIBRARIES, IconCategory, getLibraryByType } from '@/constant/icon-info';
import { useAppContext } from '@/context/app-context';
import { useSearchParams } from 'next/navigation';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { IconDetailSheet } from '@/components/icon-detail-sheet';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';

function HomeContent() {
  const { iconSize, setIconSize, iconColor, setIconColor } = useAppContext();
  const searchParams = useSearchParams();
  const activeLibrary = searchParams.get('lib') || 'all';
  const activeCategory = searchParams.get('cat');
  
  const [searchQuery, setSearchQuery] = useState('');

  const displayedCategories = useMemo(() => {
    let result: IconCategory[] = [];

    if (activeCategory) {
      if (activeLibrary === 'all') {
        const foundCategories = ICON_LIBRARIES.flatMap(lib => lib.categories)
          .filter(c => c.name === activeCategory);
        
        if (foundCategories.length > 0) {
          result = [{
            name: activeCategory,
            description: foundCategories[0].description,
            icons: foundCategories.flatMap(c => c.icons)
          }];
        }
      } else {
        const lib = getLibraryByType(activeLibrary);
        const found = lib?.categories.find(c => c.name === activeCategory);
        if (found) result = [found];
      }
    }
    else {
      if (activeLibrary === 'all') {
        result = ICON_LIBRARIES.map(lib => ({
          name: `${lib.name} Icons`,
          description: lib.description,
          icons: lib.categories.flatMap(c => c.icons)
        }));
      } else {
        const lib = getLibraryByType(activeLibrary);
        if (lib) {
          result = lib.categories;
        }
      }
    }

    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      
      result = result.map(category => ({
        ...category,
        icons: category.icons.filter(icon => 
          icon.name.toLowerCase().includes(lowerQuery)
        )
      })).filter(category => category.icons.length > 0);
    }

    return result;
  }, [activeLibrary, activeCategory, searchQuery]);

  const handleResetSettings = () => {
    setIconSize(32);
    setIconColor('currentColor');
  };

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <header className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b px-6 py-4 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
           <div className="flex items-center gap-2">
             <SidebarTrigger />
             <h1 className="text-2xl font-bold tracking-tight capitalize hidden md:block w-48 shrink-0">
               {activeCategory ? activeCategory : (activeLibrary === 'all' ? 'All Icons' : `${activeLibrary} Icons`)}
             </h1>
           </div>
           <div className="flex-1 max-w-2xl">
             <Search value={searchQuery} onChange={setSearchQuery} />
           </div>
           
           <div className="hidden md:flex items-center gap-6 w-auto shrink-0">
              <div className="flex items-center gap-3 w-40">
                <span className="text-sm font-medium whitespace-nowrap text-muted-foreground">Size: {iconSize}px</span>
                <Slider 
                  value={[iconSize]} 
                  onValueChange={(val) => setIconSize(val[0])} 
                  min={16} 
                  max={96} 
                  step={4}
                />
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-sm font-medium text-muted-foreground">Color</span>
                 <div className="relative">
                    <Input 
                      type="color" 
                      value={iconColor} 
                      onChange={(e) => setIconColor(e.target.value)} 
                      className="w-10 h-10 p-1 rounded-md cursor-pointer"
                    />
                 </div>
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-9 w-9"
                onClick={handleResetSettings}
                title="Reset settings"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
           </div>
        </div>
        
        <div className="flex md:hidden items-center justify-between gap-4 pt-2 border-t mt-2">
             <div className="flex items-center gap-2 flex-1">
                <span className="text-xs text-muted-foreground w-12">Size</span>
                <Slider 
                  value={[iconSize]} 
                  onValueChange={(val) => setIconSize(val[0])} 
                  min={16} 
                  max={64} 
                  step={4}
                />
             </div>
             <Input 
                type="color" 
                value={iconColor} 
                onChange={(e) => setIconColor(e.target.value)} 
                className="w-8 h-8 p-0 border-0"
             />
             <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={handleResetSettings}
                title="Reset settings"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
        </div>
        
        <div className="flex justify-between items-center text-sm text-muted-foreground">
           <p>
             {displayedCategories.reduce((acc, cat) => acc + cat.icons.length, 0)} icons found
           </p>
        </div>
      </header>

      <main className="flex-1 overflow-hidden p-6 bg-background">
        <div className="h-full">
           <IconGrid categories={displayedCategories} />
        </div>
      </main>
      <IconDetailSheet />
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-full">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}