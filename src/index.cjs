'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	recognizeText: { path: "/rest/ocr", method: "POST" },
};

/** 이미지 글자 인식 */
function recognizeText(input, options) {
	return request(OPS.recognizeText, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		recognizeText: bind(recognizeText),
	};
}

module.exports = recognizeText;
module.exports.default = recognizeText;
Object.assign(module.exports, { recognizeText, createClient, ApickError });
