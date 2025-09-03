/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./components/ErrorBoundary.js":
/*!*************************************!*\
  !*** ./components/ErrorBoundary.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/*\r\n  ErrorBoundary Component\r\n  Purpose: Catches and displays errors in the React component tree.\r\n*/\n\n\n/**\r\n * ErrorBoundary component for catching errors in the React tree.\r\n * @param {Object} props\r\n * @param {React.ReactNode} props.children - Child components.\r\n */\nclass ErrorBoundary extends (react__WEBPACK_IMPORTED_MODULE_0___default().Component) {\n  constructor(props) {\n    super(props);\n    this.state = {\n      hasError: false\n    };\n  }\n  static getDerivedStateFromError(error) {\n    return {\n      hasError: true\n    };\n  }\n  componentDidCatch(error, errorInfo) {\n    // TODO: Log error to monitoring service\n    // console.error(error, errorInfo);\n  }\n  render() {\n    if (this.state.hasError) {\n      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"main\", {\n        className: \"min-h-screen flex flex-col items-center justify-center bg-gray-50\"\n      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"h1\", {\n        className: \"text-4xl font-bold mb-4\"\n      }, \"Something went wrong.\"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(\"a\", {\n        href: \"/\",\n        className: \"text-blue-600 underline\"\n      }, \"Return to Dashboard\"));\n    }\n    return this.props.children;\n  }\n}\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (ErrorBoundary);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9jb21wb25lbnRzL0Vycm9yQm91bmRhcnkuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDMEI7O0FBRTFCO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxNQUFNQyxhQUFhLFNBQVNELHdEQUFlLENBQUM7RUFDMUNHLFdBQVdBLENBQUNDLEtBQUssRUFBRTtJQUNqQixLQUFLLENBQUNBLEtBQUssQ0FBQztJQUNaLElBQUksQ0FBQ0MsS0FBSyxHQUFHO01BQUVDLFFBQVEsRUFBRTtJQUFNLENBQUM7RUFDbEM7RUFFQSxPQUFPQyx3QkFBd0JBLENBQUNDLEtBQUssRUFBRTtJQUNyQyxPQUFPO01BQUVGLFFBQVEsRUFBRTtJQUFLLENBQUM7RUFDM0I7RUFFQUcsaUJBQWlCQSxDQUFDRCxLQUFLLEVBQUVFLFNBQVMsRUFBRTtJQUNsQztJQUNBO0VBQUE7RUFHRkMsTUFBTUEsQ0FBQSxFQUFHO0lBQ1AsSUFBSSxJQUFJLENBQUNOLEtBQUssQ0FBQ0MsUUFBUSxFQUFFO01BQ3ZCLG9CQUNFTiwwREFBQTtRQUFNYSxTQUFTLEVBQUM7TUFBbUUsZ0JBQ2pGYiwwREFBQTtRQUFJYSxTQUFTLEVBQUM7TUFBeUIsR0FBQyx1QkFBeUIsQ0FBQyxlQUNsRWIsMERBQUE7UUFBR2MsSUFBSSxFQUFDLEdBQUc7UUFBQ0QsU0FBUyxFQUFDO01BQXlCLEdBQUMscUJBQXNCLENBQ2xFLENBQUM7SUFFWDtJQUNBLE9BQU8sSUFBSSxDQUFDVCxLQUFLLENBQUNXLFFBQVE7RUFDNUI7QUFDRjtBQUVBLGlFQUFlZCxhQUFhIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vaGVsaW9zLWZyb250ZW5kLy4vY29tcG9uZW50cy9FcnJvckJvdW5kYXJ5LmpzP2M5YWIiXSwic291cmNlc0NvbnRlbnQiOlsiLypcclxuICBFcnJvckJvdW5kYXJ5IENvbXBvbmVudFxyXG4gIFB1cnBvc2U6IENhdGNoZXMgYW5kIGRpc3BsYXlzIGVycm9ycyBpbiB0aGUgUmVhY3QgY29tcG9uZW50IHRyZWUuXHJcbiovXHJcbmltcG9ydCBSZWFjdCBmcm9tIFwicmVhY3RcIjtcclxuXHJcbi8qKlxyXG4gKiBFcnJvckJvdW5kYXJ5IGNvbXBvbmVudCBmb3IgY2F0Y2hpbmcgZXJyb3JzIGluIHRoZSBSZWFjdCB0cmVlLlxyXG4gKiBAcGFyYW0ge09iamVjdH0gcHJvcHNcclxuICogQHBhcmFtIHtSZWFjdC5SZWFjdE5vZGV9IHByb3BzLmNoaWxkcmVuIC0gQ2hpbGQgY29tcG9uZW50cy5cclxuICovXHJcbmNsYXNzIEVycm9yQm91bmRhcnkgZXh0ZW5kcyBSZWFjdC5Db21wb25lbnQge1xyXG4gIGNvbnN0cnVjdG9yKHByb3BzKSB7XHJcbiAgICBzdXBlcihwcm9wcyk7XHJcbiAgICB0aGlzLnN0YXRlID0geyBoYXNFcnJvcjogZmFsc2UgfTtcclxuICB9XHJcblxyXG4gIHN0YXRpYyBnZXREZXJpdmVkU3RhdGVGcm9tRXJyb3IoZXJyb3IpIHtcclxuICAgIHJldHVybiB7IGhhc0Vycm9yOiB0cnVlIH07XHJcbiAgfVxyXG5cclxuICBjb21wb25lbnREaWRDYXRjaChlcnJvciwgZXJyb3JJbmZvKSB7XHJcbiAgICAvLyBUT0RPOiBMb2cgZXJyb3IgdG8gbW9uaXRvcmluZyBzZXJ2aWNlXHJcbiAgICAvLyBjb25zb2xlLmVycm9yKGVycm9yLCBlcnJvckluZm8pO1xyXG4gIH1cclxuXHJcbiAgcmVuZGVyKCkge1xyXG4gICAgaWYgKHRoaXMuc3RhdGUuaGFzRXJyb3IpIHtcclxuICAgICAgcmV0dXJuIChcclxuICAgICAgICA8bWFpbiBjbGFzc05hbWU9XCJtaW4taC1zY3JlZW4gZmxleCBmbGV4LWNvbCBpdGVtcy1jZW50ZXIganVzdGlmeS1jZW50ZXIgYmctZ3JheS01MFwiPlxyXG4gICAgICAgICAgPGgxIGNsYXNzTmFtZT1cInRleHQtNHhsIGZvbnQtYm9sZCBtYi00XCI+U29tZXRoaW5nIHdlbnQgd3JvbmcuPC9oMT5cclxuICAgICAgICAgIDxhIGhyZWY9XCIvXCIgY2xhc3NOYW1lPVwidGV4dC1ibHVlLTYwMCB1bmRlcmxpbmVcIj5SZXR1cm4gdG8gRGFzaGJvYXJkPC9hPlxyXG4gICAgICAgIDwvbWFpbj5cclxuICAgICAgKTtcclxuICAgIH1cclxuICAgIHJldHVybiB0aGlzLnByb3BzLmNoaWxkcmVuO1xyXG4gIH1cclxufVxyXG5cclxuZXhwb3J0IGRlZmF1bHQgRXJyb3JCb3VuZGFyeTtcclxuIl0sIm5hbWVzIjpbIlJlYWN0IiwiRXJyb3JCb3VuZGFyeSIsIkNvbXBvbmVudCIsImNvbnN0cnVjdG9yIiwicHJvcHMiLCJzdGF0ZSIsImhhc0Vycm9yIiwiZ2V0RGVyaXZlZFN0YXRlRnJvbUVycm9yIiwiZXJyb3IiLCJjb21wb25lbnREaWRDYXRjaCIsImVycm9ySW5mbyIsInJlbmRlciIsImNyZWF0ZUVsZW1lbnQiLCJjbGFzc05hbWUiLCJocmVmIiwiY2hpbGRyZW4iXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./components/ErrorBoundary.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"./styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _components_ErrorBoundary__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/ErrorBoundary */ \"./components/ErrorBoundary.js\");\n/*\r\n  Helios Custom App\r\n  Purpose: Next.js custom App to include global styles (Tailwind CSS).\r\n  Structure: Imports global CSS for all pages.\r\n*/\n\n\n\n\n\n/**\r\n * Custom App component for Next.js.\r\n * @param {Object} props\r\n * @param {Component} props.Component - Active page component.\r\n * @param {Object} props.pageProps - Props for the page component.\r\n * @returns {JSX.Element}\r\n */\nfunction App({\n  Component,\n  pageProps\n}) {\n  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(_components_ErrorBoundary__WEBPACK_IMPORTED_MODULE_2__[\"default\"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(Component, pageProps));\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRTBCO0FBQ0s7QUFDeUI7O0FBRXhEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ2UsU0FBU0UsR0FBR0EsQ0FBQztFQUFFQyxTQUFTO0VBQUVDO0FBQVUsQ0FBQyxFQUFFO0VBQ3BELG9CQUNFSiwwREFBQSxDQUFDQyxpRUFBYSxxQkFDWkQsMERBQUEsQ0FBQ0csU0FBUyxFQUFLQyxTQUFZLENBQ2QsQ0FBQztBQUVwQiIsInNvdXJjZXMiOlsid2VicGFjazovL2hlbGlvcy1mcm9udGVuZC8uL3BhZ2VzL19hcHAuanM/ZTBhZCJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxyXG4gIEhlbGlvcyBDdXN0b20gQXBwXHJcbiAgUHVycG9zZTogTmV4dC5qcyBjdXN0b20gQXBwIHRvIGluY2x1ZGUgZ2xvYmFsIHN0eWxlcyAoVGFpbHdpbmQgQ1NTKS5cclxuICBTdHJ1Y3R1cmU6IEltcG9ydHMgZ2xvYmFsIENTUyBmb3IgYWxsIHBhZ2VzLlxyXG4qL1xyXG5cclxuaW1wb3J0IFJlYWN0IGZyb20gXCJyZWFjdFwiO1xyXG5pbXBvcnQgXCIuLi9zdHlsZXMvZ2xvYmFscy5jc3NcIjtcclxuaW1wb3J0IEVycm9yQm91bmRhcnkgZnJvbSBcIi4uL2NvbXBvbmVudHMvRXJyb3JCb3VuZGFyeVwiO1xyXG5cclxuLyoqXHJcbiAqIEN1c3RvbSBBcHAgY29tcG9uZW50IGZvciBOZXh0LmpzLlxyXG4gKiBAcGFyYW0ge09iamVjdH0gcHJvcHNcclxuICogQHBhcmFtIHtDb21wb25lbnR9IHByb3BzLkNvbXBvbmVudCAtIEFjdGl2ZSBwYWdlIGNvbXBvbmVudC5cclxuICogQHBhcmFtIHtPYmplY3R9IHByb3BzLnBhZ2VQcm9wcyAtIFByb3BzIGZvciB0aGUgcGFnZSBjb21wb25lbnQuXHJcbiAqIEByZXR1cm5zIHtKU1guRWxlbWVudH1cclxuICovXHJcbmV4cG9ydCBkZWZhdWx0IGZ1bmN0aW9uIEFwcCh7IENvbXBvbmVudCwgcGFnZVByb3BzIH0pIHtcclxuICByZXR1cm4gKFxyXG4gICAgPEVycm9yQm91bmRhcnk+XHJcbiAgICAgIDxDb21wb25lbnQgey4uLnBhZ2VQcm9wc30gLz5cclxuICAgIDwvRXJyb3JCb3VuZGFyeT5cclxuICApO1xyXG59XHJcbiJdLCJuYW1lcyI6WyJSZWFjdCIsIkVycm9yQm91bmRhcnkiLCJBcHAiLCJDb21wb25lbnQiLCJwYWdlUHJvcHMiLCJjcmVhdGVFbGVtZW50Il0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ }),

/***/ "./styles/globals.css":
/*!****************************!*\
  !*** ./styles/globals.css ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = (__webpack_exec__("./pages/_app.js"));
module.exports = __webpack_exports__;

})();