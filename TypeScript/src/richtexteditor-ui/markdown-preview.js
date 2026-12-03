define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-base", "@syncfusion/ej2-richtexteditor-ui", "@syncfusion/ej2-layouts", "codemirror", "@syncfusion/ej2/notifications", "codemirror/mode/markdown/markdown"], function (require, exports, culture_loader_1, ej2_base_1, ej2_richtexteditor_ui_1, ej2_layouts_1, CodeMirror, notifications_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        var codeMirrorObj;
        var turndownService;
        var splitObj = new ej2_layouts_1.Splitter({
            height: '450px',
            width: '100%',
            paneSettings: [
                { resizable: true, size: '50%', min: '40%' },
                { min: '40%' }
            ],
            created: handleSplitterCreated,
        });
        splitObj.appendTo('#splitter-rte-markdown-preview');
        var editor = new ej2_richtexteditor_ui_1.RichTextEditorUI({
            height: '100%',
            valueFormat: 'html',
            value: '<h3>Welcome to the Markdown Preview!</h3><p>Create and edit rich content in the editor on the left, and see the real-time Markdown conversion on the right.</p><h4>Features</h4><ul><li><strong>Bold</strong>, <em>italic</em>, and <u>underline</u> formatting</li><li>Headings and paragraphs</li><li>Lists (ordered and unordered)</li><li>Links and images</li><li>Tables and blockquotes</li></ul><blockquote><p>The right pane displays the generated Markdown in real time!</p></blockquote>',
            toolbarSettings: {
                items: [
                    'Bold', 'Italic', 'Underline',
                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor',
                    'Formats',
                    'Outdent', 'Indent',
                    'Link', 'Image', 'Table', '|', 'Undo', 'Redo'
                ]
            },
            saveInterval: 1,
            actionComplete: syncEditorToCodeMirror,
            change: syncEditorToCodeMirror,
            created: initializeCodeMirror,
        });
        editor.appendTo('#editor');
        function getTurndownService() {
            if (turndownService) {
                return turndownService;
            }
            var TurndownCtor = window.TurndownService || window.turndown || window.default;
            if (!TurndownCtor) {
                return null;
            }
            turndownService = new TurndownCtor({
                codeBlockStyle: 'fenced',
                emDelimiter: '_',
                bulletListMarker: '-',
                headingStyle: 'atx'
            });
            var plugin = window.gfm || window.turndownPluginGfm;
            if (plugin) {
                if (typeof plugin === 'function') {
                    turndownService.use(plugin);
                }
                else if (plugin.gfm) {
                    turndownService.use(plugin.gfm);
                }
                else {
                    turndownService.use(plugin);
                }
            }
            return turndownService;
        }
        function convertHtmlToMarkdown(html) {
            var td = getTurndownService();
            if (!td) {
                return html;
            }
            return td.turndown(html);
        }
        function initializeCodeMirror() {
            syncEditorToCodeMirror();
        }
        function syncEditorToCodeMirror() {
            var sourcePane = document.querySelector('.markdown-preview-source-pane');
            if (!sourcePane)
                return;
            var markdownContent = convertHtmlToMarkdown(editor.getHtml());
            if (!codeMirrorObj) {
                codeMirrorObj = CodeMirror(sourcePane, {
                    value: markdownContent,
                    lineNumbers: true,
                    mode: 'text/x-markdown',
                    lineWrapping: true,
                    readOnly: true,
                });
            }
            else {
                var cursor = codeMirrorObj.getCursor();
                codeMirrorObj.setValue(markdownContent);
                codeMirrorObj.setCursor(cursor);
            }
        }
        function handleSplitterCreated() {
            if (ej2_base_1.Browser.isDevice) {
                splitObj.orientation = 'Vertical';
                var headerElement = document.querySelector('.markdown-preview-header');
                if (headerElement) {
                    headerElement.style.width = 'auto';
                }
            }
        }
        function copyMarkdownToClipboard() {
            var md = codeMirrorObj ? codeMirrorObj.getValue() : convertHtmlToMarkdown(editor.getHtml());
            navigator.clipboard.writeText(md).catch(function () {
                notifications_1.ToastUtility.show({
                    title: 'Success',
                    icon: 'e-icons e-check',
                    content: 'Markdown copied successfully.',
                    position: { X: 'Right' },
                    cssClass: 'e-toast-info'
                });
            });
        }
        var copyBtn = document.getElementById('copyMarkdownBtn');
        if (copyBtn) {
            copyBtn.addEventListener('click', copyMarkdownToClipboard);
        }
    };
});
