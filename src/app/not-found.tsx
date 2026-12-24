import EditorialLink from "@/components/EditorialLink";

export default function NotFound() {
  return (
    <main className="page py-16">
      <p className="text-text-muted">404</p>
      <h1 className="mt-4 mb-6">페이지를 찾을 수 없습니다</h1>
      <p className="mb-6 text-text-muted">
        주소가 바뀌었거나 삭제된 페이지입니다.
      </p>
      <EditorialLink href="/">이력서로 가기</EditorialLink>
    </main>
  );
}
