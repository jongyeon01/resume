import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * shadcn 규약의 `cn()` — clsx로 조합 후 tailwind-merge로 충돌 정리.
 * 이 프로젝트의 `@theme`은 색 토큰뿐이라 기본 twMerge로 충분하다
 * (portfolio처럼 커스텀 타입·간격 스케일을 등록할 필요 없음).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
