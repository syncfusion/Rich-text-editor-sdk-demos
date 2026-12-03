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

/***/ "./Samples/rich-text-editor-ui/methods/main.js":
/*!*****************************************************!*\
  !*** ./Samples/rich-text-editor-ui/methods/main.js ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue */ \"./Samples/rich-text-editor-ui/methods/App.vue\");\n\n\n\n(0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_1__[\"default\"]).mount('#app');\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/main.js?");

/***/ }),

/***/ "./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css":
/*!*************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, exports, __webpack_require__) => {

eval("// Imports\nvar ___CSS_LOADER_API_IMPORT___ = __webpack_require__(/*! ../../../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\nexports = ___CSS_LOADER_API_IMPORT___(true);\n// Module\nexports.push([module.id, \"\\n.rte-methods-panel .property-content {\\n    display: flex;\\n    flex-direction: column;\\n    gap: 8px;\\n}\\n.rte-methods-panel .method-item {\\n    display: flex;\\n    align-items: center;\\n    justify-content: space-between;\\n    padding: 6px 0;\\n    gap: 8px;\\n}\\n.rte-methods-panel .method-name {\\n    font-size: 14px;\\n    font-weight: 500;\\n}\\n.rte-methods-panel .method-btn {\\n    flex: 0 0 auto;\\n    padding: 5px 14px;\\n    border-radius: 3px;\\n    font-size: 11px;\\n    font-weight: 600;\\n    white-space: nowrap;\\n}\\n#methods-output-panel {\\n    margin-top: 16px;\\n}\\n#methods-output-panel h4 {\\n    margin: 0 0 8px 0;\\n    font-size: 13px;\\n    font-weight: 600;\\n    text-transform: uppercase;\\n    letter-spacing: 0.4px;\\n}\\n#methods-output {\\n    margin: 0;\\n    padding: 12px;\\n    font-family: inherit;\\n    font-size: 13px;\\n    line-height: 1.5;\\n    min-height: 200px;\\n    overflow: auto;\\n    white-space: pre-wrap;\\n    word-break: break-word;\\n    box-sizing: border-box;\\n    background: transparent;\\n}\\n#methods-output:empty::before {\\n    content: \\\"Method result will appear here.\\\";\\n    font-style: italic;\\n    opacity: 0.6;\\n}\\n@media (max-width: 991px) {\\n.col-lg-8,\\n    .col-lg-4 {\\n        flex: 0 0 100%;\\n        max-width: 100%;\\n}\\n.rte-methods-panel {\\n        margin-top: 16px;\\n}\\n}\\n\", \"\",{\"version\":3,\"sources\":[\"App.vue\"],\"names\":[],\"mappings\":\";AACA;IACI,aAAa;IACb,sBAAsB;IACtB,QAAQ;AACZ;AACA;IACI,aAAa;IACb,mBAAmB;IACnB,8BAA8B;IAC9B,cAAc;IACd,QAAQ;AACZ;AACA;IACI,eAAe;IACf,gBAAgB;AACpB;AACA;IACI,cAAc;IACd,iBAAiB;IACjB,kBAAkB;IAClB,eAAe;IACf,gBAAgB;IAChB,mBAAmB;AACvB;AACA;IACI,gBAAgB;AACpB;AACA;IACI,iBAAiB;IACjB,eAAe;IACf,gBAAgB;IAChB,yBAAyB;IACzB,qBAAqB;AACzB;AACA;IACI,SAAS;IACT,aAAa;IACb,oBAAoB;IACpB,eAAe;IACf,gBAAgB;IAChB,iBAAiB;IACjB,cAAc;IACd,qBAAqB;IACrB,sBAAsB;IACtB,sBAAsB;IACtB,uBAAuB;AAC3B;AACA;IACI,0CAA0C;IAC1C,kBAAkB;IAClB,YAAY;AAChB;AACA;AACA;;QAEQ,cAAc;QACd,eAAe;AACvB;AACA;QACQ,gBAAgB;AACxB;AACA\",\"file\":\"App.vue\",\"sourcesContent\":[\"\\n.rte-methods-panel .property-content {\\n    display: flex;\\n    flex-direction: column;\\n    gap: 8px;\\n}\\n.rte-methods-panel .method-item {\\n    display: flex;\\n    align-items: center;\\n    justify-content: space-between;\\n    padding: 6px 0;\\n    gap: 8px;\\n}\\n.rte-methods-panel .method-name {\\n    font-size: 14px;\\n    font-weight: 500;\\n}\\n.rte-methods-panel .method-btn {\\n    flex: 0 0 auto;\\n    padding: 5px 14px;\\n    border-radius: 3px;\\n    font-size: 11px;\\n    font-weight: 600;\\n    white-space: nowrap;\\n}\\n#methods-output-panel {\\n    margin-top: 16px;\\n}\\n#methods-output-panel h4 {\\n    margin: 0 0 8px 0;\\n    font-size: 13px;\\n    font-weight: 600;\\n    text-transform: uppercase;\\n    letter-spacing: 0.4px;\\n}\\n#methods-output {\\n    margin: 0;\\n    padding: 12px;\\n    font-family: inherit;\\n    font-size: 13px;\\n    line-height: 1.5;\\n    min-height: 200px;\\n    overflow: auto;\\n    white-space: pre-wrap;\\n    word-break: break-word;\\n    box-sizing: border-box;\\n    background: transparent;\\n}\\n#methods-output:empty::before {\\n    content: \\\"Method result will appear here.\\\";\\n    font-style: italic;\\n    opacity: 0.6;\\n}\\n@media (max-width: 991px) {\\n.col-lg-8,\\n    .col-lg-4 {\\n        flex: 0 0 100%;\\n        max-width: 100%;\\n}\\n.rte-methods-panel {\\n        margin-top: 16px;\\n}\\n}\\n\"]}]);\n// Exports\nmodule.exports = exports;\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/methods/App.vue":
/*!*****************************************************!*\
  !*** ./Samples/rich-text-editor-ui/methods/App.vue ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_915ab994__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=915ab994 */ \"./Samples/rich-text-editor-ui/methods/App.vue?vue&type=template&id=915ab994\");\n/* harmony import */ var _App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&lang=js */ \"./Samples/rich-text-editor-ui/methods/App.vue?vue&type=script&lang=js\");\n/* harmony import */ var _App_vue_vue_type_style_index_0_id_915ab994_lang_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App.vue?vue&type=style&index=0&id=915ab994&lang=css */ \"./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\n\n\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_3__[\"default\"])(_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_915ab994__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"Samples/rich-text-editor-ui/methods/App.vue\"]])\n/* hot reload */\nif (false) {}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?");

/***/ }),

/***/ "./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=script&lang=js":
/*!*************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=script&lang=js ***!
  \*************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _syncfusion_ej2_vue_richtexteditor_ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @syncfusion/ej2-vue-richtexteditor-ui */ \"./node_modules/@syncfusion/ej2-vue-richtexteditor-ui/index.js\");\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n    name: 'Methods',\n\n    components: {\n        'ejs-richtexteditor-ui': _syncfusion_ej2_vue_richtexteditor_ui__WEBPACK_IMPORTED_MODULE_0__.RichTextEditorUIComponent\n    },\n\n    data() {\n        return {\n            methodsOutput: '',\n\n            toolbarSettings: {\n                items: ['Bold','Italic','Underline','|','FontColor','BackgroundColor','|','Formats','|','NumberFormatList','BulletFormatList','|','Undo','Redo'\n                ]\n            }\n        };\n    },\n\n    methods: {\n        getEditor() {\n            return this.$refs.editor.ej2Instances;\n        },\n\n        log(value) {\n            const text =\n                value === undefined || value === null\n                    ? String(value)\n                    : typeof value === 'string'\n                        ? value\n                        : JSON.stringify(value);\n\n            this.methodsOutput = text;\n        },\n\n        getHtml() {\n            const editor = this.getEditor();\n            this.log(editor.getHtml());\n        },\n\n        getText() {\n            const editor = this.getEditor();\n            this.log(editor.getText());\n        },\n\n        getDocument() {\n            const editor = this.getEditor();\n            this.log(editor.getDocument());\n        },\n\n        focusEditor() {\n            const editor = this.getEditor();\n\n            editor.focusIn();\n            this.log('editor focused');\n        },\n\n        blurEditor() {\n            const editor = this.getEditor();\n\n            editor.focusOut();\n            this.log('editor blurred');\n        }\n    }\n});\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/methods/App.vue?vue&type=script&lang=js":
/*!*****************************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/methods/App.vue?vue&type=script&lang=js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_script_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=script&lang=js */ \"./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=script&lang=js\");\n \n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/methods/App.vue?vue&type=template&id=915ab994":
/*!***********************************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/methods/App.vue?vue&type=template&id=915ab994 ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_915ab994__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_2_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_template_id_915ab994__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=template&id=915ab994 */ \"./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=template&id=915ab994\");\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?");

/***/ }),

/***/ "./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css":
/*!*************************************************************************************************!*\
  !*** ./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_915ab994_lang_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-style-loader/index.js!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=915ab994&lang=css */ \"./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css\");\n/* harmony import */ var _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_915ab994_lang_css__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_915ab994_lang_css__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony reexport (unknown) */ var __WEBPACK_REEXPORT_OBJECT__ = {};\n/* harmony reexport (unknown) */ for(const __WEBPACK_IMPORT_KEY__ in _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_915ab994_lang_css__WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== \"default\") __WEBPACK_REEXPORT_OBJECT__[__WEBPACK_IMPORT_KEY__] = () => _node_modules_vue_style_loader_index_js_node_modules_css_loader_dist_cjs_js_clonedRuleSet_4_use_1_node_modules_vue_loader_dist_stylePostLoader_js_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_7_use_0_App_vue_vue_type_style_index_0_id_915ab994_lang_css__WEBPACK_IMPORTED_MODULE_0__[__WEBPACK_IMPORT_KEY__]\n/* harmony reexport (unknown) */ __webpack_require__.d(__webpack_exports__, __WEBPACK_REEXPORT_OBJECT__);\n\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?");

/***/ }),

/***/ "./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=template&id=915ab994":
/*!*****************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[2]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=template&id=915ab994 ***!
  \*****************************************************************************************************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"./node_modules/vue/dist/vue.esm-bundler.js\");\n\n\nconst _hoisted_1 = { class: \"row\" }\nconst _hoisted_2 = { class: \"col-lg-8 control-section\" }\nconst _hoisted_3 = { class: \"control-wrapper\" }\nconst _hoisted_4 = { class: \"sample-container\" }\nconst _hoisted_5 = { class: \"default-section\" }\nconst _hoisted_6 = {\n  id: \"methods-output-panel\",\n  class: \"e-rte-api-methods\"\n}\nconst _hoisted_7 = {\n  id: \"methods-output\",\n  \"aria-live\": \"polite\"\n}\nconst _hoisted_8 = { class: \"col-lg-4 rte-methods-panel property-section\" }\nconst _hoisted_9 = {\n  id: \"property\",\n  title: \"API Methods\",\n  class: \"property-panel\"\n}\nconst _hoisted_10 = { class: \"property-content\" }\nconst _hoisted_11 = { class: \"method-item\" }\nconst _hoisted_12 = { class: \"method-item\" }\nconst _hoisted_13 = { class: \"method-item\" }\nconst _hoisted_14 = { class: \"method-item\" }\nconst _hoisted_15 = { class: \"method-item\" }\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n  const _component_ejs_richtexteditor_ui = (0,vue__WEBPACK_IMPORTED_MODULE_0__.resolveComponent)(\"ejs-richtexteditor-ui\")\n\n  return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(vue__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, [\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_1, [\n      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_2, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_3, [\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_4, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_5, [\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)(_component_ejs_richtexteditor_ui, {\n                ref: \"editor\",\n                placeholder: \"Type or paste content here to try the API methods...\",\n                toolbarSettings: $data.toolbarSettings\n              }, null, 8 /* PROPS */, [\"toolbarSettings\"])\n            ])\n          ])\n        ]),\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_6, [\n          _cache[5] || (_cache[5] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"h4\", null, \"Method Result\", -1 /* HOISTED */)),\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"pre\", _hoisted_7, (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($data.methodsOutput), 1 /* TEXT */)\n        ])\n      ]),\n      (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_8, [\n        (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_9, [\n          (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_10, [\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_11, [\n              _cache[6] || (_cache[6] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"method-name\" }, \"getHtml\", -1 /* HOISTED */)),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                class: \"e-btn e-primary method-btn\",\n                onClick: _cache[0] || (_cache[0] = (...args) => ($options.getHtml && $options.getHtml(...args)))\n              }, \" Invoke \")\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_12, [\n              _cache[7] || (_cache[7] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"method-name\" }, \"getText\", -1 /* HOISTED */)),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                class: \"e-btn e-primary method-btn\",\n                onClick: _cache[1] || (_cache[1] = (...args) => ($options.getText && $options.getText(...args)))\n              }, \" Invoke \")\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_13, [\n              _cache[8] || (_cache[8] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"method-name\" }, \"getDocument\", -1 /* HOISTED */)),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                class: \"e-btn e-primary method-btn\",\n                onClick: _cache[2] || (_cache[2] = (...args) => ($options.getDocument && $options.getDocument(...args)))\n              }, \" Invoke \")\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_14, [\n              _cache[9] || (_cache[9] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"method-name\" }, \"focus\", -1 /* HOISTED */)),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                class: \"e-btn e-primary method-btn\",\n                onClick: _cache[3] || (_cache[3] = (...args) => ($options.focusEditor && $options.focusEditor(...args)))\n              }, \" Invoke \")\n            ]),\n            (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"div\", _hoisted_15, [\n              _cache[10] || (_cache[10] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"span\", { class: \"method-name\" }, \"blur\", -1 /* HOISTED */)),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"button\", {\n                class: \"e-btn e-primary method-btn\",\n                onClick: _cache[4] || (_cache[4] = (...args) => ($options.blurEditor && $options.blurEditor(...args)))\n              }, \" Invoke \")\n            ])\n          ])\n        ])\n      ])\n    ]),\n    _cache[11] || (_cache[11] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createStaticVNode)(\"<div id=\\\"action-description\\\"><p> This sample demonstrates the public methods exposed by the Rich Text Editor UI component. Use the property panel on the right to invoke each method and observe the resulting behavior. </p></div><div id=\\\"description\\\"><p> The Rich Text Editor UI exposes a rich set of public methods that allow you to programmatically interact with the editor instance. The methods shown here are grouped into a single property panel for quick access. </p><ul><li><code>getHtml()</code> — returns the editor content as an HTML string. </li><li><code>getText()</code> — returns the editor content as plain text. </li><li><code>getDocument()</code> — returns the document markup of the editor content area as a string. </li><li><code>focus()</code> — focuses the editor. </li><li><code>blur()</code> — removes focus from the editor. </li></ul><p> Type or paste some content into the editor, then click an <strong>Invoke</strong> button to see each method in action. The result of the invoked method is displayed in the panel below the editor. </p></div>\", 2))\n  ], 64 /* STABLE_FRAGMENT */))\n}\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B2%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

/***/ }),

/***/ "./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

eval("// style-loader: Adds some css to the DOM by adding a <style> tag\n\n// load the styles\nvar content = __webpack_require__(/*! !!../../../node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!../../../node_modules/vue-loader/dist/stylePostLoader.js!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./App.vue?vue&type=style&index=0&id=915ab994&lang=css */ \"./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use[1]!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[7].use[0]!./Samples/rich-text-editor-ui/methods/App.vue?vue&type=style&index=0&id=915ab994&lang=css\");\nif(content.__esModule) content = content.default;\nif(typeof content === 'string') content = [[module.id, content, '']];\nif(content.locals) module.exports = content.locals;\n// add the styles to the DOM\nvar add = (__webpack_require__(/*! !../../../node_modules/vue-style-loader/lib/addStylesClient.js */ \"./node_modules/vue-style-loader/lib/addStylesClient.js\")[\"default\"])\nvar update = add(\"68d03693\", content, false, {});\n// Hot Module Replacement\nif(false) {}\n\n//# sourceURL=webpack://ej2-richtexteditor-ui-vue-samples/./Samples/rich-text-editor-ui/methods/App.vue?./node_modules/vue-style-loader/index.js!./node_modules/css-loader/dist/cjs.js??clonedRuleSet-4.use%5B1%5D!./node_modules/vue-loader/dist/stylePostLoader.js!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B7%5D.use%5B0%5D");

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
/******/ 			"rich-text-editor-ui/methods/main": 0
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
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["vendors"], () => (__webpack_require__("./Samples/rich-text-editor-ui/methods/main.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;