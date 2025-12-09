'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { ICON_LIBRARIES, getLibraryByType } from '@/constant/icon-info';
import { useMemo } from 'react';
import { BookOpen, Scale, Grid, Server, Box, Layers, Bug } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useSidebar } from '@/components/ui/sidebar';
export function AppSidebar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentLib = searchParams.get('lib') || 'all';
  const currentCat = searchParams.get('cat');
  const { state } = useSidebar(); // state ('expanded' | 'collapsed') 가져오기

  // 현재 활성화된 라이브러리의 카테고리 목록 계산 (Home 페이지일 때만)
  const currentCategories = useMemo(() => {
    if (pathname !== '/') return [];

    if (currentLib === 'all') {
      const allCats = ICON_LIBRARIES.flatMap((lib) => lib.categories);
      // 이름순 정렬
      return allCats.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      const library = getLibraryByType(currentLib);
      return library ? library.categories : [];
    }
  }, [pathname, currentLib]);

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      <SidebarHeader
        className={cn(
          'border-b px-6 py-4 h-[65px] flex justify-center ',
          state === 'collapsed' ? 'items-center' : 'items-start'
        )}
      >
        <Link href="/" className="font-bold text-xl truncate">
          {state === 'collapsed' ? 'J' : 'JMK Icon'}
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>General</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/getting-started'} tooltip="Getting Started">
                  <Link href="/getting-started">
                    <BookOpen />
                    <span>Getting Started</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/license'} tooltip="License">
                  <Link href="/license">
                    <Scale />
                    <span>License</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/bug-report'} tooltip="Bug Report">
                  <Link href="/bug-report">
                    <Bug />
                    <span>Bug Report</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Icons Library Section */}
        <SidebarGroup>
          <SidebarGroupLabel>Libraries</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/' && currentLib === 'all' && !currentCat}
                  tooltip="All Icons"
                >
                  <Link href="/">
                    <Grid />
                    <span>All Icons</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/' && currentLib === 'ibm' && !currentCat}
                  tooltip="IBM Icons"
                >
                  <Link href="/?lib=ibm">
                    <Server />
                    <span>IBM Icons</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === '/' && currentLib === 'google' && !currentCat}
                  tooltip="Google Icons"
                >
                  <Link href="/?lib=google">
                    <Box />
                    <span>Google Icons</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Categories Section (Visible only on Home page) */}
        {pathname === '/' && currentCategories.length > 0 && (
          <>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>Categories</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {currentCategories.map((category, index) => (
                    <SidebarMenuItem key={`${category.name}-${index}`}>
                      <SidebarMenuButton
                        asChild
                        isActive={currentCat === category.name}
                        className="text-sm"
                        tooltip={category.name}
                      >
                        <Link href={`/?lib=${currentLib}&cat=${encodeURIComponent(category.name)}`}>
                          <Layers className="h-4 w-4" />
                          <span className="truncate">{category.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
