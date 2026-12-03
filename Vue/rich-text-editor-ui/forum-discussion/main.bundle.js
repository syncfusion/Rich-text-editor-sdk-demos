/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./Samples/rich-text-editor-ui/forum-discussion/main.js":
/*!**************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/forum-discussion/main.js ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/rich-text-editor-ui/forum-discussion/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/main.js?");

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, exports, __webpack_require__) => {

eval("// Imports\nvar ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\nexports = ___CSS_LOADER_API_IMPORT___(true);\n// Module\nexports.push([module.id, \"\\n.forum-section {\\n    width: 80%;\\n    margin: 0 auto;\\n    border: 1px solid #e2e4e8;\\n    border-radius: 8px;\\n    background: #fff;\\n    padding: 20px;\\n}\\n.forum-header {\\n    display: flex;\\n    align-items: center;\\n    gap: 8px;\\n    padding-bottom: 14px;\\n    border-bottom: 1px solid #e2e4e8;\\n    margin-bottom: 20px;\\n}\\n.forum-icon {\\n    font-size: 18px;\\n}\\n.forum-title {\\n    font-size: 17px;\\n    font-weight: 700;\\n    color: #1a1a1a;\\n}\\n.rte-container {\\n    display: flex;\\n    gap: 12px;\\n    align-items: flex-start;\\n    margin-bottom: 28px;\\n}\\n.rte-container .comment-avatar {\\n    flex-shrink: 0;\\n    margin: 2px 0 0 2px;\\n}\\n.rte-input {\\n    flex: 1;\\n    min-width: 0;\\n}\\n.button-group {\\n    display: flex;\\n    gap: 16px;\\n    margin-top: 10px;\\n}\\n.button-group .e-btn {\\n    padding: 8px 16px;\\n    font-size: 14px;\\n}\\n.button-group .e-outline {\\n    border: 1px solid #d3d3d3;\\n    background: #f9f9f9;\\n    color: #333;\\n}\\n.button-group .e-outline:hover {\\n    background: #f0f0f0;\\n    border-color: #999;\\n}\\n.comments-container {\\n    border-top: 1px solid #e2e4e8;\\n    padding-top: 16px;\\n}\\n.comments-title {\\n    font-size: 15px;\\n    font-weight: 700;\\n    display: block;\\n    margin-bottom: 14px;\\n    color: #1a1a1a;\\n}\\n.comment-avatar {\\n    width: 36px;\\n    height: 36px;\\n    min-width: 36px;\\n    max-width: 36px;\\n    border-radius: 50%;\\n    object-fit: cover;\\n    display: block;\\n    margin: 2px;\\n}\\n#commentsList {\\n    margin: 0;\\n    padding: 0;\\n}\\n.comment-list-item {\\n    display: block;\\n    padding: 0 0 0 2px;\\n    margin: 0 0 16px 0;\\n}\\n.comment-list-item:last-child {\\n    margin-bottom: 0;\\n}\\n.comment-item {\\n    display: flex;\\n    flex-wrap: nowrap;\\n    gap: 12px;\\n    align-items: flex-start;\\n    width: 100%;\\n}\\n.comment-body {\\n    flex: 1;\\n    min-width: 0;\\n    border: 1px solid #ebedf0;\\n    border-radius: 5px;\\n    padding: 10px 40px 10px 14px;\\n    position: relative;\\n}\\n.comment-header {\\n    display: flex;\\n    align-items: baseline;\\n    gap: 8px;\\n    margin-bottom: 4px;\\n    flex-wrap: wrap;\\n}\\n.comment-author {\\n    font-weight: 700;\\n    color: #1a1a1a;\\n    font-size: 13.5px;\\n}\\n.comment-time {\\n    font-size: 11.5px;\\n    color: #8a8a8a;\\n}\\n.comment-text {\\n    color: #333;\\n    line-height: 1.5;\\n    word-wrap: break-word;\\n    font-size: 13.5px;\\n}\\n.comment-actions {\\n    position: absolute;\\n    top: 8px;\\n    right: 8px;\\n    display: flex;\\n    gap: 2px;\\n}\\n.action-btn {\\n    cursor: pointer;\\n    color: #777;\\n}\\n.action-btn:hover {\\n    background: #e3eefc !important;\\n    color: #2196F3 !important;\\n}\\n.delete-btn:hover {\\n    background: #fdeaea !important;\\n    color: #f44336 !important;\\n}\\n.no-comments {\\n    color: #999;\\n    font-size: 13px;\\n    padding: 10px 0;\\n}\\n\", \"\",{\"version\":3,\"sources\":[\"App.vue\"],\"names\":[],\"mappings\":\";AACA;IACI,UAAU;IACV,cAAc;IACd,yBAAyB;IACzB,kBAAkB;IAClB,gBAAgB;IAChB,aAAa;AACjB;AACA;IACI,aAAa;IACb,mBAAmB;IACnB,QAAQ;IACR,oBAAoB;IACpB,gCAAgC;IAChC,mBAAmB;AACvB;AACA;IACI,eAAe;AACnB;AACA;IACI,eAAe;IACf,gBAAgB;IAChB,cAAc;AAClB;AACA;IACI,aAAa;IACb,SAAS;IACT,uBAAuB;IACvB,mBAAmB;AACvB;AACA;IACI,cAAc;IACd,mBAAmB;AACvB;AACA;IACI,OAAO;IACP,YAAY;AAChB;AACA;IACI,aAAa;IACb,SAAS;IACT,gBAAgB;AACpB;AACA;IACI,iBAAiB;IACjB,eAAe;AACnB;AACA;IACI,yBAAyB;IACzB,mBAAmB;IACnB,WAAW;AACf;AACA;IACI,mBAAmB;IACnB,kBAAkB;AACtB;AACA;IACI,6BAA6B;IAC7B,iBAAiB;AACrB;AACA;IACI,eAAe;IACf,gBAAgB;IAChB,cAAc;IACd,mBAAmB;IACnB,cAAc;AAClB;AACA;IACI,WAAW;IACX,YAAY;IACZ,eAAe;IACf,eAAe;IACf,kBAAkB;IAClB,iBAAiB;IACjB,cAAc;IACd,WAAW;AACf;AACA;IACI,SAAS;IACT,UAAU;AACd;AACA;IACI,cAAc;IACd,kBAAkB;IAClB,kBAAkB;AACtB;AACA;IACI,gBAAgB;AACpB;AACA;IACI,aAAa;IACb,iBAAiB;IACjB,SAAS;IACT,uBAAuB;IACvB,WAAW;AACf;AACA;IACI,OAAO;IACP,YAAY;IACZ,yBAAyB;IACzB,kBAAkB;IAClB,4BAA4B;IAC5B,kBAAkB;AACtB;AACA;IACI,aAAa;IACb,qBAAqB;IACrB,QAAQ;IACR,kBAAkB;IAClB,eAAe;AACnB;AACA;IACI,gBAAgB;IAChB,cAAc;IACd,iBAAiB;AACrB;AACA;IACI,iBAAiB;IACjB,cAAc;AAClB;AACA;IACI,WAAW;IACX,gBAAgB;IAChB,qBAAqB;IACrB,iBAAiB;AACrB;AACA;IACI,kBAAkB;IAClB,QAAQ;IACR,UAAU;IACV,aAAa;IACb,QAAQ;AACZ;AACA;IACI,eAAe;IACf,WAAW;AACf;AACA;IACI,8BAA8B;IAC9B,yBAAyB;AAC7B;AACA;IACI,8BAA8B;IAC9B,yBAAyB;AAC7B;AACA;IACI,WAAW;IACX,eAAe;IACf,eAAe;AACnB\",\"file\":\"App.vue\",\"sourcesContent\":[\"\\n.forum-section {\\n    width: 80%;\\n    margin: 0 auto;\\n    border: 1px solid #e2e4e8;\\n    border-radius: 8px;\\n    background: #fff;\\n    padding: 20px;\\n}\\n.forum-header {\\n    display: flex;\\n    align-items: center;\\n    gap: 8px;\\n    padding-bottom: 14px;\\n    border-bottom: 1px solid #e2e4e8;\\n    margin-bottom: 20px;\\n}\\n.forum-icon {\\n    font-size: 18px;\\n}\\n.forum-title {\\n    font-size: 17px;\\n    font-weight: 700;\\n    color: #1a1a1a;\\n}\\n.rte-container {\\n    display: flex;\\n    gap: 12px;\\n    align-items: flex-start;\\n    margin-bottom: 28px;\\n}\\n.rte-container .comment-avatar {\\n    flex-shrink: 0;\\n    margin: 2px 0 0 2px;\\n}\\n.rte-input {\\n    flex: 1;\\n    min-width: 0;\\n}\\n.button-group {\\n    display: flex;\\n    gap: 16px;\\n    margin-top: 10px;\\n}\\n.button-group .e-btn {\\n    padding: 8px 16px;\\n    font-size: 14px;\\n}\\n.button-group .e-outline {\\n    border: 1px solid #d3d3d3;\\n    background: #f9f9f9;\\n    color: #333;\\n}\\n.button-group .e-outline:hover {\\n    background: #f0f0f0;\\n    border-color: #999;\\n}\\n.comments-container {\\n    border-top: 1px solid #e2e4e8;\\n    padding-top: 16px;\\n}\\n.comments-title {\\n    font-size: 15px;\\n    font-weight: 700;\\n    display: block;\\n    margin-bottom: 14px;\\n    color: #1a1a1a;\\n}\\n.comment-avatar {\\n    width: 36px;\\n    height: 36px;\\n    min-width: 36px;\\n    max-width: 36px;\\n    border-radius: 50%;\\n    object-fit: cover;\\n    display: block;\\n    margin: 2px;\\n}\\n#commentsList {\\n    margin: 0;\\n    padding: 0;\\n}\\n.comment-list-item {\\n    display: block;\\n    padding: 0 0 0 2px;\\n    margin: 0 0 16px 0;\\n}\\n.comment-list-item:last-child {\\n    margin-bottom: 0;\\n}\\n.comment-item {\\n    display: flex;\\n    flex-wrap: nowrap;\\n    gap: 12px;\\n    align-items: flex-start;\\n    width: 100%;\\n}\\n.comment-body {\\n    flex: 1;\\n    min-width: 0;\\n    border: 1px solid #ebedf0;\\n    border-radius: 5px;\\n    padding: 10px 40px 10px 14px;\\n    position: relative;\\n}\\n.comment-header {\\n    display: flex;\\n    align-items: baseline;\\n    gap: 8px;\\n    margin-bottom: 4px;\\n    flex-wrap: wrap;\\n}\\n.comment-author {\\n    font-weight: 700;\\n    color: #1a1a1a;\\n    font-size: 13.5px;\\n}\\n.comment-time {\\n    font-size: 11.5px;\\n    color: #8a8a8a;\\n}\\n.comment-text {\\n    color: #333;\\n    line-height: 1.5;\\n    word-wrap: break-word;\\n    font-size: 13.5px;\\n}\\n.comment-actions {\\n    position: absolute;\\n    top: 8px;\\n    right: 8px;\\n    display: flex;\\n    gap: 2px;\\n}\\n.action-btn {\\n    cursor: pointer;\\n    color: #777;\\n}\\n.action-btn:hover {\\n    background: #e3eefc !important;\\n    color: #2196F3 !important;\\n}\\n.delete-btn:hover {\\n    background: #fdeaea !important;\\n    color: #f44336 !important;\\n}\\n.no-comments {\\n    color: #999;\\n    font-size: 13px;\\n    padding: 10px 0;\\n}\\n\"]}]);\n// Exports\nmodule.exports = exports;\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/forum-discussion/App.vue":
/*!**************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/forum-discussion/App.vue ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_9e74f3b8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=9e74f3b8 */ \"./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=template&id=9e74f3b8\");\n/* harmony import */ var _App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js */ \"./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=script&lang=js\");\n/* harmony import */ var _App_vue_vue_type_style_index_0_id_9e74f3b8_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css */ \"./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_9e74f3b8__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/rich-text-editor-ui/forum-discussion/App.vue\"]])\n/* hot reload */\nif (false) {}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?");

/***/ }),

/***/ "./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=script&lang=js":
/*!**********************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=script&lang=js ***!
  \**********************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _syncfusion_ej2_vue_richtexteditor_ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @syncfusion/ej2-vue-richtexteditor-ui */ \"./node_modules/@syncfusion/ej2-vue-richtexteditor-ui/index.js\");\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n    name: 'ForumDiscussion',\n\n    components: {\n        'ejs-richtexteditor-ui': _syncfusion_ej2_vue_richtexteditor_ui__WEBPACK_IMPORTED_MODULE_0__.RichTextEditorUIComponent\n    },\n\n    data() {\n        return {\n            userAvatar: './../../source/rich-text-editor-ui/images/1.png',\n            userName: 'Selma Rose',\n            toolbarSettings: {\n                items: ['Bold','Italic','Underline','|','Formats','BulletFormatList','NumberFormatList','|','Link','Undo','Redo'\n                ]\n            },\n            comments: [\n                {\n                    id: 1,\n                    author: 'Jane Smith',\n                    avatar: './../../source/rich-text-editor-ui/images/2.png',\n                    content:\n                        'Has anyone tried the new <b>rich text editor</b>? I love how clean the toolbar looks now.',\n                    date: 'Sep 3, 2026',\n                    time: '02:10 PM'\n                },\n                {\n                    id: 2,\n                    author: 'Mark Johnson',\n                    avatar: './../../source/rich-text-editor-ui/images/3.png',\n                    content:\n                        'I am also enjoying the updated UI. The <i>inline editing</i> experience feels really smooth!',\n                    date: 'Sep 3, 2026',\n                    time: '10:24 AM'\n                }\n            ]\n        };\n    },\n\n    methods: {\n        getEditor() {\n            return this.$refs.editor.ej2Instances;\n        },\n\n        clearEditor() {\n            const editor = this.getEditor();\n\n            editor.value = '';\n            editor.refresh();\n        },\n\n        postComment() {\n            const editor = this.getEditor();\n\n            const content = editor.getHtml();\n\n            if (\n                !content ||\n                !content.replace(/<[^>]*>/g, '').trim()\n            ) {\n                return;\n            }\n\n            const now = new Date();\n\n            const comment = {\n                id: now.getTime(),\n                author: this.userName,\n                avatar: this.userAvatar,\n                content: content,\n                date: now.toLocaleDateString('en-US', {\n                    year: 'numeric',\n                    month: 'short',\n                    day: 'numeric'\n                }),\n                time: now.toLocaleTimeString('en-US', {\n                    hour: '2-digit',\n                    minute: '2-digit'\n                })\n            };\n\n            this.comments = [\n                comment,\n                ...this.comments\n            ];\n\n            this.clearEditor();\n        },\n\n        discardComment() {\n            this.clearEditor();\n        },\n\n        copyComment(comment) {\n            navigator.clipboard.writeText(\n                comment.content.replace(/<[^>]*>/g, '')\n            );\n        },\n\n        deleteComment(id) {\n            this.comments = this.comments.filter(\n                comment => comment.id !== id\n            );\n        }\n    }\n});\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=script&lang=js":
/*!**************************************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=script&lang=js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=js */ \"./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=script&lang=js\");\n \n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=template&id=9e74f3b8":
/*!********************************************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=template&id=9e74f3b8 ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_9e74f3b8__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_9e74f3b8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=9e74f3b8 */ \"./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=template&id=9e74f3b8\");\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css":
/*!**********************************************************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css ***!
  \**********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_9e74f3b8_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader/index.js!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css */ \"./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css\");\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_9e74f3b8_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_9e74f3b8_lang_css__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};\n/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_9e74f3b8_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== \"default\") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_9e74f3b8_lang_css__WEBPACK_IMPORTED_MODULE_0__[__WEBPACK_IMPORT_KEY__]\n/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?");

/***/ }),

/***/ "./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=template&id=9e74f3b8":
/*!**************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=template&id=9e74f3b8 ***!
  \**************************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\n\nconst _hoisted_1 = { class: \"control-section\" }\nconst _hoisted_2 = { class: \"sample-container\" }\nconst _hoisted_3 = { class: \"forum-section\" }\nconst _hoisted_4 = { class: \"rte-container\" }\nconst _hoisted_5 = [\"src\", \"alt\"]\nconst _hoisted_6 = { class: \"rte-input\" }\nconst _hoisted_7 = { class: \"button-group\" }\nconst _hoisted_8 = { class: \"comments-container\" }\nconst _hoisted_9 = { id: \"commentsList\" }\nconst _hoisted_10 = { class: \"comment-item\" }\nconst _hoisted_11 = [\"src\", \"alt\"]\nconst _hoisted_12 = { class: \"comment-body\" }\nconst _hoisted_13 = { class: \"comment-actions\" }\nconst _hoisted_14 = [\"onClick\"]\nconst _hoisted_15 = [\"onClick\"]\nconst _hoisted_16 = { class: \"comment-header\" }\nconst _hoisted_17 = { class: \"comment-author\" }\nconst _hoisted_18 = { class: \"comment-time\" }\nconst _hoisted_19 = [\"innerHTML\"]\nconst _hoisted_20 = {\n  key: 0,\n  class: \"no-comments\"\n}\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n  const _component_ejs_richtexteditor_ui = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-richtexteditor-ui\")\n\n  return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_1, [\n      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n          _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { class: \"forum-header\" }, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"forum-icon\" }, \"💬\"),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"forum-title\" }, \"Discussion\")\n          ], -1 /* HOISTED */)),\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_4, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"img\", {\n              id: \"userAvatar\",\n              class: \"comment-avatar\",\n              src: $data.userAvatar,\n              alt: $data.userName\n            }, null, 8 /* PROPS */, _hoisted_5),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_6, [\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_richtexteditor_ui, {\n                ref: \"editor\",\n                placeholder: \"Write your comment...\",\n                toolbarSettings: $data.toolbarSettings\n              }, null, 8 /* PROPS */, [\"toolbarSettings\"]),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_7, [\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                  class: \"e-btn e-primary\",\n                  onClick: _cache[0] || (_cache[0] = (...args) => ($options.postComment && $options.postComment(...args)))\n                }, \" Post \"),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                  class: \"e-btn e-outline\",\n                  onClick: _cache[1] || (_cache[1] = (...args) => ($options.discardComment && $options.discardComment(...args)))\n                }, \" Discard \")\n              ])\n            ])\n          ]),\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_8, [\n            _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"label\", { class: \"comments-title\" }, \"Comments\", -1 /* HOISTED */)),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_9, [\n              ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(true), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,vue__WEBPACK_IMPORTED_MODULE_0__.renderList)($data.comments, (comment) => {\n                return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", {\n                  key: comment.id,\n                  class: \"comment-list-item\"\n                }, [\n                  (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_10, [\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"img\", {\n                      class: \"comment-avatar\",\n                      src: comment.avatar,\n                      alt: comment.author\n                    }, null, 8 /* PROPS */, _hoisted_11),\n                    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_12, [\n                      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_13, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                          class: \"e-btn e-icons e-copy e-icon-btn e-flat e-small action-btn copy-btn\",\n                          title: \"Copy\",\n                          onClick: $event => ($options.copyComment(comment))\n                        }, null, 8 /* PROPS */, _hoisted_14),\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                          class: \"e-btn e-icons e-trash e-icon-btn e-flat e-small action-btn delete-btn\",\n                          title: \"Delete\",\n                          onClick: $event => ($options.deleteComment(comment.id))\n                        }, null, 8 /* PROPS */, _hoisted_15)\n                      ]),\n                      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_16, [\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", _hoisted_17, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(comment.author), 1 /* TEXT */),\n                        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", _hoisted_18, \" commented on \" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(comment.date) + \" at \" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)(comment.time), 1 /* TEXT */)\n                      ]),\n                      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", {\n                        class: \"comment-text\",\n                        innerHTML: comment.content\n                      }, null, 8 /* PROPS */, _hoisted_19)\n                    ])\n                  ])\n                ]))\n              }), 128 /* KEYED_FRAGMENT */)),\n              ($data.comments.length === 0)\n                ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", _hoisted_20, \" No comments yet. \"))\n                : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\"v-if\", true)\n            ])\n          ])\n        ])\n      ])\n    ]),\n    _cache[4] || (_cache[4] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"action-description\" }, [\n      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \" This sample demonstrates a forum discussion component with Rich Text Editor UI for creating and editing comments. \")\n    ], -1 /* HOISTED */)),\n    _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", { id: \"description\" }, [\n      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, \" The Rich Text Editor UI is integrated into a forum discussion interface. Users can write formatted comments using the RTE and submit them to display in the comments list. Each comment shows the author's avatar, name, timestamp, and provides copy and delete actions. \")\n    ], -1 /* HOISTED */))\n  ], 64 /* STABLE_FRAGMENT */))\n}\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css":
/*!***************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css ***!
  \***************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("// style-loader: Adds some css to the DOM by adding a <style> tag\n\n// load the styles\nvar content = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css */ \"./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/forum-discussion/App.vue?vue&type=style&index=0&id=9e74f3b8&lang=css\");\nif(content.__esModule) content = content.default;\nif(typeof content === 'string') content = [[module.id, content, '']];\nif(content.locals) module.exports = content.locals;\n// add the styles to the DOM\nvar add = (__webpack_require__(/*! !../../../node_modules/vue-style-loader/lib/addStylesClient.js */ \"./node_modules/vue-style-loader/lib/addStylesClient.js\")[\"default\"])\nvar update = add(\"d5de6dc6\", content, false, {});\n// Hot Module Replacement\nif(false) {}\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/forum-discussion/App.vue?./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"rich-text-editor-ui/forum-discussion/main": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkej2_richtexteditor_ui_vue_samples"] = self["webpackChunkej2_richtexteditor_ui_vue_samples"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/rich-text-editor-ui/forum-discussion/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;