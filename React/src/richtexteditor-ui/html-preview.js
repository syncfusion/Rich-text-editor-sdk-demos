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
exports.HtmlPreview = void 0;
var React = require("react");
require("./html-preview.css");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_layouts_1 = require("@syncfusion/ej2-react-layouts");
var sample_base_1 = require("../common/sample-base");
var CodeMirror;
var HtmlPreview = /** @class */ (function (_super) {
    __extends(HtmlPreview, _super);
    function HtmlPreview() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.rteObj = null;
        _this.splitObj = null;
        _this.codeMirrorObj = null;
        _this.initialValue = '<h3>Welcome to the HTML real-time live editor!</h3>' +
            '<p>Create and edit the valid HTML code simply! You don\'t worry about the HTML syntax to format your text content. ' +
            'The WYSIWYG editor (left side view) provides the toolbar to make format text and insert images, tables, and more options.</p>' +
            '<h4>Don\'t worry about syntax</h4>' +
            '<p>The content editing works bi-directional: you can write the HTML code on the right-side view (code view), ' +
            'and changes will reflect in the WYSIWYG editor.</p>';
        _this.setRteObj = function (scope) {
            _this.rteObj = scope;
        };
        _this.handleSplitterCreated = function () {
            if (ej2_base_1.Browser.isDevice && _this.splitObj) {
                _this.splitObj.orientation = 'Vertical';
                var headerEl = document.querySelector('.html-preview-header');
                if (headerEl) {
                    headerEl.style.width = 'auto';
                }
            }
        };
        _this.initializeCodeMirror = function () {
            _this.syncEditorToCodeMirror();
        };
        _this.onActionComplete = function () {
            _this.syncEditorToCodeMirror();
        };
        _this.onChange = function () {
            _this.syncEditorToCodeMirror();
        };
        _this.syncEditorToCodeMirror = function () {
            var sourceCodeContainer = document.querySelector('.html-preview-source-pane');
            if (!sourceCodeContainer || !_this.rteObj || !CodeMirror) {
                return;
            }
            var rteHtml = _this.rteObj.getHtml();
            if (!_this.codeMirrorObj) {
                _this.codeMirrorObj = CodeMirror(sourceCodeContainer, {
                    value: rteHtml,
                    lineNumbers: true,
                    mode: 'text/html',
                    lineWrapping: true,
                    readOnly: true
                });
                _this.codeMirrorObj.on('change', _this.handleCodeMirrorChange);
            }
            else if (!_this.codeMirrorObj.hasFocus() && _this.codeMirrorObj.getValue() !== rteHtml) {
                var cursor = _this.codeMirrorObj.getCursor();
                _this.codeMirrorObj.setValue(rteHtml);
                _this.codeMirrorObj.setCursor(cursor);
            }
        };
        _this.handleCodeMirrorChange = function () {
            if (_this.codeMirrorObj && _this.rteObj &&
                _this.codeMirrorObj.getValue() !== _this.rteObj.getHtml()) {
                _this.rteObj.value = _this.codeMirrorObj.getValue();
                _this.rteObj.dataBind();
            }
        };
        _this.copyHtmlToClipboard = function () {
            var html = _this.codeMirrorObj ? _this.codeMirrorObj.getValue() :
                (_this.rteObj ? _this.rteObj.getHtml() : '');
            if (!html) {
                return;
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(html).catch(function () { });
            }
        };
        return _this;
    }
    HtmlPreview.prototype.componentDidMount = function () {
        var _this = this;
        _super.prototype.componentDidMount && _super.prototype.componentDidMount.call(this);
        if (typeof window !== 'undefined') {
            // Load CodeMirror on the client only.
            Promise.resolve().then(function () { return require('codemirror'); }).then(function (mod) {
                CodeMirror = mod.default || mod;
                return Promise.resolve().then(function () { return require('codemirror/mode/htmlmixed/htmlmixed.js'); });
            })
                .then(function () {
                _this.initializeCodeMirror();
            });
        }
    };
    HtmlPreview.prototype.componentWillUnmount = function () {
        if (this.splitObj) {
            this.splitObj.destroy();
            this.splitObj = null;
        }
    };
    HtmlPreview.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { id: "html-preview-splitter", ref: function (el) {
                        if (el && !_this.splitObj) {
                            _this.splitObj = new ej2_react_layouts_1.Splitter({
                                height: '450px',
                                width: '100%',
                                paneSettings: [
                                    { resizable: true, size: '50%', min: '40%' },
                                    { min: '40%' }
                                ],
                                created: _this.handleSplitterCreated
                            });
                            _this.splitObj.appendTo('#html-preview-splitter');
                        }
                    } },
                    React.createElement("div", { className: "html-preview-editor-pane" },
                        React.createElement("div", { id: "editor" },
                            React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: this.setRteObj, height: "100%", valueFormat: "html", value: this.initialValue, saveInterval: 1, created: this.initializeCodeMirror, actionComplete: this.onActionComplete, change: this.onChange, toolbarSettings: {
                                    enableFloating: false,
                                    items: [
                                        'Bold', 'Italic', 'Underline',
                                        'FontName', 'FontSize', 'FontColor', 'BackgroundColor',
                                        'Formats',
                                        'Outdent', 'Indent',
                                        'Link', 'Image', 'Table', '|', 'Undo', 'Redo'
                                    ]
                                } }))),
                    React.createElement("div", { className: "html-preview-header" },
                        React.createElement("div", { className: "html-preview-header-title" },
                            React.createElement("div", { className: "html-preview-header-content" },
                                React.createElement("h6", { className: "html-preview-title" },
                                    React.createElement("b", null, "HTML SOURCE")),
                                React.createElement("button", { id: "copyHtmlBtn", className: "e-btn e-flat", title: "Copy HTML to clipboard", onClick: this.copyHtmlToClipboard },
                                    React.createElement("span", { className: "e-icons e-btn-icon e-copy" }),
                                    " Copy"))),
                        React.createElement("div", { className: "html-preview-source-pane" })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the HTML preview feature of the Rich Text Editor UI. It pairs the WYSIWYG editor with a live, two-way HTML source view (powered by CodeMirror) so that content changes are reflected in real time and the generated HTML can be inspected and edited directly.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Rich Text Editor UI lets users author content in a familiar What-You-See-Is-What-You-Get (WYSIWYG) editor. The ",
                    React.createElement("code", null, "actionComplete"),
                    " and ",
                    React.createElement("code", null, "change"),
                    ' ',
                    "events sync the latest HTML markup to a CodeMirror instance on the right. Editing the source view updates the editor through the ",
                    React.createElement("code", null, "value"),
                    " binding, delivering a true bi-directional editing experience. Use the ",
                    React.createElement("strong", null, "Copy"),
                    " button to copy the current HTML markup to the clipboard."))));
    };
    return HtmlPreview;
}(sample_base_1.SampleBase));
exports.HtmlPreview = HtmlPreview;
