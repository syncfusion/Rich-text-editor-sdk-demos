"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../rich-text-editor/config");
var config_2 = require("../rich-text-editor-ui/config");
var config_3 = require("../markdown-editor/config");
var config_4 = require("../block-editor/config");
exports.samplesList = [
    {
        'name': 'Rich Text Editor', 'category': 'File Viewers & Editors', 'order': '04', 'path': 'rich-text-editor', 'samples': config_1.RichTextEditorSampleOrder
    },
    {
        'name': 'Modern Rich Text Editor', 'type': 'preview', 'category': 'File Viewers & Editors', 'order': '05', 'path': 'rich-text-editor-ui', 'samples': config_2.RichTextEditorUISampleOrder
    },
    {
        'name': 'Block Editor', 'category': 'File Viewers & Editors', 'order': '01', 'path': 'block-editor', 'samples': config_4.BlockEditorSampleOrder, 'ftName': 'block-editor', 'type': 'update'
    },
    {
        'name': 'Markdown Editor', 'category': 'File Viewers & Editors', 'order': '06', 'path': 'markdown-editor', 'samples': config_3.MarkdownEditorSampleOrder
    }
];
