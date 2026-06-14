export interface Profile {
  position: string;
  name: string;
  summary: string;
  contacts: string[];
}

export const profile: Profile = {
  position: "POSITION",
  name: "홍길동",
  summary: "한 줄 소개를 여기에 작성합니다.",
  contacts: ["email@example.com", "github.com/username"],
};
