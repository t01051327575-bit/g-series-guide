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
