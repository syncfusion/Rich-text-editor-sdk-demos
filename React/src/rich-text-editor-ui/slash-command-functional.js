"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
function SlashCommandSample() {
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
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
}
exports.default = SlashCommandSample;
