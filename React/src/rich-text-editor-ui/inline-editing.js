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
exports.InlineEditing = void 0;
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var inline_editing_content_1 = require("./inline-editing-content");
var InlineEditing = /** @class */ (function (_super) {
    __extends(InlineEditing, _super);
    function InlineEditing() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    InlineEditing.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { value: inline_editing_content_1.INLINE_EDITING_CONTENT, placeholder: 'Type something ...', toolbarSettings: {
                        enable: false
                    }, quickToolbarSettings: {
                        text: [
                            'Undo', 'Redo', '|',
                            'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                            'FontColor', 'BackgroundColor', '|',
                            'Formats', 'Alignment', '|',
                            'Table', 'Image', 'Link', '|',
                            'FontName', 'FontSize', '|',
                            'NumberFormatList', 'BulletFormatList', '|',
                            'Subscript', 'Superscript'
                        ]
                    } })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates inline editing with a quick toolbar for formatting and content insertion.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "Inline mode can be achieved using the following configuration:"),
                React.createElement("ol", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "toolbarSettings.enable"),
                        " - Disables the main toolbar to provide an inline editing experience."),
                    React.createElement("li", null,
                        React.createElement("code", null, "quickToolbarSettings.text"),
                        " - Configures the text quick toolbar that appears when text is selected.")),
                React.createElement("p", null,
                    "Additionally, the ",
                    React.createElement("code", null, "placeholder"),
                    " property is configured to display placeholder text when the editor is empty."))));
    };
    return InlineEditing;
}(sample_base_1.SampleBase));
exports.InlineEditing = InlineEditing;
