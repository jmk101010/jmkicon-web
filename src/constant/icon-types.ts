export type IconLibraryType = 'ibm' | 'google' | string;

// 앱 전체에서 사용할 가공된 아이콘 정보
export interface Icon {
  name: string;
  libraryType: IconLibraryType;
  libraryName: string;
  categoryName: string;
  categoryDescription?: string; // 카테고리 설명 추가
}

// 데이터 파일(ibm-icons.ts 등)에서 사용할 단순화된 구조
export interface RawIconCategory {
  name: string;
  description?: string; // 카테고리 설명 추가
  icons: string[]; // 아이콘 이름만 문자열 배열로 관리
}

export interface RawIconLibrary {
  type: IconLibraryType;
  name: string;
  url?: string;
  categories: RawIconCategory[];
}

// 기존 호환성을 위한 타입 (필요한 경우)
export interface IconCategory {
  name: string;
  description?: string;
  icons: Icon[];
}

export interface IconLibrary {
  type: IconLibraryType;
  name: string;
  description?: string;
  url?: string;
  categories: IconCategory[];
}
