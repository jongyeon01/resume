import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/**
 * 버튼 규격 — portfolio `components/ui/button.tsx`와 같은 shadcn 패턴(cva+cn).
 * shadcn 본체는 쓰지 않는다(토큰 이름 충돌). variant는 accent 예산 등급:
 * accent(틴트) > outline(테두리) > bare(텍스트). 원색 채움은 없다.
 * `text-meta` 대신 이 프로젝트의 mono 라벨 규격(text-xs·tracking-widest)을 쓴다.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center font-mono text-xs font-medium uppercase tracking-widest transition-colors duration-300 active:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
  {
    variants: {
      variant: {
        // 태그와 같은 accent 틴트
        accent:
          "rounded-[5px] border border-accent/25 bg-accent/[0.07] text-text hover:border-accent/50 hover:text-accent",
        // accent 옆에 서는 짝 — 글자는 본문색, accent는 hover에만
        outline:
          "rounded-[5px] border border-text/30 text-text hover:border-accent/50 hover:text-accent",
        // 테두리 없는 텍스트 버튼
        bare: "rounded text-text hover:text-accent",
      },
      size: {
        md: "px-6 py-3",
        sm: "px-2 py-1",
        none: "",
      },
    },
    defaultVariants: { variant: "accent", size: "md" },
  },
);

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants>;

/** `<a>`/`<Link>`에는 컴포넌트 대신 `buttonVariants()`를 className에 건다 */
export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
