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
exports.SlashCommandSample = void 0;
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var SlashCommandSample = /** @class */ (function (_super) {
    __extends(SlashCommandSample, _super);
    function SlashCommandSample() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    SlashCommandSample.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { placeholder: 'Type "/" and choose format.', slashCommandSettings: {
                        enable: true,
                        items: [
                            'Paragraph',
                            'Heading 1',
                            'Heading 2',
                            'Heading 3',
                            'Heading 4',
                            'NumberedList',
                            'BulletList',
                            'Blockquote',
                            'Table',
                            'Link',
                            'Image'
                        ]
                    } },
                    React.createElement(ej2_react_richtexteditor_ui_1.Inject, { services: [ej2_react_richtexteditor_ui_1.SlashCommand] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the Slash Command feature of the Rich Text Editor UI component.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "Type ",
                    React.createElement("code", null, "/"),
                    " inside the editor to open the slash command menu and quickly access formatting, content insertion, and custom commands."))));
    };
    return SlashCommandSample;
}(sample_base_1.SampleBase));
exports.SlashCommandSample = SlashCommandSample;
