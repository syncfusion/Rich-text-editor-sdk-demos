"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Methods = void 0;
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
require("./methods.css");
var Methods = /** @class */ (function (_super) {
    __extends(Methods, _super);
    function Methods(props) {
        var _this = _super.call(this, props) || this;
        _this.editorObj = null;
        _this.getHtml = function () {
            var _a;
            _this.log((_a = _this.editorObj) === null || _a === void 0 ? void 0 : _a.getHtml());
        };
        _this.getText = function () {
            var _a;
            _this.log((_a = _this.editorObj) === null || _a === void 0 ? void 0 : _a.getText());
        };
        _this.getDocument = function () {
            var _a;
            _this.log((_a = _this.editorObj) === null || _a === void 0 ? void 0 : _a.getDocument());
        };
        _this.focusEditor = function () {
            var _a;
            (_a = _this.editorObj) === null || _a === void 0 ? void 0 : _a.focusIn();
            _this.log('Editor focused');
        };
        _this.blurEditor = function () {
            var _a;
            (_a = _this.editorObj) === null || _a === void 0 ? void 0 : _a.focusOut();
            _this.log('Editor blurred');
        };
        _this.state = {
            output: ''
        };
        return _this;
    }
    Methods.prototype.log = function (value) {
        var text = value === undefined || value === null
            ? String(value)
            : typeof value === 'string'
                ? value
                : JSON.stringify(value, null, 2);
        this.setState({ output: text });
    };
    Methods.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", null,
            React.createElement("div", { className: "col-lg-8 control-section" },
                React.createElement("div", { className: "control-wrapper" },
                    React.createElement("div", { className: "sample-container" },
                        React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: function (scope) { return (_this.editorObj = scope); }, placeholder: "Type or paste content here to try the API methods...", toolbarSettings: {
                                items: [
                                    'Bold',
                                    'Italic',
                                    'Underline',
                                    '|',
                                    'FontColor',
                                    'BackgroundColor',
                                    '|',
                                    'Formats',
                                    '|',
                                    'NumberFormatList',
                                    'BulletFormatList',
                                    '|',
                                    'Undo',
                                    'Redo'
                                ]
                            } }))),
                React.createElement("div", { id: "methods-output-panel", className: "e-rte-api-methods" },
                    React.createElement("h4", null, "Method Result"),
                    React.createElement("pre", { id: "methods-output", "aria-live": "polite" }, this.state.output))),
            React.createElement("div", { className: "col-lg-4 property-section" },
                React.createElement(property_pane_1.PropertyPane, { title: "API Methods" },
                    React.createElement("div", { className: "property-content method-property-content" },
                        React.createElement("div", { className: "method-item" },
                            React.createElement("span", { className: "method-name" }, "getHtml"),
                            React.createElement("button", { id: "btn-getHtml", className: "e-btn e-primary method-btn", onClick: this.getHtml }, "Invoke")),
                        React.createElement("div", { className: "method-item" },
                            React.createElement("span", { className: "method-name" }, "getText"),
                            React.createElement("button", { id: "btn-getText", className: "e-btn e-primary method-btn", onClick: this.getText }, "Invoke")),
                        React.createElement("div", { className: "method-item" },
                            React.createElement("span", { className: "method-name" }, "getDocument"),
                            React.createElement("button", { id: "btn-getDocument", className: "e-btn e-primary method-btn", onClick: this.getDocument }, "Invoke")),
                        React.createElement("div", { className: "method-item" },
                            React.createElement("span", { className: "method-name" }, "focus"),
                            React.createElement("button", { id: "btn-focus", className: "e-btn e-primary method-btn", onClick: this.focusEditor }, "Invoke")),
                        React.createElement("div", { className: "method-item" },
                            React.createElement("span", { className: "method-name" }, "blur"),
                            React.createElement("button", { id: "btn-blur", className: "e-btn e-primary method-btn", onClick: this.blurEditor }, "Invoke"))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the public methods exposed by the Rich Text Editor UI component. Use the property panel on the right to invoke each method and observe the resulting behavior.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Rich Text Editor UI exposes a rich set of public methods that allow you to programmatically interact with the editor instance. The methods shown here are grouped into a single property panel for quick access."),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "getHtml()"),
                        " \u2014 returns the editor content as an HTML string."),
                    React.createElement("li", null,
                        React.createElement("code", null, "getText()"),
                        " \u2014 returns the editor content as plain text."),
                    React.createElement("li", null,
                        React.createElement("code", null, "getDocument()"),
                        " \u2014 returns the document markup of the editor content area as a string."),
                    React.createElement("li", null,
                        React.createElement("code", null, "focusIn()"),
                        " \u2014 focuses the editor."),
                    React.createElement("li", null,
                        React.createElement("code", null, "blurOut()"),
                        " \u2014 removes focus from the editor.")),
                React.createElement("p", null,
                    "Type or paste some content into the editor, then click an ",
                    React.createElement("strong", null, "Invoke"),
                    " button to see each method in action. The result of the invoked method is displayed in the panel below the editor."))));
    };
    return Methods;
}(sample_base_1.SampleBase));
exports.Methods = Methods;
