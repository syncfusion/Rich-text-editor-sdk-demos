define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-richtexteditor"], function (require, exports, culture_loader_1, ej2_richtexteditor_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    ej2_richtexteditor_1.RichTextEditor.Inject(ej2_richtexteditor_1.Toolbar, ej2_richtexteditor_1.Link, ej2_richtexteditor_1.Image, ej2_richtexteditor_1.Table, ej2_richtexteditor_1.Audio, ej2_richtexteditor_1.Video, ej2_richtexteditor_1.HtmlEditor, ej2_richtexteditor_1.QuickToolbar, ej2_richtexteditor_1.EmojiPicker, ej2_richtexteditor_1.PasteCleanup, ej2_richtexteditor_1.FormatPainter, ej2_richtexteditor_1.SlashMenu, ej2_richtexteditor_1.CodeBlock, ej2_richtexteditor_1.ClipBoardCleanup, ej2_richtexteditor_1.AutoFormat);
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        var meetingNotes = '<p><strong>Meeting Notes</strong></p><table class="e-rte-table" style="width: 100%; min-width: 0px; height: 150px;"> <tbody> <tr style="height: 20%;"> <td style="width: 50%;"><strong>Attendees</strong></td> <td style="width: 50%;" class=""><br></td> </tr> <tr style="height: 20%;"> <td style="width: 50%;"><strong>Date &amp; Time</strong></td> <td style="width: 50%;"><br></td> </tr> <tr style="height: 20%;"> <td style="width: 50%;"><strong>Agenda</strong></td> <td style="width: 50%;"><br></td> </tr> <tr style="height: 20%;"> <td style="width: 50%;"><strong>Discussed Items</strong></td> <td style="width: 50%;"><br></td> </tr> <tr style="height: 20%;"> <td style="width: 50%;"><strong>Action Items</strong></td> <td style="width: 50%;"><br></td> </tr> </tbody> </table>';
        var signature = '<p><br></p><p>Warm regards,</p><p>John Doe<br>Event Coordinator<br>ABC Company</p>';
        var formatRTE = new ej2_richtexteditor_1.RichTextEditor({
            toolbarSettings: {
                items: ['Bold', 'Italic', 'Underline', 'StrikeThrough', 'SuperScript', 'SubScript', '|',
                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
                    'LowerCase', 'UpperCase', '|',
                    'Formats', 'Alignments', 'Blockquote', '|', 'NumberFormatList', 'BulletFormatList', '|',
                    'Outdent', 'Indent', '|', 'CreateLink', 'Image', 'Video', 'Audio', 'CreateTable', 'CodeBlock', '|', 'FormatPainter', 'ClearFormat',
                    '|', 'EmojiPicker', '|',
                    'SourceCode', '|', 'Undo', 'Redo']
            },
            slashMenuSettings: {
                enable: true,
                items: ['Paragraph', 'Heading 1', 'Heading 2', 'Heading 3', 'Heading 4', 'OrderedList', 'UnorderedList',
                    'CodeBlock', 'Blockquote', 'Link', 'Image', 'Video', 'Audio', 'Table', 'Emojipicker',
                    {
                        text: 'Meeting notes',
                        description: 'Insert a meeting note template.',
                        iconCss: 'e-icons e-description',
                        type: 'Custom',
                        command: 'MeetingNotes'
                    },
                    {
                        text: 'Signature',
                        description: 'Insert a signature template.',
                        iconCss: 'e-icons e-signature',
                        type: 'Custom',
                        command: 'Signature'
                    }
                ]
            },
            slashMenuItemSelect: function (args) {
                if (args.itemData.command === 'MeetingNotes') {
                    formatRTE.executeCommand('insertHTML', meetingNotes, { undo: true });
                }
                if (args.itemData.command === 'Signature') {
                    formatRTE.executeCommand('insertHTML', signature, { undo: true });
                }
            },
            placeholder: 'Type "/" and choose format.',
        });
        formatRTE.appendTo('#mentionEditor');
    };
});
