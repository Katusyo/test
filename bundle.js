/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/analyzeArray.js"
/*!*****************************!*\
  !*** ./src/analyzeArray.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\nconst analyzeArray = (arr) => {\n    let sum = 0;\n    const object = {\n        average: 0,\n        min: 0,\n        max: 0,\n        length: 0\n    };\n    for (let i = 0; i < arr.length; i++) {\n        sum += arr[i];\n        if (i === 0) {\n            object.min = arr[i];\n            object.max = arr[i];\n                } else {\n                    if (arr[i] < object.min) {\n                        object.min = arr[i];\n                    }\n                    if (arr[i] > object.max) {\n                        object.max = arr[i];\n                    }\n                }\n    }\n    object.average = sum / arr.length;\n    object.length = arr.length;\n    return object;\n};\nmodule.exports = analyzeArray;\n\n//# sourceURL=webpack://test/./src/analyzeArray.js?\n}");

/***/ },

/***/ "./src/caesarCipher.js"
/*!*****************************!*\
  !*** ./src/caesarCipher.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\nfunction caesar(str, shift) {\n    let result = '';\n    for (let i = 0; i < str.length; i++) {\n        let char = str[i];\n        if (char.match(/[a-z]/i)) {\n            let code = str.charCodeAt(i);\n            if (code >= 65 && code <= 90) {\n                char = String.fromCharCode(((code - 65 + shift) % 26) + 65);\n            } else {\n                char = String.fromCharCode(((code - 97 + shift) % 26) + 97);\n            }\n        }\n        result += char;\n    }\n    return result;\n}\nmodule.exports = caesar;\n\n//# sourceURL=webpack://test/./src/caesarCipher.js?\n}");

/***/ },

/***/ "./src/calculator.js"
/*!***************************!*\
  !*** ./src/calculator.js ***!
  \***************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\nvar calculation = {\n\n    add: function (a, b) {\n        return a + b;\n    },\n    subtract: function (a, b) {\n        return a - b;\n    },\n    divide: function (a, b) {\n        return a / b;\n    },\n    multiply: function (a, b) {\n        return a * b;\n    }\n\n}\n\nmodule.exports = calculation;\n\n//# sourceURL=webpack://test/./src/calculator.js?\n}");

/***/ },

/***/ "./src/capitalize.js"
/*!***************************!*\
  !*** ./src/capitalize.js ***!
  \***************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\nfunction capitalize(str) {\n    const firstLetter = str.charAt(0).toUpperCase() + str.slice(1);\n    return firstLetter;\n}\nmodule.exports = capitalize;\n\n//# sourceURL=webpack://test/./src/capitalize.js?\n}");

/***/ },

/***/ "./src/reverseString.js"
/*!******************************!*\
  !*** ./src/reverseString.js ***!
  \******************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\nfunction reverse(str) {\n    const backWords = str.split('').reverse().join('');\n    return backWords;\n}\nmodule.exports = reverse;\n\n//# sourceURL=webpack://test/./src/reverseString.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	__webpack_modules__["./src/capitalize.js"](0,{},__webpack_require__);
/******/ 	__webpack_modules__["./src/reverseString.js"](0,{},__webpack_require__);
/******/ 	__webpack_modules__["./src/calculator.js"](0,{},__webpack_require__);
/******/ 	__webpack_modules__["./src/caesarCipher.js"](0,{},__webpack_require__);
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/analyzeArray.js"](0,__webpack_exports__,__webpack_require__);
/******/ 	
/******/ })()
;