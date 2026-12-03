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
exports.FullFeaturedEditing = void 0;
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var full_featured_editing_content_1 = require("./full-featured-editing-content");
var FullFeaturedEditing = /** @class */ (function (_super) {
    __extends(FullFeaturedEditing, _super);
    function FullFeaturedEditing() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    FullFeaturedEditing.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { value: full_featured_editing_content_1.FULL_FEATURED_CONTENT, placeholder: 'Type something...', slashCommandSettings: {
                        enable: true
                    }, toolbarSettings: {
                        items: [
                            'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|', 'Formats', 'Alignment', 'Callout', '|', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'ClearFormat'
                        ]
                    }, quickToolbarSettings: {
                        text: ['Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|', 'Formats', '|', 'Link', 'Table', 'Image', 'ClearFormat']
                    } },
                    React.createElement(ej2_react_richtexteditor_ui_1.Inject, { services: [ej2_react_richtexteditor_ui_1.SlashCommand] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the rich text editing and formatting features of the Rich Text Editor UI component with a comprehensive toolbar and Slash Command support.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "This sample demonstrates the Rich Text Editor UI component with a comprehensive set of editing, formatting, and content insertion features. The following configurations are used:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "toolbarSettings.items"),
                        " - Configures the toolbar with text formatting, font styling, lists, alignment, indentation, content insertion, and editing tools."),
                    React.createElement("li", null,
                        React.createElement("code", null, "slashCommandSettings.enable"),
                        " - Enables Slash Command support, allowing users to access editor commands by typing ",
                        React.createElement("code", null, "/"),
                        " within the editor."),
                    React.createElement("li", null,
                        React.createElement("code", null, "quickToolbarSettings.text"),
                        " - Configures the inline quick toolbar that appears when text is selected, providing quick access to formatting and content insertion tools."),
                    React.createElement("li", null,
                        React.createElement("code", null, "value"),
                        " - Sets the initial content of the Rich Text Editor."),
                    React.createElement("li", null,
                        React.createElement("code", null, "placeholder"),
                        " - Displays placeholder text when the editor does not contain any content.")),
                React.createElement("p", null, "The configured toolbar provides the following editing capabilities:"),
                React.createElement("ul", null,
                    React.createElement("li", null,
                        React.createElement("code", null, "Text Formatting"),
                        " - Applies Bold, Italic, Underline, Strikethrough, Inline Code, Subscript, and Superscript formatting."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Font"),
                        " - Provides font family, font size, font color, and background color options."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Lists"),
                        " - Provides bulleted, numbered, and checklist list options."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Content Insertion"),
                        " - Allows users to insert links, images, tables, callouts, horizontal lines, quotes, and code blocks."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Alignment and Indentation"),
                        " - Provides alignment and indentation options for content."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Formats"),
                        " - Applies predefined formats such as paragraphs and headings."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Editing"),
                        " - Provides Undo, Redo, and Clear Format operations."),
                    React.createElement("li", null,
                        React.createElement("code", null, "Case Conversion"),
                        " - Converts selected text to lowercase or uppercase.")))));
    };
    return FullFeaturedEditing;
}(sample_base_1.SampleBase));
exports.FullFeaturedEditing = FullFeaturedEditing;
