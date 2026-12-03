"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
require("./html-preview.css");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_layouts_1 = require("@syncfusion/ej2-react-layouts");
var sample_base_1 = require("../common/sample-base");
var CodeMirror;
var codemirrorPromise = null;
function loadCodeMirror() {
    if (codemirrorPromise) {
        return codemirrorPromise;
    }
    codemirrorPromise = Promise.resolve().then(function () { return require('codemirror'); }).then(function (mod) {
        CodeMirror = mod.default || mod;
        return Promise.resolve().then(function () { return require('codemirror/mode/htmlmixed/htmlmixed.js'); });
    });
    return codemirrorPromise;
}
var initialValue = '<h3>Welcome to the HTML real-time live editor!</h3>' +
    '<p>Create and edit the valid HTML code simply! You don\'t worry about the HTML syntax to format your text content. ' +
    'The WYSIWYG editor (left side view) provides the toolbar to make format text and insert images, tables, and more options.</p>' +
    '<h4>Don\'t worry about syntax</h4>' +
    '<p>The content editing works bi-directional: you can write the HTML code on the right-side view (code view), ' +
    'and changes will reflect in the WYSIWYG editor.</p>';
function HtmlPreview() {
    var rteRef = React.useRef(null);
    var splitRef = React.useRef(null);
    var codeMirrorRef = React.useRef(null);
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
        loadCodeMirror().then(function () {
            // Initialize after CodeMirror is available
            setTimeout(function () { return syncEditorToCodeMirrorRef.current && syncEditorToCodeMirrorRef.current(); }, 0);
        });
        return function () {
            if (splitRef.current) {
                try {
                    splitRef.current.destroy();
                }
                catch ( /* noop */_a) { /* noop */ }
                splitRef.current = null;
            }
        };
    }, []);
    var syncEditorToCodeMirrorRef = React.useRef();
    var handleCodeMirrorChangeRef = React.useRef();
    var syncEditorToCodeMirror = function () {
        var sourceCodeContainer = document.querySelector('.html-preview-source-pane');
        if (!sourceCodeContainer || !rteRef.current || !CodeMirror) {
            return;
        }
        var rteHtml = rteRef.current.getHtml();
        if (!codeMirrorRef.current) {
            codeMirrorRef.current = CodeMirror(sourceCodeContainer, {
                value: rteHtml,
                lineNumbers: true,
                mode: 'text/html',
                lineWrapping: true,
                readOnly: true
            });
            codeMirrorRef.current.on('change', function () { return handleCodeMirrorChangeRef.current && handleCodeMirrorChangeRef.current(); });
        }
        else if (!codeMirrorRef.current.hasFocus() && codeMirrorRef.current.getValue() !== rteHtml) {
            var cursor = codeMirrorRef.current.getCursor();
            codeMirrorRef.current.setValue(rteHtml);
            codeMirrorRef.current.setCursor(cursor);
        }
    };
    syncEditorToCodeMirrorRef.current = syncEditorToCodeMirror;
    var handleCodeMirrorChange = function () {
        if (codeMirrorRef.current && rteRef.current &&
            codeMirrorRef.current.getValue() !== rteRef.current.getHtml()) {
            rteRef.current.value = codeMirrorRef.current.getValue();
            rteRef.current.dataBind();
        }
    };
    handleCodeMirrorChangeRef.current = handleCodeMirrorChange;
    var handleSplitterCreated = function () {
        if (ej2_base_1.Browser.isDevice && splitRef.current) {
            splitRef.current.orientation = 'Vertical';
            var headerEl = document.querySelector('.html-preview-header');
            if (headerEl) {
                headerEl.style.width = 'auto';
            }
        }
    };
    var copyHtmlToClipboard = function () {
        var html = codeMirrorRef.current ? codeMirrorRef.current.getValue() :
            (rteRef.current ? rteRef.current.getHtml() : '');
        if (!html) {
            return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(html).catch(function () { });
        }
    };
    return (React.createElement("div", { className: "control-pane" },
        React.createElement("div", { className: "control-section" },
            React.createElement("div", { id: "html-preview-splitter", ref: function (el) {
                    if (el && !splitRef.current) {
                        splitRef.current = new ej2_react_layouts_1.Splitter({
                            height: '450px',
                            width: '100%',
                            paneSettings: [
                                { resizable: true, size: '50%', min: '40%' },
                                { min: '40%' }
                            ],
                            created: handleSplitterCreated
                        });
                        splitRef.current.appendTo('#html-preview-splitter');
                    }
                } },
                React.createElement("div", { className: "html-preview-editor-pane" },
                    React.createElement("div", { id: "editor" },
                        React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: rteRef, height: "100%", valueFormat: "html", value: initialValue, saveInterval: 1, created: syncEditorToCodeMirror, actionComplete: syncEditorToCodeMirror, change: syncEditorToCodeMirror, toolbarSettings: {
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
                            React.createElement("button", { id: "copyHtmlBtn", className: "e-btn e-flat", title: "Copy HTML to clipboard", onClick: copyHtmlToClipboard },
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
}
exports.default = HtmlPreview;
