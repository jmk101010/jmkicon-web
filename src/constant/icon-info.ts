import { Icon, IconLibrary, IconLibraryType, RawIconLibrary } from './icon-types';
import { IBM_ICON_DATA } from './ibm-icons';
import { GOOGLE_ICON_DATA } from './google-icons';

export * from './icon-types';

// Raw 데이터를 앱에서 사용하는 전체 데이터 구조로 변환하는 함수
function hydrateLibrary(rawLibrary: RawIconLibrary): IconLibrary {
  return {
    ...rawLibrary,
    categories: rawLibrary.categories.map((category) => ({
      name: category.name,
      description: category.description, // 카테고리 설명 전달
      icons: category.icons.map((iconName) => ({
        name: iconName,
        libraryType: rawLibrary.type,
        libraryName: rawLibrary.name,
        categoryName: category.name,
        categoryDescription: category.description, // 아이콘에도 카테고리 설명 포함
      })),
    })),
  };
}

// 변환된 데이터 내보내기
export const IBM_ICON: IconLibrary = hydrateLibrary(IBM_ICON_DATA);
export const GOOGLE_ICON: IconLibrary = hydrateLibrary(GOOGLE_ICON_DATA);

export { IBM_ICON_DATA, GOOGLE_ICON_DATA };

// 모든 아이콘 라이브러리 배열
export const ICON_LIBRARIES: IconLibrary[] = [IBM_ICON, GOOGLE_ICON];

// 모든 아이콘을 평탄화한 배열 (검색 등에 사용)
export const ALL_ICONS: Icon[] = ICON_LIBRARIES.flatMap((library) =>
  library.categories.flatMap((category) => category.icons)
);

// 라이브러리 타입으로 라이브러리 찾기
export function getLibraryByType(type: IconLibraryType): IconLibrary | undefined {
  return ICON_LIBRARIES.find((library) => library.type === type);
}

// 카테고리 이름으로 아이콘 찾기
export function getIconsByCategory(libraryType: IconLibraryType, categoryName: string): Icon[] {
  const library = getLibraryByType(libraryType);
  if (!library) return [];

  const category = library.categories.find((cat) => cat.name === categoryName);
  return category?.icons || [];
}