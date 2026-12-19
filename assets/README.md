# assets/honeycomb-net.glb — 3D 육각형 벌집 그물망 모델

`index.html` 히어로 영역의 Three.js(`honeycomb3d.js`)가 불러오는 표준 glTF 2.0 바이너리(`.glb`) 3D 모델입니다.

## Blender에서 만든 모델로 교체하는 방법

1. PC의 Blender에서 모델을 만들고 **File → Export → glTF 2.0 (.glb/.gltf)** 에서 **glTF Binary (.glb)** 로 내보냅니다.
2. 내보낸 파일 이름을 `honeycomb-net.glb` 로 바꿔 이 폴더의 파일을 그대로 덮어씁니다.
3. `git commit` → `git push` 하면 GitHub Pages에 반영되고, 별도 코드 수정 없이 즉시 새 모델이 회전합니다.

- 크기 기준: 원점(0,0,0) 중심, 지름 약 6.5 유닛(반지름 약 3.2) — 프레임에 꽉 차게 보입니다. Three.js가 화면 크기에 맞춰 카메라 거리를 자동 계산합니다.
- 재질: PBR(Metalic/Roughness) 및 `GlassShell` 이름의 투명 재질은 자동으로 투명 정렬 처리됩니다.
- WebGL 미지원·로딩 실패 시에는 `honeycomb.js`(2D Canvas 육각형 벌집)가 자동 폴백으로 동작합니다.

## 이 저장소의 기본 모델 정보

- 26개 입체 육각형 셀(보호자 케어 13 · 진료/검사 4 · 원무/운영 9) + 이웃 셀 연결 기둥 + 골드 노드 + 가운데 `G` 코어(발광 민트·골드 레터링·글래스 셸)
- 8 meshes · 7 PBR materials · 약 2,900 triangles · 142KB
- 생성 스크립트: `_honeycomb_build/build_honeycomb_glb.py` (numpy + struct, 외부 의존성 없음)

## assets/og-gseries.png — 카톡 공유 썸네일 (Open Graph 이미지)

`index.html`과 `guides/*.html` 29개 페이지의 `<meta property="og:image">`가 공통으로 쓰는 1200×630 PNG 카드입니다.
- 3D 벌집 그물망(`honeycomb-net.glb`) 히어로를 네이비 배경에서 Playwright로 캡처해 합성했습니다.
- 문구: “굿모닝펫동물병원 / G-시리즈 A~Z / 그물망 28종 연결 도구 / GHN · G-30-N · G-SOS-N · G-CARE 30 / 1~2인 동물병원 실전 AI·자동화 그물망 28종”.
- 문구·배치를 바꿀 때는 1200×630 크기, 좌우 84px·상하 50~58px 안전여백을 지켜 교체하고, `index.html`·`guides/*.html`의 `og:image:width/height`(1200/630)를 함께 맞춥니다.
