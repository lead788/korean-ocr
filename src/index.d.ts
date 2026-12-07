export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RecognizeTextInput {
	/** 글자를 읽을 이미지 파일입니다. JPG·PNG를 권장하며 최대 50MB입니다. 글자가 기울지 않고 선명할수록 정확합니다. */
	image: Buffer | Uint8Array | Blob | { path: string };
	/** 뽑을 문서 종류입니다. `auto` 는 사진에서 종류를 자동으로 판별합니다. 보내지 않으면 `text` 로 처리해 전문만 돌려줍니다. 아래 '문서 종류' 표의 값을 씁니다. */
	doc_type?: string;
	/** `1` 이면 주민등록번호·계좌번호 원문을 `fields` 에 담고 가린 값을 `masked_fields` 에 함께 돌려줍니다. 기본값 `0` 은 가림만 돌려줍니다. 카드번호는 `1` 이어도 항상 가립니다. `include_raw_sensitive`·`unmask`·`mask_sensitive=0` 도 같은 뜻입니다. */
	include_sensitive?: number;
}
/** 이미지 글자 인식 */
export function recognizeText(input: RecognizeTextInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	recognizeText(input: RecognizeTextInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof recognizeText;
export default main;
