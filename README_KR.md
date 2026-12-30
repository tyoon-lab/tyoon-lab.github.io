# Yoon Lab 홈페이지 — 리뉴얼 기록 및 운영 매뉴얼

최종 기록 갱신: 2026-12-10 (KST)  
구축·리뉴얼 단계 종료, 운영·유지보수 단계로 전환.  
이 파일은 새 작업 세션에서 먼저 읽는 인계 문서이다. 아래 내용은 리뉴얼 논의와 GitHub main의 실제 소스 및 커밋 이력을 대조하여 작성했다. 기준 소스 커밋: [8056a146](https://github.com/tyoon-lab/tyoon-lab.github.io/commit/8056a1466725d6689c5b42c60b5942da8a545e84). 이후 변경은 GitHub의 최신 파일을 우선한다.

## 1. START HERE — 운영 원칙

- 공식 홈페이지: https://yoonlab.khu.ac.kr/
- GitHub: https://github.com/tyoon-lab/tyoon-lab.github.io (public, main)
- 기존 Google Sites: https://sites.google.com/khu.ac.kr/yoonlab/
- GitHub는 배포 소스, 변경 이력, 운영 결정과 기술 기록의 기준이다. 개인/내부 자료와 원본 관리용 Excel, 대용량 작업 중간 파일은 적절한 비공개 Drive 등에서 관리한다.
- 새 세션에서는 먼저 이 문서와 관련 실제 소스를 확인한다. 과거 채팅의 코드 조각보다 최신 main의 코드와 승인된 문구가 우선한다.
- 이제 전체 디자인을 다시 만드는 단계가 아니다. 필요한 내용만 수정하고 기존 디자인과 기능을 유지한다. 대규모 변경은 목적과 영향 범위를 명확히 한다.
- 작업 완료 시 실제 변경 파일, 검증 결과, 남은 문제, commit 정보를 기록한다. 실제 배포나 검색 색인 여부를 확인하지 않았다면 완료로 단정하지 않는다.
- 공개 저장소이므로 미발표 연구 데이터, 내부 논의 원문, 성적표, 지원자 정보, 개인 연락처, 인증 정보, 서명 포함 행정 서류를 새로 저장하지 않는다. 기존 공개용 데이터라도 추가 공개에 적합한지 점검한다.

## 2. 연구 정체성과 장기 학문적 방향

공식 연구실명은 Electrochemical Engineering Lab (Yoon Lab).  
장기 연구 정체성은 **Mechanistic Electrochemical Diagnostics — 기전 기반 전기화학 진단**.

이 표현은 이미 독립적으로 정립된 학문 분야라고 주장하는 이름이 아니라, 연구실이 장기적으로 구축하려는 연구 방향이다. 단순히 배터리나 부식 등 응용 대상에 의해 정체성을 정의하지 않고, 전기화학적 측정으로부터 직접 관측하기 어려운 반응·수송·계면 상태를 해석하고 정량화하는 공통 질문을 중심에 둔다.

연구의 공통 구조:
- 측정: EIS/DRT, PITT/GITT, transient current, QCM, RRDE, OCP 등과 보완적 물성 분석
- 정보 표현 및 추출: 시간상수, 반응속도, 전하량·기여 성분, 저항, 질량 변화, 수송 특성 등
- 물리적 해석: 신호가 제공하는 정보와 모델 가정, 식별 가능성 및 해석의 한계를 검토
- 활용: 반응 상태 및 열화 진단, 작동 조건·이력에 따른 성능 예측과 소재·소자 이해

특정 분석 기법이나 특정 소재에 연구 정체성을 제한하지 않는다. 계면, 열화, 부식, 수송은 주요 연구 대상이며, 배터리·전해질·수전해·전기변색·센서 등은 연구 방법론을 발전시키고 검증하는 응용 영역이다. 진단과 예측을 장기적으로 연결하되, 아직 입증되지 않은 기능을 이미 달성한 성과처럼 소개하지 않는다.

공통 언어를 논문, 강연, 연구과제, 홈페이지에 자연스럽게 축적한다. 장기적으로 대표 연구, 방법론 논문, 리뷰/Perspective, 재현 가능한 분석 도구 및 적용 사례를 통해 학문적 정체성을 공고히 하는 것이 목표이다. 논문마다 기계적으로 동일 슬로건을 반복하는 것은 목적이 아니다.

## 3. 디자인 및 편집 철학

- 학술 연구실로서 전문성, 가독성, 연구 정체성, 실제 성과에 근거한 설명을 우선한다.
- Deep navy/charcoal + muted gold, 밝은 본문 배경, 일관된 여백과 타이포그래피를 유지한다.
- Home의 Hero는 포스터처럼 제목·장식·그림이 서로 경쟁하지 않도록 한다. 장식 신호 그림은 보조적이며 실제 계측 데이터로 해석되도록 제시하지 않는다.
- 연구실 로고는 헤더의 작은 크기에서 식별 가능한 굵은 선의 원형 심볼(v2 방향). 전체 워드마크는 큰 화면과 PPT 등에서 적합하다. 대학 소속 표기는 명확하게 유지한다.
- 모바일은 브랜드와 가로 스크롤 가능한 내비게이션을 정돈하고, 전체 페이지 가로 넘침을 방지한다. 데스크톱의 콘텐츠 폭·여백이 모바일 수정으로 무너지지 않도록 한다.
- People은 PI 중심으로 과도하게 치우치지 않게 대학원생 카드의 사진·크기·여백을 확보한다. 데스크톱 2열, 작은 화면 1열 방향. 사진이 없으면 이니셜/이름 기반 대체 표시를 사용한다.
- Research에는 연구 주제와 대표 논문을 함께 제시하고, Publications는 전체 목록 중심으로 간결하게 유지한다.
- News는 공식 연구 성과·이정표 중심, Gallery는 연구실 일상 및 사진 기록 중심으로 역할을 분리한다.
- Join Us는 지원자에게 따뜻하고 간결하게 말한다. 최초 문의에 성적표를 요구하지 않으며, 독립적 과학 질문을 발전시키는 교육 철학을 강조한다.
- 내용은 영어 중심. 기술 표현을 불필요하게 반복하거나 과도한 홍보성 표현을 사용하지 않는다.

## 4. 현재 사이트 결과물 (main 소스 확인 기준)

| 페이지 | 소스 | 내용 |
| --- | --- | --- |
| Home / | index.html | 정체성, 연구 주제, 갤러리 사진 3개, 연구 하이라이트, 최신 News, 모집 |
| Research /research/ | research.md | 4개 연구 주제, 3단계 분석 접근, 주제별 대표 논문 |
| People /people/ | people.md | PI, 대학원생, 조건부 학부연구생, Alumni |
| Publications /publications/ | publications.md | 연도별 전체 논문, DOI/외부 링크 |
| News /news/ | news.md | 역순 공식 소식 타임라인 |
| Gallery /gallery/ | gallery.md | 사진 및 설명 카드 |
| Join Us /join/ | join.md | 지원자·협력자 안내, 연락 방법, 연구 문화 |
| Contact /contact/ | contact.md | 소속, 주소, 이메일, 문의 |

### Home 최신 확정 소스 문구

- H1: Mechanistic Electrochemical Diagnostics
- Tagline: Decoding interfaces, degradation, corrosion, and transport from electrochemical signals.
- Description: Yoon Lab develops quantitative electrochemical diagnostics that connect measurable signals with the hidden mechanisms governing performance, lifetime, and failure in energy materials and devices.
- About kicker: From signals to mechanisms
- About lead: Electrochemical signals serve as inverse probes of hidden system states.
- About detail: By combining impedance, transient response, mass change, and complementary characterization with physics-based analysis, we quantify reaction kinetics, transport limitations, interfacial degradation, and corrosion.
- Research Themes title: Quantitative Diagnostics for Electrochemical Systems

초기 Hero 제목은 “Decoding Electrochemical Interfaces, Degradation, and Corrosion”이었으나, 이후 연구 정체성 자체를 H1으로 올렸다. 초기 문구를 실수로 복원하지 않는다.

### Research

Hero: Electrochemical signals as windows into hidden states and mechanisms

연구 주제 순서 (`_data/research.yml`):
1. Advanced Electrochemical Diagnostics
2. Electrochemical Interfaces and Degradation
3. Corrosion in Energy Materials
4. Solid-State and Polymer Electrolytes

Approach: Signal acquisition → Parameter extraction → Mechanistic interpretation.

대표 논문 그룹은 별도 `_data/publication_themes.yml`의 category slugs/interfaces, corrosion, diagnostics, energy-materials에 따르며, 위의 4개 연구 소개 카드와 데이터 분류를 혼동하지 않는다.

### People

PI: Taeho Yoon, Ph.D., Associate Professor. PI 카드 제목은 Electrochemical Engineering Lab, 아래 소속은 Department of Chemical Engineering, Kyung Hee University. 학력·경력·연구 관심 및 Google Scholar/ORCID 링크 제공.

기준 소스에는 대학원생 4명(Seonghyeon Park, Yunju Kang, Yunjeong Kim, Uihyeon Lee)이 있다. 이의현은 Graduate Students의 Early-start M.S. Course로 이동 완료. Undergraduate Researchers는 데이터가 비어 있으면 표시하지 않는다. 최신 신분·사진·공개 이메일은 `_data/people.yml`을 확인하며 이 문서에 중복 기록하지 않는다.

### Join Us (승인 문구)

Title: Build electrochemical insight together

Subtitle: Yoon Lab welcomes students and collaborators who want to connect electrochemical measurements with hidden interfacial processes, degradation, and corrosion.

Contact materials:
> Attach basic materials. A CV or resume and a short description of your research interests, relevant coursework, or previous project experience are helpful.

Lab culture:
> We value careful experiments, honest interpretation, quantitative reasoning, clear writing, and steady progress. Students are encouraged to connect physical understanding with experimental evidence and to develop their own scientific questions.

이전 “Build quantitative electrochemical science together”는 정량적이라는 표현이 제목에서 다소 부자연스럽다는 이유로 변경했다. 초기 연락 단계의 transcript 요구도 삭제했다. Lab culture에서는 연구실 슬로건보다 학생의 연구 태도와 성장에 초점을 둔다.

### News / Gallery / Contact

- News: 논문 accept/published, 모집, 합류, 수상, 학회, 학위 심사, 졸업, 주요 연구실 이정표. 단순 식사·회식·반복 모임 등은 Gallery에 적합하다. 공식 성취에는 Congratulations! 사용 가능.
- Gallery: 초기 placeholder 설계에서 실제 사진·캡션으로 확장했다. 기준 main에는 사진 경로가 지정된 12개 항목이 있다. Home 사진 strip은 gallery 데이터의 앞 3개 항목을 사용한다. 현재 Home strip에는 빈 이미지 처리 조건이 없으므로 첫 3개 항목은 실제 이미지가 있는 것으로 관리하거나 향후 템플릿을 개선한다.
- Contact: Address, Email, Inquiries 카드. 공식 이메일과 주소의 기준은 `_config.yml`의 lab 항목이다. 기존 홈페이지 링크를 문의 카드로 대체했다.

## 5. 리뉴얼 과정과 결과 (GitHub 기록)

상세 소스와 이전 버전은 commit history에서 보존한다. 아래는 흐름을 파악하기 위한 주요 이정표이며 모든 중간 ZIP이나 채팅을 복제한 목록은 아니다.

| 단계 | 주요 결정/결과 | 관련 commit |
| --- | --- | --- |
| 초기 구축 | Google Sites에서 GitHub Pages/Jekyll 기반으로 이동, 최신 Ruby/Jekyll 스택 채택 | [c2ba1d32](https://github.com/tyoon-lab/tyoon-lab.github.io/commit/c2ba1d32) |
| 빌드 안정화 | 로컬 lock 및 생성 파일 제외, Actions 빌드 | f0a630e5, e367bf90 |
| 디자인/정보 구조 | Footer 정리, 전체 논문 목록 간소화, 불필요 파일 제거 | 6d3d02fc, 68ead9f1, 8275c63d |
| 반응형 | 모바일 가로 넘침·헤더·로고 수정, 데스크톱 폭 복원 | 2f4a52ec, 9e9fdb6b, d7c19195, 4e873c0f, 46baa438, 79a422a0 |
| 콘텐츠 | People 개편, News 타임라인, Contact 정리, 하이라이트 업데이트 | a8765269, 6fa9ccf3, a279f4ad, 7be2af75 |
| CSS/브랜딩 | CSS 통합, 갤러리 사진/캡션, 대학 소속 마크, PI 제목/사진 균형 | d1fd0a3f, 4c34e2b5, 435b82a6, 6e8db7b7, 52c2608c |
| Hero/로고 | 시각적 위계 조절, 기존 YL 마크를 실제 로고로 교체 | 07ff8a7c, eca67575 |
| 모집/구성원 | Join Us 문구 수정, 대학원생 이동 | 0602277a, 4a4771f3 |
| 도메인/검색 | 학교 도메인, sitemap, Search Console 설정 | 1df67074, cc448601 |
| 공개 콘텐츠 | 구성원 사진/리뉴얼 소식, DOI 추가 및 보완 | a1c938c3, 36349b27, 81ce6467 |
| 정체성 강화 | Mechanistic Electrochemical Diagnostics를 Home 중심에 배치, 메시지 위계 정리 | 26d689e1, 6dc9ceef |
| 연구 설명/현장감 | Research 범위 및 3단계 접근 정리, Home 사진 strip 추가 | 289b2142, 8056a146 |

CSS는 이미 한 차례 통합했다. 이후 추가 조정이 쌓였으므로 향후 중복 선택자와 !important를 점검하되, 잘 작동하는 규칙을 일괄 삭제하지 않는다. 이전 패치 ZIP보다 현재 main이 최종 결과물이다.

## 6. 파일 구조와 수정 위치

| 대상 | 파일 |
| --- | --- |
| 공통 사이트 정보, URL, 소속/연락처, 플러그인 | _config.yml |
| 연구 소개 카드 | _data/research.yml |
| 논문 분류 이름과 설명 | _data/publication_themes.yml |
| 전체 및 대표 논문 | _data/publications.yml |
| Home 대표 성과 | _data/highlights.yml |
| PI, 재학생, 졸업생 | _data/people.yml |
| 뉴스 | _data/news.yml |
| 갤러리 및 Home 사진 | _data/gallery.yml |
| 전체 레이아웃 및 HTML head | _layouts/default.html |
| 헤더/내비게이션/로고 | _includes/header.html |
| 푸터 | _includes/footer.html |
| 디자인 | assets/css/style.css |
| 모바일 메뉴 동작 | assets/js/main.js |
| 사진 | assets/images/people/, assets/images/gallery/ |
| 헤더 로고 | assets/images/logo-yoonlab-mark.png |
| 실제 연결된 favicon | assets/images/favicon.svg |
| 검색 크롤링 안내 | robots.txt |
| Ruby 의존성 | Gemfile |
| 배포 자동화 | .github/workflows/pages.yml |
| 운영 및 리뉴얼 기록 | README_KR.md (Jekyll 빌드 제외) |

## 7. 콘텐츠 업데이트 실무

### 공통

1. GitHub Desktop에서 main을 Fetch/Pull한 뒤 최신 파일을 수정한다. 다른 세션이 변경한 내용을 덮어쓰지 않는다.
2. YAML의 기존 항목을 복사하여 값만 변경한다. 같은 목록은 같은 들여쓰기(일반적으로 하이픈 앞 공백 2칸)를 사용한다. 탭 금지. 빈 배열은 `[]`, 비어 있는 선택 필드는 `""`로 명확히 표시한다.
3. 공개 정보의 정확성, 공개 동의, 링크, 날짜, 영문 이름 등을 확인한다.
4. 로컬에서 build 및 미리보기 후 변경 diff를 확인한다. 관련 파일만 commit/push한다.

### 논문

원본 Excel은 내부 관리용 기준으로 보관하고, 공개용 YAML만 GitHub에 저장한다. 내부 인센티브·금액·비공개 메모·지원자 정보는 제외한다. 논문 제목, 저자 순서, 저널, 출판연도, DOI 등을 출판사 기록과 대조하고 DOI 중복 및 제목 중복을 확인한다. 기존 레코드의 number 체계는 보존하고 새 항목의 번호와 배치 규칙은 최신 목록과 일관되게 정한다. 전체 목록은 YAML의 순서를 기반으로 연도별 그룹을 만들므로 최신 논문이 먼저 오도록 배치한다.

예시 (실제 논문이 아닌 형식 예제):
```yaml
- number: 1
  year: 2026
  authors: "Author A, Author B"
  title: "Example paper title"
  journal: "Example Journal"
  volume: ""
  issue: ""
  pages: ""
  month: "2026.12.01"
  publisher: ""
  category: diagnostics
  featured: false
  research_featured: false
  featured_order: 999
  highlight: ""
  link: ""
  doi: ""
```
대표 논문이면 `research_featured: true`, 적절한 category 및 featured_order를 선택한다. Research는 해당 category와 플래그를 필터링한다. DOI는 10... 형태의 식별자만 넣는다(템플릿에서 https://doi.org/를 붙임). DOI가 없으면 확인된 link를 사용하고, 둘 다 없으면 제목만 표시한다. Home의 대표 연구 하이라이트는 별도 highlights.yml이므로 의도적으로 바꿀 때 함께 검토한다. Accepted 소식은 News에 추가할 수 있지만 출판 상태와 서지 정보는 구별한다.

### 구성원

```yaml
graduate_students:
  - name: "Example Name"
    role: "M.S. Course"
    email: ""
    photo: ""
    topic: "Example research topic"
undergraduate_students: []
```
실제 수정은 전체 people.yml을 예제로 덮어쓰지 말고 대상 항목만 옮기거나 수정한다. 졸업 시 Current Members에서 제거하고 적절한 alumni_groups 아래 people에 이동한다. 신규 사진은 공개 동의를 받고 assets/images/people/에 넣은 후 photo 경로를 지정한다. 이름 및 소속 정보의 공개 여부를 확인한다.

### News

```yaml
- date: "2026-12-10"
  display_date: "2026.12"
  category: "Publication"
  title: "Example news title"
  summary: "Example summary."
  link: "/publications/"
```
date는 정렬 기준이며 display_date는 선택 사항이다. 실제 날짜를 입력하고 모호한 정확한 날짜를 지어내지 않는다. Home은 최신 3개 News를 표시한다. 모집 공지는 모집 종료 후 현재 상태를 확인하여 갱신한다.

### Gallery

```yaml
- title: "Example photo"
  category: "Conference"
  date: "2026-12"
  image: "/assets/images/gallery/example.jpg"
  description: "Example description."
```
사진 공개 허락 및 저작권 확인, 개인 정보가 보이지 않는지 점검, 크기 최적화 후 파일을 추가한다. 현재 Gallery는 데이터 순서대로 렌더링하며 Home은 앞 3개를 사용한다. 사진을 새로 추가하거나 순서를 변경하면 두 페이지 모두 확인한다.

### Join Us / Contact

모집 대상·학기·문의 문구가 변할 때 join.md, news.yml을 함께 검토한다. 초기 성적표 요청은 추가하지 않는다. 연락처 변경은 _config.yml과 관련 하드코딩된 내용 및 학과·Scholar 링크도 검토한다.

## 8. 로컬 실행과 배포

Windows의 GitHub Desktop에서 저장소를 열고 해당 폴더에서 명령 프롬프트를 실행한다. 개인 PC의 절대 경로는 사람마다 다르므로 저장소 루트를 기준으로 안내한다.

첫 설정 또는 의존성 변경 시:
```cmd
ruby -v
gem -v
gem install bundler
bundle install
```
검증 및 미리보기:
```cmd
bundle exec jekyll build
bundle exec jekyll serve --livereload
```
http://localhost:4000/ 에서 확인. 서버 종료는 Ctrl+C.

현재 Gemfile은 Jekyll ~> 4.4와 Windows/최신 Ruby 호환 의존성을 사용한다. github-pages gem으로 무조건 되돌리지 않는다. 현재 Actions는 Ubuntu, Ruby 3.4, bundler-cache, Jekyll build, upload-pages-artifact, deploy-pages로 구성된다. main push 또는 workflow_dispatch로 실행된다.

GitHub Desktop에서 diff 확인 → 설명적인 commit → push → Actions의 build/deploy 상태 확인 → 공개 사이트 확인. 웹에서 GitHub를 직접 수정했다면 로컬에서 Pull 후 다음 작업을 시작한다. 사이트 캐시 의심 시 Ctrl+F5 또는 ?v=변경값을 사용한다. 단, 캐시 우회는 배포 성공 확인을 대체하지 않는다.

## 9. 학교 도메인과 검색 설정

공식 주소는 https://yoonlab.khu.ac.kr/ 이다. 학교 하위 도메인 연결은 사용자가 정보처에 요청했고 실제 접속 성공을 보고했다. 일반적인 GitHub Pages subdomain 구성은 yoonlab.khu.ac.kr CNAME → tyoon-lab.github.io (https:// 및 끝 / 없이)이며 GitHub Settings → Pages → Custom domain에 학교 주소를 저장한다. 실제 DNS 레코드와 HTTPS 강제 설정은 필요한 때 다시 확인한다. GitHub Actions 방식에서는 CNAME 파일이 필수는 아니며 현재 main에 CNAME 파일은 없다. 설정이 정상인 사이트에 임의로 추가하지 않는다.

- _config.yml: url = https://yoonlab.khu.ac.kr, baseurl = "", title 및 description 설정 완료.
- Gemfile 및 plugins에 jekyll-seo-tag, jekyll-sitemap 존재.
- robots.txt: User-agent: *, Allow: /, Sitemap: https://yoonlab.khu.ac.kr/sitemap.xml.
- sitemap.xml은 빌드 시 자동 생성된다. 원본 폴더에 없더라도 정상.
- 사용자가 sitemap.xml에서 8개 공식 URL(모든 메뉴 페이지)을 확인했고 Search Console 소유권 인증과 sitemap 제출 완료를 보고했다.
- Search Console: https://search.google.com/search-console/ ; URL-prefix property https://yoonlab.khu.ac.kr/ ; sitemap.xml 제출.
- 학과 홈페이지와 Google Scholar 링크도 연결했다고 보고했다.
- Google Sites 이전 안내를 권장했다. 아래 문구와 버튼을 기존 사이트 최상단 또는 공지 영역에 넣는다. 2026-12-10 공개 Google Sites에서 이전 공지 및 Visit New Website 버튼 게시를 확인했다.

> Yoon Lab has moved to a new official website.  
> New website: https://yoonlab.khu.ac.kr  
> This Google Sites page is no longer actively updated.

버튼: Visit New Yoon Lab Website → https://yoonlab.khu.ac.kr/

검색 제출과 실제 검색 색인은 서로 다르다. Search Console에서 sitemap 성공 여부, 색인 및 URL 검사 상태를 추후 확인한다. 인증 파일/기존 인증 방식을 임의로 삭제하지 않는다.

## 10. 검증, 문제 해결 및 알려진 기술 부채

| 문제 | 조치 |
| --- | --- |
| YAML did not find expected key | 오류 줄과 위·아래 목록 들여쓰기 확인. 실제 사례: Uihyeon Lee 항목 하이픈 앞 공백 1칸을 2칸으로 맞춤. |
| Ruby/Bundler 호환 문제 | Ruby 및 Gemfile 확인. 로컬 Gemfile.lock이 다른 환경에서 생성되어 충돌하는 경우 백업 후 로컬 lock을 재생성하고 bundle install. 정상 lock을 무조건 제거하지 않는다. |
| 로고 변경이 안 보임 | 실제 header의 span.brand-mark.brand-logo 및 이미지 경로를 확인하고 캐시·배포를 점검. |
| 공개 사이트에 변화 없음 | GitHub Desktop push, Actions 성공, custom domain, 캐시를 차례로 확인. |
| 모바일 화면 옆으로 넓어짐 | 내비게이션 overflow-x, 컨테이너 폭, grid min-width, 이미지 크기 및 breakpoint 점검. |
| sitemap에 이전 주소가 남음 | _config.yml url/baseurl 및 재빌드 확인. |

기준 사용자가 제공한 Lighthouse Desktop 화면: Performance 100, Accessibility 90, Best Practices 100, SEO 100, Agentic Browsing 1/2 (Accessibility tree is not well-formed). 이는 당시 측정 결과이며 전체 사이트나 현재 성능 보증이 아니다. Agentic Browsing의 실패 상세 요소는 확인되지 않았다. 추후 Lighthouse 상세 항목을 펼쳐 실제 실패 요소를 확인하고, semantic HTML, 접근성 이름, SVG, heading, 대비 등을 검증한다.

이번 문서화 중 실제 소스에서 발견한 사항 (문서 갱신 외 별도 수정은 하지 않음):
- SEO: 2026-12-10 유지보수에서 `{% seo %}`를 _includes/header.html에서 _layouts/default.html의 실제 head로 옮기고 수동 title/description을 제거했다. 소스 검토 완료; 배포 HTML의 canonical, meta description, Open Graph 및 title 단일 출력 확인은 후속 검증 사항이다.
- favicon은 현재 _layouts/default.html에서 기존 YL 문자가 들어간 favicon.svg를 연결한다. 헤더 새 로고와 favicon을 동일하게 가져갈지 판단할 것(작은 아이콘에는 단순화된 심볼이 적합할 수 있다).
- Navigation: 2026-12-10 유지보수에서 People과 Contact의 front matter에 nav 값을 추가하고 8개 메뉴의 활성 링크에 aria-current="page"를 지정했다. 실제 렌더링 검증은 후속 사항이다.
- _config.yml의 lab.current_site는 이전 Google Sites 주소를 담고 있다. 레거시 주소로 쓰이는지 실제 사용처를 확인 후 필요한 경우 명칭/값을 정리한다.
- style.css는 d1fd0a3f에서 통합 작업이 이루어졌으나 그 이후 추가 규칙이 있다. 화면 회귀 검증 없이 대규모 정리를 하지 않는다.

## 11. 배포 검수 체크리스트와 운영 주기

- [ ] 변경 대상 및 최신 main 확인, 공개 데이터만 반영
- [ ] YAML 문법, Jekyll build, 오류 없는지 확인
- [ ] 대상 페이지와 연관 페이지(특히 Home) 데스크톱/모바일 확인
- [ ] 이미지/링크/DOI/이메일/메뉴 및 가로 넘침 확인
- [ ] 의도하지 않은 변경이 없는지 diff 확인
- [ ] commit/push, Actions build/deploy 확인
- [ ] 공식 URL에서 반영 확인
- [ ] 주요 변경 이유와 남은 문제 기록

논문 출판 → Publications + 필요 시 News/Research/Highlights.  
학생 합류·졸업 → People + 필요 시 News.  
학회·수상 → News 및 Gallery.  
사진 추가 → Gallery 및 Home strip.  
모집 기간 변경 → Join Us 및 News.  
주기적으로 링크, HTTPS, 색인 상태, 모바일 접근성, 공개 정보 정확성 확인.

## 12. 기록 범위와 남은 일

리뉴얼의 실제 결과물은 위에 명시한 기존 main 소스와 Git commit 이력에 보존되어 있다. 과거 대화에서 제공된 중간 ZIP/스크린샷 전체를 이번 갱신에서 재수집하거나 다시 업로드하지 않았다. 승인된 결정과 시행착오를 문서에 통합했고, 과거 파일을 복원하여 현재 배포 소스를 덮어쓰지 않았다.

운영 우선순위: SEO 수정 배포 검증, Search Console 색인 상태, favicon/접근성 확인, 구성원 및 논문 업데이트. 홈페이지를 다시 디자인하는 것은 우선순위가 아니다.

## 13. 운영 기록 — 2026-12-10

- 인계 커밋 9c917f0의 Pages workflow #36 성공 및 공식 Home 접근 확인. 기존 Google Sites 이전 공지와 버튼 확인.
- SEO 태그 head 이동, 수동 title/description 제거 및 People/Contact 활성 메뉴와 aria-current 보완. 디자인/CSS/연구 문구/데이터 변경 없음.
- 정적 소스 검증: SEO 호출 위치 1개, 8개 nav 활성 조건 및 두 페이지 front matter 확인. 수정 후 Jekyll 빌드, 배포 HTML 및 모바일 화면 검증은 아직 수행하지 않았다.
- sitemap.xml은 이번 외부 조회 도구에서 직접 읽지 못했다. 실제 sitemap 상태나 Google 색인 상태를 실패로 단정하지 않는다.
- Spring 2027 모집 공지 상태와 2026년 이후 Gallery 사진은 PI 확인 후 업데이트한다. 공개 모집 여부와 신규 콘텐츠를 추정하여 변경하지 않는다.

### 2026-12-10 — News 및 사진 갱신

- SEO/navigation 수정 커밋 229f0e8의 Pages workflow #37 완료 및 success 확인. 공개 Home/People 페이지 접속 및 제목 확인; 외부 조회는 HTML 원문 head의 모든 태그를 제공하지 않아 canonical, Open Graph, 중복 태그와 aria-current의 최종 실측은 미완료. Sitemap 직접 조회와 Search Console 색인 확인도 미완료.
- 첨부 사진 12장(2025.11~2026.11) 검토. News에는 2026.11 학부연구생 학술제 포스터 발표 우수상, 2026.11 KECS 강윤주 발표, 2026.10 KSIEC 박성현 발표 추가; 2025.11 두 학회의 김수현 발표 기록 보완. 날짜는 확인된 연월만 사용. News 커밋 c985843.
- Gallery 신규 12장 및 기존 12장 보존용 YAML과 웹 최적화 JPG(긴 변 최대 1800 px, EXIF 미포함)를 별도 적용 ZIP으로 준비. 첨부 바이너리를 GitHub에 직접 전송할 수 없는 연결 제약으로 아직 Gallery에는 미반영. 이미지 파일과 gallery.yml을 함께 적용하여 깨진 이미지가 발생하지 않도록 한다. Home의 첫 3개 사진은 Gallery 순서에 연동된다.
- People의 undergraduate_students가 빈 배열이 아니라 null 항목 1개인 배열이라 실제 페이지에 빈 Undergraduate Researchers 카드가 표시됨. 다음 유지보수 제안: 빈 배열 []로 수정. 모집 공지 현행화, 졸업생 소속 확인, 세로 사진 잘림/원본 보기, Home 대표 사진 선택, SEO/접근성 및 최신 논문 검토는 별도 제안 사항이며 임의 변경하지 않음.

### 2026-12-10 — PI 승인에 따른 운영 개선

- 학부연구생 영역 유지: 명단이 없을 때 빈 인물 카드 대신 Join Us 안내를 표시한다. 김수현 졸업생 소속은 공란 유지(개인 취업 관련 사항은 공개 기록하지 않는다).
- News 모집 공지를 Fall 2027로 갱신하고 Join Us에도 학기를 표시. 2026.02 김수현 석사 졸업 소식 추가(정확한 일자는 미확인).
- Gallery와 Home 사진은 날짜 내림차순 유지, Home은 실제 사진이 있는 최신 3개. Gallery 카드에서 원본 비율을 유지하고 클릭 시 전체 사진을 확대, 이전/다음 및 키보드·Esc 조작 가능. Home의 대표 썸네일은 기존 디자인 유지. 별도 사진 업로드 ZIP은 아직 미적용이면 이미지와 gallery.yml을 함께 반영한다.
- 논문 데이터 89편, DOI 누락 0, DOI/제목 중복 0 (저장소 정적 확인). 외부 최신 논문 검색에서 추가할 확정 논문을 식별하지 못했으므로 공개 목록은 변경하지 않았다. DOI별 외부 응답과 서지정보 전체 대조는 아직 미완료.
- Research 검토: 기존 4개 주제는 정체성과 일치. 장기적으로 진단 외 성능 예측, 시간상수/기여량 표현, 실험 설계 및 수전해·전기변색·센서 적용 사례의 비중을 검토할 수 있다. PI 지시에 따라 Research 본문 및 연구 데이터 변경 없음. SEO 승인에 따른 검색 설명문만 별도 보완.
- 기존 favicon.svg(YL)와 현재 헤더 logo-yoonlab-mark.png를 비교 안내. PI 최종 결정: 기존 YL favicon 유지; 교체하지 않는다.
- SEO 페이지별 description 보완, 접근성 개선(건너뛰기 링크, 키보드 포커스, 장식 이미지 대체 텍스트, SVG 접근성 이름, Gallery dialog, 모션 감소 설정), 자동 검증 scripts/validate_site.py 추가. Jekyll 빌드 후 배포 전에 8개 페이지 head SEO/active nav, sitemap, 로컬 링크/이미지, YAML, DOI·제목 중복과 빈 구성원 항목을 점검. 외부 DOI 도달성, 검색 색인, 실제 브라우저 화면/Lighthouse 수동 검증은 별도. 이번 변경 후 Actions 및 화면 검증은 커밋 이후 확인.

- 검증 workflow #40: Jekyll build 성공, 자동 검사에서 og:description 오탐으로 배포 차단. jekyll-seo-tag 2.9.1 실제 템플릿은 name="twitter:description"과 property="og:description"을 동일 태그에 넣으므로 두 속성을 각각 읽도록 파서를 수정했다. SEO 검증 기준은 완화하지 않았다.

### 2026-12-10 — 운영 후속 점검

- PI 결정: 기존 favicon.svg(YL)는 변경하지 않는다.
- 사진 업로드: Gallery 업데이트 ZIP을 최신 main으로 Pull한 로컬 저장소 루트에 풀어 _data/gallery.yml 및 JPG 12장을 함께 커밋하고 Push한다. 기존 사진 삭제 금지. 별도 작업 파일은 현재 저장소에 아직 업로드되지 않았다.
- workflow #41의 build/자동 검증/deploy 성공 확인. 공개 검색에서 공식 Home 결과 확인(수집된 이전 버전); Google의 개별 URL 색인 여부는 Search Console URL 검사 필요.
- 공개 사이트 Lighthouse 재측정용 별도 workflow 추가(홈 및 Gallery, 데스크톱/모바일, 수동 재실행 가능). Lighthouse 원본 JSON은 14일 보존하며 점수/실패 항목은 로그에 기록. 공개 HTML head·sitemap·robots.txt 확인도 별도 실행한다. 배포에 영향 없는 진단 workflow이며 결과는 실행 로그를 확인한다.

- Lighthouse 실측 완료: [run 48479268371](https://github.com/tyoon-lab/tyoon-lab.github.io/actions/runs/48479268371), v13.8.0, 2026-12-10 14:24 KST. 성능/접근성/모범사례/SEO/Agentic Browsing: Home desktop 100/96/100/100/100, Home mobile 88/95/100/100/100, Gallery desktop 100/95/100/100/100, Gallery mobile 86/95/100/100/100. 접근성 감점은 밝은 배경 위 금색 텍스트(#c99a2e, 대비 2.42–2.57:1, 요구 4.5:1)에서 확인. 변경 제안만 기록하고 색상은 이번 점검에서 변경하지 않았다. Agentic Browsing은 해당 4회 검사 모두 100. 사진 신규 업로드 전 상태에서 측정했으므로 업로드 후 모바일 성능 재측정 권장.
- 공개 HTML 실측: 공식 8개 URL HTTP 200, title/description/og:title/og:description/canonical/og:url 각각 head 내부에서 1회 확인, canonical 및 og:url 공식 URL 일치, description 8종 고유, Fall 2027 Home/News/Join 확인. robots.txt 전체 허용 및 sitemap 연결 정상. sitemap.xml HTTP 200, 8개 정식 URL 모두 포함하나 Publications 중복 1건, Research 중복 2건 및 Google 인증 파일 1건 추가 포함(총 12개 loc); 향후 중복 정리 검토, 인증 파일 삭제 금지. Search Console 계정 URL 검사/색인 통계는 접근 권한 없어 확인하지 못함. 공개 검색 결과 Home 발견은 Google 전체 색인 확인을 대체하지 않음.

### 2026-12-10 — 밝은 배경 금색 텍스트 대비 개선

- PI 승인에 따라 기존 브랜드 금색 #c99a2e 및 어두운 배경, 로고, favicon, 장식선/아이콘은 유지하고 밝은 배경 위 작은 금색 텍스트만 #89671d(일반 밝은 배경) 및 #805e18(연한 금색 배경)로 조정. WCAG 대비 계산: #89671d는 흰색 5.22:1, 크림 4.92:1, 회색 4.91:1; #805e18은 연한 금색 #f7ecd0 대비 5.06:1. 기존 약 2.42–2.57:1 대비 개선. 밝은 배경에서의 금색 링크 hover도 해당 텍스트 토큰 사용.
- 최신 main에서 Gallery 신규 사진 반영(총 24개 데이터 항목) 확인. 이번 작업에서는 사진/연구 내용/레이아웃 변경 없음.
- Lighthouse workflow는 배포 성공 이후 자동 실행되도록 조정하여 이전 배포본을 측정하는 경쟁 조건을 줄임. 수동 실행도 유지. 이번 색상 변경의 배포 및 실제 측정 결과는 Actions에서 확인.

### 2026-12-10 — Gallery 사진 선별

- PI 요청으로 2026년 5월 Teacher's Day group photo 및 Lab dinner 사진 2장을 Gallery 목록과 현재 공개 이미지 파일에서 제외. 2025년 Teacher's Day group photo, 2026년 Teacher's Day photo booth 및 나머지 사진은 유지. 총 22개 항목. Home 최신 3장과 News는 변경 없음. Git 이력에는 이전 파일이 남아 있을 수 있으며 이력 재작성은 하지 않음.

### 2026-12-10 — Home 사진 카드 높이 복원

- 세로형 신규 사진 추가 후 Home 사진 카드가 이미지 고유 높이에 따라 지나치게 늘어나는 문제 확인(사용자 제공 화면). 기존 최소 높이 310px(PC/태블릿), 255px(모바일)를 실제 고정 높이로 전환하고 이미지 absolute 배치 및 object-fit: cover로 원본 비율이 카드 높이에 영향을 주지 않게 수정. 기존 3열/2열/1열 반응형 구조, 최신 사진 3개, 이미지 오버레이, 캡션 및 Gallery 원본 비율/확대 기능 유지. Gallery 데이터 22개 변경 없음. CSS와 운영 기록만 수정. 실제 배포 화면과 Lighthouse는 배포 후 확인.

### 2026-12-10 — Research 시각 중심 개편

- PI 승인에 따라 기존 네 연구 주제를 유지하고 상단에 측정→정보→기전→진단·예측 흐름을 배치. 예측은 연구 목표로 표현하고 미발표 결과/수치/신규 방법의 검증 주장은 넣지 않음. Home 연구 주제 데이터 및 Publications 원본은 유지. 연구 소개와 그림, DOI 연결 대표 논문을 하나의 카드로 통합; 기존 대표 논문은 하단 펼치기 목록으로 보존. 별도 응용 사례는 공개된 수전해/수퍼커패시터/센서 논문으로 구성.
- 자체 SVG 개념도 4개(실험 결과 아님을 명시), 공개 논문 실제 Figure 5(Adv. Sci. 2019, 1801007, Son et al., CC BY 4.0, PMC 원본 이미지 연결) 1개 추가. 타 출판사 그림은 재사용 허가 미확인으로 복제하지 않음. 외부 이미지의 가용성은 배포 후 실제 브라우저에서 확인. 원 논문/라이선스 링크 제공.
- Research 전용 반응형 CSS 및 데이터만 변경. 기존 로고, Favicon, Home, Gallery 및 다른 페이지 유지. Lighthouse workflow Research PC/모바일 추가 및 실제 공개 페이지 전체 스크린샷 PNG를 audit artifact에 저장하도록 구성. 배포/실측/스크린샷 결과는 Actions에서 확인.

- Research 개편 커밋 c4e8a70, Pages #48 build/검증/deploy 성공. 공개 사이트 실제 Chrome 화면 캡처 및 이미지 로딩 확인: PC 1440×5104 px, 모바일 390×8992 px. Lighthouse v13 계열 검사 [run 48481471240](https://github.com/tyoon-lab/tyoon-lab.github.io/actions/runs/48481471240): Research PC 성능/접근성/모범사례/SEO/Agentic Browsing 모두 100; 모바일 90/100/100/100/100. 실제 캡처와 JSON은 해당 run의 lighthouse-research-desktop/mobile artifact(보존 14일). 스크린샷에서 네 주제 개념도와 논문 원본 Figure 5가 정상 표시됨. 전체 홈페이지 접근성 준수 여부를 자동 점수만으로 단정하지 않음.

### 2026-12-10 — Research 최근 대표 논문 선정 기준 개선

- 하단의 고정 응용 사례 3편을 최근 대표 논문 자동 선정 방식으로 전환. 기존 featured=true 후보(현재 24편) 중 출판 연도 내림차순, 같은 연도는 저장된 수치형 journal_if 내림차순으로 정렬하여 DOI가 있는 상위 3편 표시. IF 수치 자체는 표시하지 않는다. 현재 #2 Applied Catalysis B (2026), #1 Chemical Engineering Journal (2026), #7 Advanced Functional Materials (2025). 최신 JCR 수치 별도 갱신 없이 기존 데이터 사용. 영역 제목을 Recent research highlights로 조정하고 연구별 대표 논문/그림, Home, Publications 원본 데이터는 유지. 배포 후 표시 순서 확인 필요.

### 2026-12-10 — Research 제목 체계 및 대표 논문 적합성 재검토

- PI 승인 제목 체계 Research Approach / Research Themes / Research Highlights 적용. 하단 제목 Recent research achievements. 기존 최근 대표 논문 자동 정렬 규칙은 유지.
- 전체 89개 논문의 저장소 서지정보를 검토하고 주요 교체 후보의 공개 초록/본문 설명을 확인. 연구별 대표 논문은 핵심 연구 질문·결과의 관련성을 우선하며, 단순히 전기화학 측정이나 유사 소재를 사용했다는 이유로 선정하지 않는다. 최신 연도와 IF는 관련성이 확보된 후 고려. 본문 미확인 논문을 심층 검토했다고 주장하지 않는다.
- Diagnostics: #23 센서 제작 및 #59 ex-situ SEI 저항 매핑 제외, #2 RRDE OER/CER 전류 분리(10.1016/j.apcatb.2025.125974), #58 미분/적분 기반 복합전극 성분별 거동 해석(10.1002/advs.201801007), #60 EQCM 기반 전해질 산화/막 변화(10.1149/2.0931805jes) 선택. 이들은 공개 진단 적용/해석 사례이며 미발표 EKF 등의 실증을 뜻하지 않는다. #58 EIS Figure 5는 계면 열화 주제로 이동(같은 논문의 방법론 및 응용 관련성은 구분).
- Interfaces #25/39/47 및 Corrosion #7/34 유지. Electrolytes #1 PEO–LiTFSI 유지, 부식 중심 #7 중복 제거. 전해질 직접 연구에 맞지 않는 논문으로 수량을 채우지 않는다. 각 선택 논문에 해당 주제와의 연결 근거 한 줄 추가. 하단 기존 publication category는 Research Themes와 별도 분류임을 명시. Publications 데이터 및 Home은 수정하지 않음. 개편 후 화면 검증은 배포 후 확인.

- PI 최종 승인: Research 개편 및 대표 논문 재선정 결과 수락. 별도 Published figure · Advanced Science (2019), Impedance evolution during cycling 카드만 삭제. 네 연구 주제 개념도, 대표 논문 및 DOI 링크(Advanced Science 논문 포함), 제목 체계, 최근 연구 성과 자동 선정은 모두 유지. 향후 논문 그림 추가는 별도 선정 후 검토.

### 2026-12-15 — News 선택형 사진 팝업 및 관련 링크

- PI 승인에 따라 News의 기존 타임라인/문구/정렬을 유지하고 해당 소식에 관련 자료가 있을 때만 하단에 소형 링크 표시. 기존 Gallery 원본을 참조하는 사진 팝업 10건(12장), 입학처 일반대학원 모집요강, KECS/KSIEC/KIChE 공식 홈페이지, 공개 논문 4편 DOI 링크 추가. 2025 수상 뉴스에는 별도 수상 사진 미확인으로 학회 링크만 제공하며 2026 졸업 및 논문 심사 사진 등 미확인 자료는 연결하지 않음. 종료된 모집 공지는 유지, Fall 2027 공지는 일반대학원 모집요강 목록으로 연결(해당 후기 공고 자체를 의미하지 않음). 2025년 과거 모집에 신규 외부 링크 추가하지 않음.
- 사진은 복제하지 않고 _data/news.yml의 선택형 photos 배열에 _data/gallery.yml의 image 경로를 등록. 캡션 및 alt는 Gallery 데이터에서 불러옴. external_links 배열은 label/url(HTTPS)로 등록; 외부 링크 새 탭. 선택형 details 문자열을 넣으면 팝업에서 상세 설명 표시 가능. 기존 제목 링크/People/Join 유지. 뉴스별 사진만 순환하며 키보드 방향키/Esc/닫기/포커스 복원 지원; Gallery 기존 기능은 변경하지 않음.
- 배포 전 validator에 News 사진의 Gallery 등록 여부 및 외부 링크 형식 검사 추가. Lighthouse News PC/mobile 및 실브라우저 사진 로딩/그룹/다음/키보드/닫기/포커스 검사, 화면 PNG artifact 추가. 결과는 실제 Actions에서 확인. 외부 사이트 운영 및 향후 모집 일정은 해당 기관 공지 기준.

### 2026-12-15 — News 링크 디자인 및 소형 별도 사진창 개선

- 사용자 화면 피드백: 본문과 액션 링크 사이 11px 여백, 작은 글씨(.84rem), muted gold(#89671d), 낮은 굵기와 밑줄 적용. 외부 링크 화살표 및 화면에 표시되는 opens in a new tab 문구 제거(접근성 이름에는 새 탭 안내 유지). CSS/JS URL에 Jekyll 빌드 시각 버전값을 부여해 이전 캐시로 디자인/팝업이 반영되지 않는 문제를 줄임. 기존 본문/사진 데이터/외부 URL/다른 페이지 디자인은 유지.
- 데스크톱: 직접 클릭 시 별도 작은 브라우저 창을 요청(기본 560×500px, 화면 크기에 따라 축소, 중앙 배치, resizable=no). 최신 브라우저의 보안/창 관리 정책상 강제 고정 크기 또는 창과 탭의 구분을 보장하지 않음. 모바일/터치 또는 팝업 차단 시 배경을 약하게 어둡게 하는 작은 동일 페이지 dialog(최대 560px 폭, 사진 높이 44vh)로 대체. 기존 Gallery 확대 기능은 유지. 모든 사진 원본비율, 뉴스별 탐색, Esc/닫기 유지.
- News PC 및 모바일 자동 테스트를 별도 창/compact dialog 및 링크 스타일 검사로 변경. 배포 및 실행 결과는 Actions에서 확인.

### 2026-12-15 — 연구실 이전 이력 및 News 사진창 크기 조정

- PI 요청으로 2023.09 영남대학교에서 경희대학교 화학공학과로 이전한 소식(Lab milestone) 추가. People의 경력 기록과 일치하며 정확한 일자는 미확인으로 월까지만 표기. 관련 이전 사진 미확인으로 팝업 미추가. 최신순 타임라인 유지.
- News 데스크톱 별도 사진창 기본 560×500 → 680×600px, 작은 화면에서는 기존 가용 화면 제한 유지. 모바일/팝업 차단 시 dialog 최대 폭 680px(화면 폭 92% 제한), 사진 최대 높이 44→54vh/dvh. 중앙 배치, 원본 비율, 크기 변경 제한 요청 및 브라우저 정책상 제한은 유지. Gallery와 링크 디자인은 변경하지 않음.

### 2026-12-15 — News PC 자동 검사 오판 수정

- Pages 배포 #54/#55 성공. 배포 후 Lighthouse run 49444429829/49445033671은 News desktop의 Verify News photo viewer 단계만 실패(다른 8개 job 성공). News desktop Lighthouse 다섯 항목 100점 확인. 로그에서 Esc 입력 직후 Playwright keyboard.press가 닫힌 창에 대한 key-up 응답을 받지 못해 "Target page, context or browser has been closed" 발생. 실제 창 닫힘과 테스트 실패가 동시에 일어나는 경쟁 조건으로 판단.
- 검사 코드만 수정: 창 닫힘 이벤트를 먼저 기다리고, 첫 항목은 닫기 버튼, 나머지는 Esc를 테스트. 해당 연결 종료 오류만 허용하되 10초 이내 실제 팝업 닫힘 및 원래 뉴스 페이지 생존을 필수 확인. 그 외 오류 및 사진 로딩/탐색 실패는 그대로 실패 처리. 홈페이지 소스/디자인/뉴스 데이터 변경 없음. 전체 재검사 결과는 새 Actions 실행에서 확인.

### 2026-12-15 — Home 연구 이미지 및 하위 페이지 연결 개선

- 이전 News PC 검사 오판 수정 후 Pages #56 및 Lighthouse run 49445832142 전체 성공 확인.
- PI 요청에 따라 Home 기존 네 연구 주제와 설명을 유지하고 Research에서 승인된 자체 SVG 개념도 4개를 상단에 배치한 카드로 변경. 실제 실험 이미지로 오인되지 않도록 SVG/대체텍스트의 개념도 설명 유지. 그림과 제목은 Research 각 주제 앵커로 연결. 새 이미지 파일이나 외부 저작물은 추가하지 않음. 메인 H1/정체성, 최신 사진 3장, 연구 주제 설명, 대표 논문 4편은 유지.
- Home Research Themes 하단 Explore research, Selected Research Highlights 하단 All publications 링크 추가. 기존 All news와 버튼 디자인 통일. Home 최신 3개 뉴스에 News의 제목 링크, 외부 링크, 사진/상세 팝업 동작을 동일하게 적용. _includes/news-actions.html 및 news-viewer.html로 공통화하여 _data/news.yml 수정 시 양 페이지 자동 반영. PC 680×600 창 및 모바일 대체 dialog 기존 정책 유지.
- Home 실브라우저 검사에 이미지 4개 로딩, 3개 섹션 링크, 뉴스 팝업 및 외부 링크 검증 추가. 모바일/PC 모두 기존 News 닫힘 검증 적용. 실제 배포/검사 결과는 Actions에서 확인.

### 2026-12-15 — Home 소개 중복 제거 및 사진 영역 제목 간소화

- PI 승인: 메인 Hero와 Research Themes 사이 From signals to mechanisms 소개 카드 전체 삭제. 연구 철학은 Hero와 Research 페이지에서 설명하므로 Home의 중복 및 스크롤 길이 축소. Inside Yoon Lab 제목은 Research, collaboration, and lab life에서 Research and lab life로 축약하여 단독 life 줄바꿈 완화. 실제 사진 3장, 크기/배치/정렬 및 Gallery 링크, 나머지 Home과 Research 본문 유지.

### 2026-12-15 — PI 연구자 인용 영향력 이력 추가

- PI 승인: People의 Honors & Recognition에 World's Top 2% Scientists single-year citation impact 2024–2026 editions 한 줄 추가. News에도 3년 연속 포함 소식을 2026.10로 기록(2026년판 원자료 공개일 2026-10-07 기준). 개인별 2024/2025/2026 등재는 TOPSCINET 공개 프로필에서 확인, 공식 Elsevier 원자료 DOI 10.17632/btchxktzyw.9의 공개일/방법론/2025년 인용 데이터 기준 확인. 원자료 개별 행을 직접 내려받아 대조하지는 않았으므로 프로필은 Listing history, 원자료는 Data source로 구분해 연결. Stanford 수여 상으로 표현하지 않고 인용 영향력 데이터베이스 등재로 기술. 이미지, 순위, h-index 미게시. Home 최신 뉴스 자동 정렬 유지, 다른 콘텐츠/디자인 변경 없음.

- PI 화면 피드백: Education(좌) / Professional History(우) 원래의 2열 배치를 복구하고 Honors & Recognition은 그 아래 전체 폭에 한 줄로 배치(작은 화면에서는 자연스럽게 줄바꿈). People의 Data source / Listing history 표시 링크 제거, News의 출처 링크 및 데이터는 유지. Google Scholar/ORCID 등 기존 프로필 링크는 변경하지 않음.

- PI 추가 의견 반영: Honors & Recognition을 Education 바로 아래 왼쪽 열에 배치하고 두 항목 사이 구분선은 사용하지 않음(24px 여백으로 구분). 오른쪽 Professional History 및 프로필 상단의 기존 구분선 유지. 문구, 링크 정책, News 등은 변경하지 않음.

### 2026-12-15 — Join Us 및 Contact 시각자료 보강

- Join Us 소개 아래 2025 KECS 학회 단체사진 및 2025 Teacher's Day 단체사진을 기존 Gallery 파일에서 재사용. 학생 모집 문구, 2027 Fall 및 지원 방법/연구 문화는 변경하지 않음. Gallery로 연결하고 별도 이미지 복제 없음. PC 2열, 모바일 1열.
- Contact는 실제 국제캠퍼스 사색의 광장 사진(2016, Wikimedia Commons, 1997au, CC BY-SA 4.0)을 주소 카드와 나란히 배치하고, Email/Inquiries를 아래 2열로 구성. 사진은 외부 원본 썸네일 URL 참조, 사진 설명·촬영연도·저작자·라이선스 링크 표시. 공학관 사진으로 오인되지 않게 사색의 광장 명시. 학교 공식 영문 Global Campus Map & Directions(https://www.khu.ac.kr/eng/user/contents/view.do?menuNo=300050)의 College of Engineering 번호 6 확인 및 지도 링크 추가. 연구실 호수는 미확인으로 추가하지 않음. 기존 주소/이메일/문의 내용 유지. 외부 이미지 가용성과 배포된 실화면은 배포 후 확인 필요.

- PI 최종 의견: Join Us에 추가한 학회 및 스승의 날 사진 두 장과 관련 Gallery 링크 영역만 제거하여 기존 모집 안내 중심 구성으로 복구. Gallery 원본 및 Contact의 국제캠퍼스 사진/지도/배치는 유지.


### 2026-12-30 — Publications 연도별 바로가기

- PI 요청으로 Full publication list 상단에 연도별 앵커 링크 추가. 기존 _data/publications.yml의 연도 그룹을 재사용하여 신규 연도 추가 시 바로가기도 자동 생성. PC/모바일 줄바꿈, 고정 헤더 아래로 이동하도록 scroll-margin 설정. 논문 데이터, 기존 순서, Publications 메뉴 및 Home 이미지는 변경하지 않음.

- PI 화면 피드백을 반영하여 연도별 버튼의 사각 테두리/흰 배경을 없애고, muted gold의 텍스트 링크와 충분한 가로 간격으로 간소화. By year 라벨, 연도 앵커 기능, 모바일 줄바꿈 및 논문 목록은 유지.

- PI 요청으로 By year 라벨을 삭제. 목록 상단의 연도 링크가 화면 위로 지나가면 우측 하단에 작은 ↑ Top 링크 표시, 클릭 시 Full publication list 제목 및 연도 바로가기 위치로 이동. 상단에 돌아오면 자동 숨김. 네이티브 앵커, 키보드 접근 및 기존 reduced-motion 설정을 사용하며 Publications 이외 페이지는 변경하지 않음.

- 초광폭 모니터에서 Top 링크가 화면 구석에 멀어지는 문제를 개선. 데스크톱에서는 중앙 논문 카드 오른쪽 약 16px 여백에 맞춰 고정하고, 가용 측면 공간이 부족한 작은 화면에서는 기존 화면 우측 하단 여백으로 전환. 기존 버튼 모양/동작은 유지.

- 2026-12-30: 사이트 영문·서지 검토 반영. Publications 저자는 이름–성 순서, 쉼표 구분, 교신/공동저자 및 소속 숫자 표시 생략으로 통일(원문이 이니셜만 제공하는 경우 유지). DOI 검색 및 명확한 화학식·저널 표기 교정, #29 Vijai Kumar Gupta 누락은 SRUC 기관 서지에서 확인 후 복원. 전체 89편의 번호·DOI·연도·권/페이지와 공개 범위는 유지. Research의 추가 논문은 기존 상위 4개 연구 주제와 동일하게 분류하며 기술적 대표 논문을 우선 배치하고 과거 센서 연구도 포함. People·News·Join Us 학위 표기는 BS/MS/PhD 및 integrated MS–PhD로 통일. Contact에 PI 확인된 우정원 7043호·실험연구동 B동 115호와 공식 전화번호 추가. 구 Google Sites 이전 안내가 이미 게시된 것을 확인하여 유지. 동문 현 소속 미확인 항목은 임의 수정하지 않음. Home 이미지 및 Publications 연도 바로가기·Top 링크 디자인은 유지. 특허 메뉴는 보류.
