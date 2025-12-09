'use client';

import { useMemo, useRef, useEffect } from 'react';
import { Virtuoso, VirtuosoHandle } from 'react-virtuoso';
import { IconCategory, Icon } from '@/constant/icon-info';
import { IconItem } from './icon-item';
import { useAppContext } from '@/context/app-context';
import { useWindowSize } from '@/hooks/use-window-size';

interface IconGridProps {
  categories: IconCategory[];
}

type GridItem = 
  | { type: 'header'; name: string; description?: string }
  | { type: 'row'; icons: Icon[]; key: string };

export function IconGrid({ categories }: IconGridProps) {
  const { iconSize, iconColor } = useAppContext();
  const { width } = useWindowSize();
  const virtuosoRef = useRef<VirtuosoHandle>(null);

  // 카테고리(데이터) 변경 시 스크롤 맨 위로 이동
  useEffect(() => {
    virtuosoRef.current?.scrollTo({ top: 0 });
  }, [categories]);

  // 화면 너비에 따른 컬럼 수 계산
  const columns = useMemo(() => {
    if (!width) return 4; // 초기값 (SSR/Hydration 매칭을 위해 적절한 값 설정)
    if (width >= 1280) return 6;
    if (width >= 1024) return 5;
    if (width >= 768) return 4;
    if (width >= 640) return 3;
    return 2;
  }, [width]);

  // 데이터 평탄화 (Flattening)
  const flattenedData = useMemo(() => {
    const data: GridItem[] = [];
    
    categories.forEach((category) => {
      // 1. 헤더 추가
      data.push({ 
        type: 'header', 
        name: category.name, 
        description: category.description 
      });

      // 2. 아이콘 행(Row) 추가
      for (let i = 0; i < category.icons.length; i += columns) {
        const rowIcons = category.icons.slice(i, i + columns);
        data.push({ 
          type: 'row', 
          icons: rowIcons, 
          key: `${category.name}-row-${i}` 
        });
      }
    });

    return data;
  }, [categories, columns]);

  if (categories.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground h-full">
        <p>No icons found matching your criteria.</p>
      </div>
    );
  }

  // 렌더링 함수
  const itemContent = (index: number, item: GridItem) => {
    if (item.type === 'header') {
      return (
        <div id={`category-${item.name}`} className="pt-8 pb-4 bg-background">
          <h2 className="text-xl font-semibold tracking-tight">{item.name}</h2>
          {item.description && (
            <p className="text-sm text-muted-foreground">{item.description}</p>
          )}
          <div className="h-px w-full bg-border mt-2" />
        </div>
      );
    }

    return (
      <div 
        className="grid gap-4 pb-4" 
        style={{ 
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` 
        }}
      >
        {item.icons.map((icon) => (
          <IconItem 
            key={`${icon.libraryType}-${icon.name}`} 
            icon={icon} 
            size={iconSize}
            color={iconColor}
          />
        ))}
        {/* 빈 공간 채우기 (마지막 행 정렬 유지) */}
        {Array.from({ length: columns - item.icons.length }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
      </div>
    );
  };

  return (
    <Virtuoso
      ref={virtuosoRef}
      style={{ height: '100%' }}
      data={flattenedData}
      itemContent={itemContent}
      // 스크롤 시 상단 헤더가 가려지지 않게 하기 위한 패딩 등을 줄 수 있음
      // components={{ Header: () => <div className="h-4" /> }} 
    />
  );
}