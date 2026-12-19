# RuaVerse 2026

루아(다람쥐)와 노아(AI 로봇)의 대화로 소개하는 RuaVerse 원페이지 사이트예요. Jekyll로 만들었고 GitHub Pages로 배포해요.

- 사이트 주소: https://ruaverse.github.io/ruaverse2026/
- 레이아웃 참고: siteleaf.com 랜딩 페이지

## 폴더 구조

| 경로 | 내용 |
|---|---|
| `_config.yml` | 사이트 제목, 설명, 이메일, 주소, 노아 키 비율 |
| `_data/dialogue.yml` | 루아와 노아의 대화 (장면별) |
| `_data/features.yml` | 히어로 아래 3단 소개 |
| `_data/gallery.yml` | 캐릭터 갤러리 이미지 목록 |
| `_data/world.yml` | "또 만나고 싶은 세계" 별자리 단어 |
| `_layouts/default.html` | 공통 HTML 뼈대 |
| `_includes/header.html` | 메뉴와 히어로 |
| `_includes/footer.html` | 푸터 |
| `index.html` | 메인 페이지 본문 |
| `assets/` | CSS, JS, 이미지 |

## 자주 하는 수정

- **문구 바꾸기**: `_data/` 안의 `.yml` 파일만 고치면 돼요. HTML은 건드리지 않아도 됩니다.
- **갤러리 이미지 추가**: `assets/images/`에 파일을 넣고 `_data/gallery.yml`에 한 줄 추가해요.
- **캐릭터 비율**: `_config.yml`의 `noah_ratio` (키 비교 시트 기준 0.674).

## 배포

1. GitHub 저장소 → Settings → Pages
2. Source: **Deploy from a branch**, Branch: **main** / **(root)** → Save
3. 1~2분 뒤 위 주소에서 확인

## 내 컴퓨터에서 미리보기 (선택)

Ruby와 Jekyll을 설치한 뒤:

```
gem install jekyll
jekyll serve
```

그리고 http://localhost:4000/ruaverse2026/ 를 열어요.
