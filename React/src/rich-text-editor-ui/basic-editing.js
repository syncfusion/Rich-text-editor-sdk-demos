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
exports.BasicEditing = void 0;
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var basic_editing_content_1 = require("./basic-editing-content");
var BasicEditing = /** @class */ (function (_super) {
    __extends(BasicEditing, _super);
    function BasicEditing() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    BasicEditing.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { value: basic_editing_content_1.EDITOR_CONTENT, placeholder: 'Type something.', toolbarSettings: {
                        items: [
                            'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor', '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table', '|', 'NumberedList', 'BulletList', '|', 'Quote', 'ClearFormat'
                        ]
                    } })),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Rich Text Editor UI component with a basic toolbar configured for essential editing tasks. The toolbar includes essential formatting options such as text styling (bold, italic, underline), text formatting (strikethrough), text formats (headings, paragraphs), text alignment, and rich content insertion (links and images). Additionally, color customization tools for text and background colors are included to provide users with common styling capabilities needed for basic content creation.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This configuration is designed for a lightweight editing experience. It uses the default editor setup so you can create and edit content with standard formatting tools while keeping the integration simple."))));
    };
    return BasicEditing;
}(sample_base_1.SampleBase));
exports.BasicEditing = BasicEditing;
