# korean-ocr — 범용 문서 OCR (Korean document OCR)

[![npm](https://img.shields.io/npm/v/korean-ocr.svg)](https://www.npmjs.com/package/korean-ocr) [![license](https://img.shields.io/npm/l/korean-ocr.svg)](LICENSE)

**이미지 속 한글·영문 글자를 인식하는 OCR Node.js 라이브러리.** Extract Korean and English text from images with OCR.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ocr)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-ocr
```

```js
const { recognizeText } = require('korean-ocr');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await recognizeText({ image: 'sample-image' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ocr)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await recognizeText({ image: 'sample-image' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `recognizeText()` | 이미지 글자 인식 | 12P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `recognizeText(input, options?)` — 이미지 글자 인식

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `image` | file | 필수 | 글자를 읽을 이미지 파일입니다. JPG·PNG를 권장하며 최대 50MB입니다. 글자가 기울지 않고 선명할수록 정확합니다. |
| `doc_type` | string | 선택 | 뽑을 문서 종류입니다. `auto` 는 사진에서 종류를 자동으로 판별합니다. 보내지 않으면 `text` 로 처리해 전문만 돌려줍니다. 아래 '문서 종류' 표의 값을 씁니다. |
| `include_sensitive` | integer | 선택 | `1` 이면 주민등록번호·계좌번호 원문을 `fields` 에 담고 가린 값을 `masked_fields` 에 함께 돌려줍니다. 기본값 `0` 은 가림만 돌려줍니다. 카드번호는 `1` 이어도 항상 가립니다. `include_raw_sensitive`·`unmask`·`mask_sensitive=0` 도 같은 뜻입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-ocr) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**이미지는 어떻게 보내나요?**

image 에 Buffer 또는 { path: "파일경로" } 를 넘기면 multipart 로 전송합니다.

**어떤 문서를 인식하나요?**

doc_type 으로 문서 종류를 지정할 수 있습니다. 지원 종류는 개발가이드를 확인하세요.

**조회가 실패하면 요금이 나가나요?**

오류 응답은 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-id-ocr | [npm](https://www.npmjs.com/package/korean-id-ocr) | [GitHub](https://github.com/lead788/korean-id-ocr) |
| korean-id-masking | [npm](https://www.npmjs.com/package/korean-id-masking) | [GitHub](https://github.com/lead788/korean-id-masking) |

## 링크

- [개발가이드](https://apick.app/dev_guide/ocr?utm_source=github&utm_medium=lib&utm_campaign=korean-ocr)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-ocr)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
