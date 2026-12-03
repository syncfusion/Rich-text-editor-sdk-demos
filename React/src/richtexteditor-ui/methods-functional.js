"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
require("./methods.css");
function Methods() {
    var editorRef = React.useRef(null);
    var _a = React.useState(''), output = _a[0], setOutput = _a[1];
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var log = function (value) {
        var text = value === undefined || value === null
            ? String(value)
            : typeof value === 'string'
                ? value
                : JSON.stringify(value, null, 2);
        setOutput(text);
    };
    var getHtml = function () {
        var _a;
        log((_a = editorRef.current) === null || _a === void 0 ? void 0 : _a.getHtml());
    };
    var getText = function () {
        var _a;
        log((_a = editorRef.current) === null || _a === void 0 ? void 0 : _a.getText());
    };
    var getDocument = function () {
        var _a;
        log((_a = editorRef.current) === null || _a === void 0 ? void 0 : _a.getDocument());
    };
    var focusEditor = function () {
        var _a;
        (_a = editorRef.current) === null || _a === void 0 ? void 0 : _a.focusIn();
        log('Editor focused');
    };
    var blurEditor = function () {
        var _a;
        (_a = editorRef.current) === null || _a === void 0 ? void 0 : _a.focusOut;
        log('Editor blurred');
    };
    return (React.createElement("div", null,
        React.createElement("div", { className: "col-lg-8 control-section" },
            React.createElement("div", { className: "control-wrapper" },
                React.createElement("div", { className: "sample-container" },
                    React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: editorRef, placeholder: "Type or paste content here to try the API methods...", toolbarSettings: {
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
                React.createElement("pre", { id: "methods-output", "aria-live": "polite" }, output))),
        React.createElement("div", { className: "col-lg-4 property-section" },
            React.createElement(property_pane_1.PropertyPane, { title: "API Methods" },
                React.createElement("div", { className: "property-content method-property-content" },
                    React.createElement("div", { className: "method-item" },
                        React.createElement("span", { className: "method-name" }, "getHtml"),
                        React.createElement("button", { id: "btn-getHtml", className: "e-btn e-primary method-btn", onClick: getHtml }, "Invoke")),
                    React.createElement("div", { className: "method-item" },
                        React.createElement("span", { className: "method-name" }, "getText"),
                        React.createElement("button", { id: "btn-getText", className: "e-btn e-primary method-btn", onClick: getText }, "Invoke")),
                    React.createElement("div", { className: "method-item" },
                        React.createElement("span", { className: "method-name" }, "getDocument"),
                        React.createElement("button", { id: "btn-getDocument", className: "e-btn e-primary method-btn", onClick: getDocument }, "Invoke")),
                    React.createElement("div", { className: "method-item" },
                        React.createElement("span", { className: "method-name" }, "focus"),
                        React.createElement("button", { id: "btn-focus", className: "e-btn e-primary method-btn", onClick: focusEditor }, "Invoke")),
                    React.createElement("div", { className: "method-item" },
                        React.createElement("span", { className: "method-name" }, "blur"),
                        React.createElement("button", { id: "btn-blur", className: "e-btn e-primary method-btn", onClick: blurEditor }, "Invoke"))))),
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
                    React.createElement("code", null, "focusOut()"),
                    " \u2014 removes focus from the editor.")),
            React.createElement("p", null,
                "Type or paste some content into the editor, then click an ",
                React.createElement("strong", null, "Invoke"),
                " button to see each method in action. The result of the invoked method is displayed in the panel below the editor."))));
}
exports.default = Methods;
