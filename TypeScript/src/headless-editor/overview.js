var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-navigations", "@syncfusion/ej2-popups", "@syncfusion/ej2-dropdowns", "@syncfusion/ej2-splitbuttons", "@syncfusion/ej2-inputs", "@syncfusion/ej2-buttons", "@syncfusion/ej2-headless-editor", "./data/overview.json"], function (require, exports, culture_loader_1, ej2_navigations_1, ej2_popups_1, ej2_dropdowns_1, ej2_splitbuttons_1, ej2_inputs_1, ej2_buttons_1, ej2_headless_editor_1, data) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        var headlessFromJson = data["headlessDataOverview"][0];
        var headlessEditor = ej2_headless_editor_1.HeadlessEditor.create({
            enableTabKey: true,
            enableInputRules: true,
            document: headlessFromJson,
            autofocus: 'start',
            extensions: [
                ej2_headless_editor_1.boldExtension, ej2_headless_editor_1.italicExtension, ej2_headless_editor_1.underlineExtension, ej2_headless_editor_1.strikethroughExtension, ej2_headless_editor_1.inlineCodeExtension, ej2_headless_editor_1.clearFormattingExtension,
                ej2_headless_editor_1.paragraphExtension, ej2_headless_editor_1.headingExtension, ej2_headless_editor_1.superscriptExtension, ej2_headless_editor_1.subscriptExtension, ej2_headless_editor_1.toUpperCaseExtension, ej2_headless_editor_1.toLowerCaseExtension,
                ej2_headless_editor_1.fontColorExtension, ej2_headless_editor_1.backgroundColorExtension, ej2_headless_editor_1.listExtension, ej2_headless_editor_1.taskListExtension, ej2_headless_editor_1.undoRedoExtension, ej2_headless_editor_1.linkExtension, ej2_headless_editor_1.blockquoteExtension, ej2_headless_editor_1.calloutExtension, ej2_headless_editor_1.collapsibleExtension,
                ej2_headless_editor_1.horizontalRuleExtension, ej2_headless_editor_1.tableExtension, ej2_headless_editor_1.fontSizeExtension, ej2_headless_editor_1.fontFamilyExtension, ej2_headless_editor_1.placeholderExtension, ej2_headless_editor_1.textAlignExtension,
                ej2_headless_editor_1.imageExtension, ej2_headless_editor_1.hardBreakExtension, createDemoCodeBlockExtension(), ej2_headless_editor_1.indentOutdentExtension
            ]
        });
        var container = document.getElementById('headless-editor');
        var toolbarItems = [
            { id: 'undo', prefixIcon: 'e-icons e-undo', disabled: true, tooltipText: 'Undo', align: 'Left' },
            { id: 'redo', prefixIcon: 'e-icons e-redo', disabled: true, tooltipText: 'Redo', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'bold', prefixIcon: 'e-icons e-bold', tooltipText: 'Bold (Ctrl+B)', align: 'Left' },
            { id: 'italic', prefixIcon: 'e-icons e-italic', tooltipText: 'Italic (Ctrl+I)', align: 'Left' },
            { id: 'underline', prefixIcon: 'e-icons e-underline', tooltipText: 'Underline (Ctrl+U)', align: 'Left' },
            { id: 'strikethrough', prefixIcon: 'e-icons e-strikethrough', tooltipText: 'Strike Through', align: 'Left' },
            { id: 'inlineCode', prefixIcon: 'e-icons e-insert-code', tooltipText: 'Inline Code', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'superscript', prefixIcon: 'e-icons e-superscript', tooltipText: 'Superscript', align: 'Left' },
            { id: 'subscript', prefixIcon: 'e-icons e-subscript', tooltipText: 'Subscript', align: 'Left' },
            { id: 'uppercase', prefixIcon: 'e-icons e-upper-case', tooltipText: 'Uppercase', align: 'Left' },
            { id: 'lowercase', prefixIcon: 'e-icons e-lower-case', tooltipText: 'Lowercase', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'paragraph', template: '<button id="format-dropdown" type="button"></button>', tooltipText: 'Formats', align: 'Left' },
            { id: 'fontFamily', template: '<button id="font-family-select" type="button"></button>', tooltipText: 'Font Family', align: 'Left' },
            { id: 'fontSize', template: '<button id="font-size-select" type="button"></button>', tooltipText: 'Font Size', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'fontColor', template: '<span id="font-color-picker"></span>', tooltipText: 'Font Color', align: 'Left' },
            { id: 'backgroundColor', template: '<span id="background-color-picker"></span>', tooltipText: 'Background Color', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'align', template: '<button id="alignment-dropdown" type="button"></button>', tooltipText: 'Alignments', align: 'Left' },
            { id: 'indent', prefixIcon: 'e-icons e-increase-indent', tooltipText: 'Indent (Tab)', align: 'Left' },
            { id: 'outdent', prefixIcon: 'e-icons e-decrease-indent', tooltipText: 'Outdent (Shift+Tab)', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'orderedList', template: '<button id="ordered-list-split-btn" type="button"></button>', tooltipText: 'Numbered List', align: 'Left' },
            { id: 'bulletList', template: '<button id="bullet-list-split-btn" type="button"></button>', tooltipText: 'Bulleted List', align: 'Left' },
            { id: 'taskList', prefixIcon: 'e-icons e-checklist', tooltipText: 'Task List', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'link', prefixIcon: 'e-icons e-link', align: 'Left', tooltipText: 'Link' },
            { id: 'unlink', prefixIcon: 'e-icons e-link-remove', tooltipText: 'Remove Link', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'insertImage', prefixIcon: 'e-icons e-image', align: 'Left', tooltipText: 'Insert Image' },
            { id: 'image', template: '<ul id="image-menu-items"></ul>', tooltipText: 'Edit Image', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'insertTable', prefixIcon: 'e-icons e-table', align: 'Left', tooltipText: 'Insert Table' },
            { id: 'table', template: '<ul id="table-menu-items"></ul>', align: 'Left', tooltipText: 'Table Options' },
            { type: 'Separator', align: 'Left' },
            { id: 'horizontalRule', prefixIcon: 'e-icons e-horizontal-line', tooltipText: 'Horizontal Line', align: 'Left' },
            { id: 'blockquote', prefixIcon: 'e-icons e-blockquote', tooltipText: 'Blockquote', align: 'Left' },
            { id: 'callout', template: '<button id="callout-dropdown" type="button"></button>', tooltipText: 'Callout', align: 'Left' },
            { id: 'codeBlock', prefixIcon: 'e-icons e-preformat-code', tooltipText: 'Code Block', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'collapsible', template: '<button id="collapsible-heading-dropdown" type="button"></button>', tooltipText: 'Collapsible Heading', align: 'Left' },
            { type: 'Separator', align: 'Left' },
            { id: 'clearFormat', prefixIcon: 'e-icons e-clear-format', tooltipText: 'Clear Format', align: 'Left' },
            { id: 'export', template: '<ul id="export-menu-items"></ul>', align: 'Left', tooltipText: 'Export' }
        ];
        var toolbar = new ej2_navigations_1.Toolbar({
            items: toolbarItems,
            width: '100%',
            overflowMode: 'MultiRow',
            clicked: function (args) {
                switch (args.item.id) {
                    case 'undo':
                        headlessEditor.commands.undo();
                        break;
                    case 'redo':
                        headlessEditor.commands.redo();
                        break;
                    case 'bold':
                        if (headlessEditor.can().toggleBold()) {
                            headlessEditor.commands.toggleBold();
                        }
                        break;
                    case 'italic':
                        if (headlessEditor.can().toggleItalic()) {
                            headlessEditor.commands.toggleItalic();
                        }
                        break;
                    case 'underline':
                        headlessEditor.commands.toggleUnderline();
                        break;
                    case 'strikethrough':
                        headlessEditor.commands.toggleStrikethrough();
                        break;
                    case 'inlineCode':
                        headlessEditor.commands.toggleCodeMark();
                        break;
                    case 'superscript':
                        headlessEditor.commands.toggleSuperscript();
                        break;
                    case 'subscript':
                        headlessEditor.commands.toggleSubscript();
                        break;
                    case 'uppercase':
                        headlessEditor.commands.toUpperCase();
                        break;
                    case 'lowercase':
                        headlessEditor.commands.toLowerCase();
                        break;
                    case 'taskList':
                        headlessEditor.commands.toggleTaskList();
                        break;
                    case 'indent':
                        if (headlessEditor.can().indent()) {
                            headlessEditor.commands.indent();
                        }
                        break;
                    case 'outdent':
                        if (headlessEditor.can().outdent()) {
                            headlessEditor.commands.outdent();
                        }
                        break;
                    case 'blockquote':
                        headlessEditor.commands.toggleBlockQuote();
                        break;
                    case 'codeBlock':
                        headlessEditor.commands.toggleCodeBlock();
                        break;
                    case 'clearFormat':
                        headlessEditor.commands.clearFormatting();
                        break;
                    case 'unlink':
                        headlessEditor.commands.unsetLink();
                        break;
                    case 'link':
                        openLinkDialog();
                        break;
                    case 'horizontalRule':
                        headlessEditor.commands.setHorizontalRule();
                        break;
                    case 'insertTable':
                        headlessEditor.commands.insertTable({
                            rows: 2,
                            columns: 3
                        });
                        break;
                    case 'insertImage':
                        imageInsertDialog === null || imageInsertDialog === void 0 ? void 0 : imageInsertDialog.show();
                        break;
                    case 'paragraph':
                    case 'fontFamily':
                    case 'fontSize':
                    case 'fontColor':
                    case 'backgroundColor':
                    case 'align':
                    case 'callout':
                    case 'image':
                    case 'table':
                    case 'export':
                        break;
                }
                if (args.item.id != 'undo' && args.item.id != 'redo')
                    refresh();
            }
        });
        toolbar.appendTo('#toolbar');
        new ej2_popups_1.Tooltip({ target: '.e-toolbar-item', position: 'BottomCenter', showTipPointer: true }).appendTo('#toolbar');
        var tableMenu = null;
        var imageMenu = null;
        var bulletListTypeItems = [
            { id: 'bullet-list-disc', text: 'Disc', value: 'disc' },
            { id: 'bullet-list-circle', text: 'Circle', value: 'circle' },
            { id: 'bullet-list-square', text: 'Square', value: 'square' }
        ];
        var orderedListTypeItems = [
            { id: 'ordered-list-decimal', text: 'Decimal', value: 'decimal' },
            { id: 'ordered-list-lower-alpha', text: 'Lower Alpha', value: 'lower-alpha' },
            { id: 'ordered-list-upper-alpha', text: 'Upper Alpha', value: 'upper-alpha' },
            { id: 'ordered-list-lower-roman', text: 'Lower Roman', value: 'lower-roman' },
            { id: 'ordered-list-upper-roman', text: 'Upper Roman', value: 'upper-roman' },
            { id: 'ordered-list-lower-greek', text: 'Lower Greek', value: 'lower-greek' }
        ];
        var bulletListSplit = new ej2_splitbuttons_1.SplitButton({
            iconCss: 'e-icons e-list-unordered',
            items: bulletListTypeItems.map(function (item) { return ({ id: item.id, text: item.text }); }),
            click: function () {
                if (headlessEditor.can().toggleBulletList()) {
                    headlessEditor.commands.toggleBulletList();
                }
                refresh();
            },
            select: function (args) {
                var _a, _b;
                var id = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
                var value = (_b = bulletListTypeItems.find(function (i) { return i.id === id; })) === null || _b === void 0 ? void 0 : _b.value;
                if (value) {
                    headlessEditor.commands.setBulletListType({ listStyleType: value });
                }
                refresh();
            }
        }, '#bullet-list-split-btn');
        var orderedListSplit = new ej2_splitbuttons_1.SplitButton({
            iconCss: 'e-icons e-list-ordered',
            items: orderedListTypeItems.map(function (item) { return ({ id: item.id, text: item.text }); }),
            click: function () {
                if (headlessEditor.can().toggleOrderedList()) {
                    headlessEditor.commands.toggleOrderedList();
                }
                refresh();
            },
            select: function (args) {
                var _a, _b;
                var id = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
                var value = (_b = orderedListTypeItems.find(function (i) { return i.id === id; })) === null || _b === void 0 ? void 0 : _b.value;
                if (value) {
                    headlessEditor.commands.setOrderedListType({ listStyleType: value });
                }
                refresh();
            }
        }, '#ordered-list-split-btn');
        function refresh() {
            var _a, _b, _c;
            if (!headlessEditor) {
                return;
            }
            var activeMarks = headlessEditor.getActiveMarks();
            var markButtonMap = {
                'bold': 'bold',
                'italic': 'italic',
                'underline': 'underline',
                'strikethrough': 'strikethrough',
                'inlineCode': 'code',
                'link': 'link',
                'superscript': 'superscript',
                'subscript': 'subscript'
            };
            var blockButtonMap = {
                'blockquote': 'blockquote',
                'callout': 'callout',
                'collapsible': 'collapsible',
                'codeBlock': 'codeBlock'
            };
            var updateButtonState = function (itemId, isActive) {
                var btn = document.querySelector(".e-toolbar button[id=\"".concat(itemId, "\"]"));
                if (!btn) {
                    return;
                }
                var toolbarItem = btn.closest('.e-toolbar-item');
                if (!toolbarItem) {
                    return;
                }
                toolbarItem.classList.toggle('e-active', isActive);
            };
            for (var _i = 0, _d = Object.keys(markButtonMap); _i < _d.length; _i++) {
                var itemId = _d[_i];
                var markName = markButtonMap[itemId];
                var isActive = activeMarks.has(markName);
                updateButtonState(itemId, isActive);
            }
            if (toolbar && toolbar.items && headlessEditor) {
                var cmds = headlessEditor.can();
                var setToolbarItemEnabled = function (element, enabled) {
                    var toolbarItem = element === null || element === void 0 ? void 0 : element.closest('.e-toolbar-item');
                    if (toolbarItem) {
                        toolbar.enableItems(toolbarItem, enabled);
                    }
                };
                if (cmds) {
                    var indentEl = document.querySelector('.e-toolbar #indent');
                    if (indentEl) {
                        toolbar.enableItems(indentEl, cmds.indent());
                    }
                    var outdentButton = document.querySelector('.e-toolbar button[id="outdent"]');
                    setToolbarItemEnabled(outdentButton, !!cmds.outdent());
                }
                var hasLinkMark = activeMarks.has('link');
                var unlinkEl = document.querySelector('.e-toolbar #unlink');
                if (unlinkEl) {
                    toolbar.enableItems(unlinkEl, hasLinkMark);
                }
                var inTable = !!(cmds && cmds.insertRowBefore && cmds.insertRowBefore());
                var tableHost = document.getElementById('table-menu-items');
                setToolbarItemEnabled(tableHost, inTable);
                var img = (_b = (_a = headlessEditor.getSelectedImage) === null || _a === void 0 ? void 0 : _a.call(headlessEditor)) !== null && _b !== void 0 ? _b : (_c = headlessEditor.getSelectedNode) === null || _c === void 0 ? void 0 : _c.call(headlessEditor);
                var isImage = !!(img && img.node && img.node.type === 'image');
                var imageHost = document.getElementById('image-menu-items');
                setToolbarItemEnabled(imageHost, isImage);
            }
        }
        var formatDropdown = new ej2_splitbuttons_1.DropDownButton({
            content: 'Formats',
            items: [
                { id: 'format-paragraph', text: 'Paragraph' },
                { id: 'format-h1', text: 'Heading 1' },
                { id: 'format-h2', text: 'Heading 2' },
                { id: 'format-h3', text: 'Heading 3' },
                { id: 'format-h4', text: 'Heading 4' },
            ],
            select: function (args) {
                switch (args.item.id) {
                    case 'format-paragraph':
                        headlessEditor.commands.setParagraph();
                        break;
                    default: {
                        var level = Number(args.item.id.replace('format-h', ''));
                        headlessEditor.commands.setHeading({ level: level });
                        break;
                    }
                }
                refresh();
            }
        });
        formatDropdown.appendTo('#format-dropdown');
        var fontFamilyItems = [
            { id: 'font-family-default', text: 'Font Family', value: '' },
            { id: 'font-family-arial', text: 'Arial', value: 'Arial, sans-serif' },
            { id: 'font-family-calibri', text: 'Calibri', value: 'Calibri, sans-serif' },
            { id: 'font-family-georgia', text: 'Georgia', value: 'Georgia, serif' },
            { id: 'font-family-courier-new', text: 'Courier New', value: 'Courier New, monospace' },
            { id: 'font-family-times-new-roman', text: 'Times New Roman', value: 'Times New Roman, serif' },
            { id: 'font-family-verdana', text: 'Verdana', value: 'Verdana, sans-serif' }
        ];
        var fontSizeItems = [
            { id: 'font-size-default', text: 'Font Size', value: '' },
            { id: 'font-size-10', text: '10', value: '10px' },
            { id: 'font-size-12', text: '12', value: '12px' },
            { id: 'font-size-14', text: '14', value: '14px' },
            { id: 'font-size-16', text: '16', value: '16px' },
            { id: 'font-size-18', text: '18', value: '18px' },
            { id: 'font-size-24', text: '24', value: '24px' },
            { id: 'font-size-32', text: '32', value: '32px' },
            { id: 'font-size-48', text: '48', value: '48px' }
        ];
        var fontFamilyDropdown = new ej2_splitbuttons_1.DropDownButton({
            content: 'Font Family',
            items: fontFamilyItems,
            select: function (args) {
                var _a;
                if (((_a = args.item) === null || _a === void 0 ? void 0 : _a.id) === 'font-family-default') {
                    headlessEditor.commands.unsetFontFamily();
                }
                else {
                    headlessEditor.commands.setFontFamily({ family: args.item.value });
                }
                refresh();
            }
        });
        fontFamilyDropdown.appendTo('#font-family-select');
        var fontSizeDropdown = new ej2_splitbuttons_1.DropDownButton({
            content: 'Font Size',
            items: fontSizeItems,
            select: function (args) {
                var _a;
                if (((_a = args.item) === null || _a === void 0 ? void 0 : _a.id) === 'font-size-default') {
                    headlessEditor.commands.unsetFontSize();
                }
                else {
                    headlessEditor.commands.setFontSize({ size: args.item.value });
                }
                refresh();
            }
        });
        fontSizeDropdown.appendTo('#font-size-select');
        var collapsibleHeadingDropdown = new ej2_splitbuttons_1.DropDownButton({
            content: 'Collapsible',
            items: [
                { id: 'collapsible-paragraph', text: 'Collapsible Paragraph', iconCss: 'e-icons e-paragraph' },
                { id: 'collapsible-h1', text: 'Collapsible Heading 1', iconCss: 'e-icons e-collapsible-heading-1' },
                { id: 'collapsible-h2', text: 'Collapsible Heading 2', iconCss: 'e-icons e-collapsible-heading-2' },
                { id: 'collapsible-h3', text: 'Collapsible Heading 3', iconCss: 'e-icons e-collapsible-heading-3' },
                { id: 'collapsible-h4', text: 'Collapsible Heading 4', iconCss: 'e-icons e-collapsible-heading-4' }
            ],
            select: function (args) {
                var level = Number(args.item.id.replace('collapsible-h', ''));
                headlessEditor.commands.toggleCollapsible({ triggerType: 'heading', level: level });
                refresh();
            }
        });
        collapsibleHeadingDropdown.appendTo('#collapsible-heading-dropdown');
        var calloutDropdown = new ej2_splitbuttons_1.DropDownButton({
            content: '',
            iconCss: 'e-icons e-callout',
            items: [
                { id: 'info', text: 'Info', iconCss: 'e-icons e-objects' },
                { id: 'warning', text: 'Warning', iconCss: 'e-icons e-warning' },
                { id: 'error', text: 'Error', iconCss: 'e-icons e-circle-close' },
                { id: 'success', text: 'Success', iconCss: 'e-icons e-circle-check' },
                { id: 'note', text: 'Note', iconCss: 'e-icons e-notes' }
            ],
            select: function (args) {
                headlessEditor.commands.toggleCallout({
                    variant: args.item.id
                });
                refresh();
            }
        });
        calloutDropdown.appendTo('#callout-dropdown');
        var editorPaletteColors = [
            'transparent',
            '#d9d9d9',
            '#dc2626',
            '#b45309',
            '#8a6d00',
            '#4c2496',
            '#365c0b',
            '#216b3a',
            '#205f57',
            '#21636b',
            '#1f6074',
            '#315b8c',
            '#37599c',
            '#384b8f',
            '#55358f',
            '#6d2d8c',
            '#92266d',
            '#a62c42',
            '#9e3232',
            '#70491f',
            '#6d5728',
            '#4f5b20',
            '#455568',
            '#505356',
            '#303b52'
        ];
        var createEditorColorPicker = function (element, value, onColorChange) {
            var colorPicker = new ej2_inputs_1.ColorPicker({
                value: value,
                mode: 'Palette',
                showButtons: true,
                columns: 5,
                presetColors: {
                    EditorPalette: editorPaletteColors
                },
                beforeTileRender: function (args) {
                    var tile = args.element;
                    tile.style.width = '28px';
                    tile.style.height = '28px';
                    tile.style.margin = '4px';
                    tile.style.borderRadius = '50%';
                    tile.style.overflow = 'hidden';
                    tile.style.boxSizing = 'border-box';
                },
                change: function (args) {
                    if (args.value !== undefined && args.value !== null) {
                        onColorChange(args.value);
                        refresh();
                    }
                }
            });
            colorPicker.appendTo(element);
            return colorPicker;
        };
        var fontColorPicker = createEditorColorPicker('#font-color-picker', '#dc2626', function (color) {
            headlessEditor.commands.setColor({ color: color });
        });
        var backgroundColorPicker = createEditorColorPicker('#background-color-picker', '#ffff00', function (color) {
            headlessEditor.commands.setHighlight({ color: color });
        });
        var alignmentDropdown = new ej2_splitbuttons_1.DropDownButton({
            iconCss: 'e-icons e-align-left',
            items: [
                { id: 'left', text: 'Align Left', iconCss: 'e-icons e-align-left' },
                { id: 'center', text: 'Align Center', iconCss: 'e-icons e-align-center' },
                { id: 'right', text: 'Align Right', iconCss: 'e-icons e-align-right' },
                { id: 'justify', text: 'Justify', iconCss: 'e-icons e-justify' }
            ],
            select: function (args) {
                var align = args.item.id;
                headlessEditor.commands.setTextAlign({ align: align });
                refresh();
            }
        });
        alignmentDropdown.appendTo('#alignment-dropdown');
        var cellColorPalette = [
            { name: 'None', value: '' },
            { name: 'Gray', value: '#9e9e9e' },
            { name: 'Pink', value: '#ec407a' },
            { name: 'Red', value: '#f44336' },
            { name: 'Orange', value: '#ff9800' },
            { name: 'Yellow', value: '#ffeb3b' },
            { name: 'Green', value: '#4caf50' },
            { name: 'Blue Green', value: '#26a69a' },
            { name: 'Blue', value: '#2196f3' },
            { name: 'Purple', value: '#9c27b0' }
        ];
        var cellColorValueBySlug = cellColorPalette.reduce(function (map, c) {
            var slug = c.value ? c.name.replace(/\s+/g, '-').toLowerCase() : 'none';
            map[slug] = c.value;
            return map;
        }, {});
        var buildColorSubmenu = function (attribute) { return cellColorPalette.map(function (c) {
            var slug = c.value ? c.name.replace(/\s+/g, '-').toLowerCase() : 'none';
            return {
                id: "cell-color-".concat(attribute, "-").concat(slug),
                text: c.name,
                iconCss: c.value ? "e-cell-color-swatch e-cell-color-swatch-".concat(slug) : 'e-icons e-close'
            };
        }); };
        var tableMenuItems = [
            {
                iconCss: 'e-icons e-table-edit',
                items: [
                    {
                        text: 'Rows',
                        iconCss: 'e-icons e-insert-row-before',
                        items: [
                            {
                                text: 'Insert Row Before',
                                id: 'table-row-before',
                                iconCss: 'e-icons e-insert-row-before'
                            },
                            {
                                text: 'Insert Row After',
                                id: 'table-row-after',
                                iconCss: 'e-icons e-insert-row-after'
                            },
                            {
                                text: 'Delete Row',
                                id: 'table-row-delete',
                                iconCss: 'e-icons e-delete-row'
                            }
                        ]
                    },
                    {
                        text: 'Columns',
                        iconCss: 'e-icons e-insert-left',
                        items: [
                            {
                                text: 'Insert Column Before',
                                id: 'table-col-before',
                                iconCss: 'e-icons e-insert-left'
                            },
                            {
                                text: 'Insert Column After',
                                id: 'table-col-after',
                                iconCss: 'e-icons e-insert-left'
                            },
                            {
                                text: 'Delete Column',
                                id: 'table-col-delete',
                                iconCss: 'e-icons e-delete-column'
                            }
                        ]
                    },
                    {
                        text: 'Headers',
                        iconCss: 'e-icons e-table-header',
                        items: [
                            {
                                text: 'Toggle Header Row',
                                id: 'table-header-row',
                                iconCss: 'e-icons e-table-header'
                            },
                            {
                                text: 'Toggle Header Column',
                                id: 'table-header-col',
                                iconCss: 'e-icons e-columns'
                            }
                        ]
                    },
                    {
                        text: 'Cell Alignment',
                        iconCss: 'e-icons e-align-left',
                        items: [
                            {
                                text: 'Align Left',
                                id: 'cell-align-left',
                                iconCss: 'e-icons e-align-left'
                            },
                            {
                                text: 'Align Center',
                                id: 'cell-align-center',
                                iconCss: 'e-icons e-align-center'
                            },
                            {
                                text: 'Align Right',
                                id: 'cell-align-right',
                                iconCss: 'e-icons e-align-right'
                            }
                        ]
                    },
                    {
                        text: 'Cell Vertical Alignment',
                        iconCss: 'e-icons e-align-top',
                        items: [
                            {
                                text: 'Align Top',
                                id: 'cell-valign-top',
                                iconCss: 'e-icons e-align-top'
                            },
                            {
                                text: 'Align Middle',
                                id: 'cell-valign-middle',
                                iconCss: 'e-icons e-align-middle'
                            },
                            {
                                text: 'Align Bottom',
                                id: 'cell-valign-bottom',
                                iconCss: 'e-icons e-align-bottom'
                            }
                        ]
                    },
                    {
                        text: 'Background Color',
                        iconCss: 'e-icons e-highlight-color',
                        items: buildColorSubmenu('backgroundColor')
                    },
                    {
                        text: 'Text Color',
                        iconCss: 'e-icons e-font-color',
                        items: buildColorSubmenu('color')
                    },
                    {
                        text: 'Border Color',
                        iconCss: 'e-icons e-border-all',
                        items: buildColorSubmenu('borderColor')
                    },
                    {
                        text: 'Delete Table',
                        id: 'table-delete',
                        iconCss: 'e-icons e-trash'
                    }
                ]
            }
        ];
        var tableElement = document.getElementById('table-menu-items');
        var onTableMenuSelect = function (args) {
            var _a, _b;
            var itemId = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
            switch (itemId) {
                case 'table-row-before':
                    headlessEditor.commands.insertRowBefore();
                    break;
                case 'table-row-after':
                    headlessEditor.commands.insertRowAfter();
                    break;
                case 'table-row-delete':
                    headlessEditor.commands.deleteRow();
                    break;
                case 'table-col-before':
                    headlessEditor.commands.insertColumnBefore();
                    break;
                case 'table-col-after':
                    headlessEditor.commands.insertColumnAfter();
                    break;
                case 'table-col-delete':
                    headlessEditor.commands.deleteColumn();
                    break;
                case 'table-header-row':
                    headlessEditor.commands.toggleHeaderRow();
                    break;
                case 'table-header-col':
                    headlessEditor.commands.toggleHeaderColumn();
                    break;
                case 'cell-align-left':
                    headlessEditor.commands.setCellAttribute({
                        attribute: 'align',
                        value: 'left'
                    });
                    break;
                case 'cell-align-center':
                    headlessEditor.commands.setCellAttribute({
                        attribute: 'align',
                        value: 'center'
                    });
                    break;
                case 'cell-align-right':
                    headlessEditor.commands.setCellAttribute({
                        attribute: 'align',
                        value: 'right'
                    });
                    break;
                case 'cell-valign-top':
                    headlessEditor.commands.setCellAttribute({
                        attribute: 'verticalAlign',
                        value: 'top'
                    });
                    break;
                case 'cell-valign-middle':
                    headlessEditor.commands.setCellAttribute({ attribute: 'verticalAlign', value: 'middle' });
                    break;
                case 'cell-valign-bottom':
                    headlessEditor.commands.setCellAttribute({ attribute: 'verticalAlign', value: 'bottom' });
                    break;
                case 'table-delete':
                    headlessEditor.commands.deleteTable();
                    break;
                default: {
                    if (itemId && itemId.startsWith('cell-color-')) {
                        var parts = itemId.split('-');
                        var attribute = parts[2];
                        var slug = parts.slice(3).join('-');
                        var value = (_b = cellColorValueBySlug[slug]) !== null && _b !== void 0 ? _b : '';
                        headlessEditor.commands.setCellAttribute({ attribute: attribute, value: value });
                    }
                    break;
                }
            }
        };
        if (tableElement) {
            tableMenu = new ej2_navigations_1.Menu({
                items: tableMenuItems,
                select: function (args) {
                    onTableMenuSelect(args);
                }
            }, tableElement);
            tableMenu.setProperties({ disabled: true });
        }
        var cellColorStyleSheet = cellColorPalette
            .filter(function (c) { return !!c.value; })
            .map(function (c) { return ".e-cell-color-swatch-".concat(c.name.replace(/\s+/g, '-').toLowerCase(), "::before{background:").concat(c.value, ";}"); })
            .join('');
        if (cellColorStyleSheet) {
            var styleEl = document.createElement('style');
            styleEl.id = 'cell-color-swatch-styles';
            styleEl.textContent = cellColorStyleSheet;
            if (!document.getElementById(styleEl.id)) {
                document.head.appendChild(styleEl);
            }
        }
        var imageMenuItems = [
            {
                iconCss: 'e-icons e-replace',
                items: [
                    {
                        text: 'Align',
                        iconCss: 'e-icons e-align-left',
                        items: [
                            {
                                text: 'Left',
                                id: 'image-align-left',
                                iconCss: 'e-icons e-align-left'
                            },
                            {
                                text: 'Center',
                                id: 'image-align-center',
                                iconCss: 'e-icons e-align-center'
                            },
                            {
                                text: 'Right',
                                id: 'image-align-right',
                                iconCss: 'e-icons e-align-right'
                            }
                        ]
                    },
                    {
                        text: 'Wrap',
                        iconCss: 'e-icons e-left-wrap',
                        items: [
                            {
                                text: 'Float Left',
                                id: 'image-wrap-left',
                                iconCss: 'e-icons e-left-wrap'
                            },
                            {
                                text: 'Float Right',
                                id: 'image-wrap-right',
                                iconCss: 'e-icons e-right-wrap'
                            }
                        ]
                    },
                    {
                        text: 'Remove Image',
                        id: 'image-remove',
                        iconCss: 'e-icons e-trash'
                    }
                ]
            }
        ];
        var imageInsertHost = document.getElementById('image-insert-dialog');
        var imageInsertDialog = null;
        var imageInsertDialogContent = "\n    <div class=\"image-dialog-content\">\n        <div class=\"form-group\">\n            <label>Image URL</label>\n            <input id=\"img-insert-url\" class=\"e-input\" type=\"text\" placeholder=\"Enter image URL\"/>\n        </div>\n        <div class=\"form-group\">\n            <label>Alt Text</label>\n            <input id=\"img-insert-alt\" class=\"e-input\" type=\"text\" placeholder=\"Enter alternative text\"/>\n        </div>\n        <div class=\"form-group\">\n            <label>Browse from Local Device (multiple allowed)</label>\n            <button id=\"img-insert-browse\" type=\"button\" class=\"e-btn e-outline img-file-trigger\">Choose Files...</button>\n            <input id=\"img-insert-file-input\" type=\"file\" accept=\"image/*\" multiple style=\"display:none\"/>\n            <div id=\"img-insert-files-display\" class=\"image-dialog-file-info\"></div>\n        </div>\n    </div>";
        var getImageSaveFormat = function () {
            var _a, _b, _c;
            try {
                var ext = ej2_headless_editor_1.imageExtension;
                var cfg = ext && ext.prototype ? null : ext;
                var saveFormat = (_c = (_b = (_a = cfg === null || cfg === void 0 ? void 0 : cfg.saveFormat) !== null && _a !== void 0 ? _a : cfg === null || cfg === void 0 ? void 0 : cfg.saveformat) !== null && _b !== void 0 ? _b : cfg === null || cfg === void 0 ? void 0 : cfg.defaultSaveFormat) !== null && _c !== void 0 ? _c : cfg === null || cfg === void 0 ? void 0 : cfg.defaultSaveformat;
                if (typeof saveFormat === 'string' && saveFormat.toLowerCase() === 'blob') {
                    return 'blob';
                }
            }
            catch (_e) { }
            return 'base64';
        };
        var readFileAsDataURL = function (file) {
            return new Promise(function (resolve, reject) {
                var reader = new FileReader();
                reader.onload = function () { resolve(reader.result); };
                reader.onerror = function () { reject(reader.error); };
                reader.readAsDataURL(file);
            });
        };
        var resolveImageFileSource = function (file) { return __awaiter(void 0, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (getImageSaveFormat() === 'base64') {
                    return [2, readFileAsDataURL(file)];
                }
                return [2, URL.createObjectURL(file)];
            });
        }); };
        var buildLocalImagePayload = function (file) { return __awaiter(void 0, void 0, void 0, function () {
            var src;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, resolveImageFileSource(file)];
                    case 1:
                        src = _a.sent();
                        return [2, { src: src, alt: '', display: 'block', align: 'none', wrap: 'none' }];
                }
            });
        }); };
        var pickLocalImageFiles = function (fileInput) {
            return fileInput.files ? Array.from(fileInput.files) : [];
        };
        var initImageDialogFileUI = function () {
            var urlInput = document.getElementById('img-insert-url');
            var altInput = document.getElementById('img-insert-alt');
            var fileInput = document.getElementById('img-insert-file-input');
            var browseBtn = document.getElementById('img-insert-browse');
            var filesDisplayEl = document.getElementById('img-insert-files-display');
            if (urlInput) {
                urlInput.value = '';
            }
            if (altInput) {
                altInput.value = '';
            }
            if (fileInput) {
                fileInput.value = '';
            }
            if (filesDisplayEl) {
                filesDisplayEl.textContent = '';
            }
            var updateInsertEnabled = function () { return undefined; };
            var getInsertButton = function () {
                return document.querySelector('#image-insert-dialog .e-primary');
            };
            updateInsertEnabled = function () {
                var _a;
                var hasUrl = ((_a = urlInput === null || urlInput === void 0 ? void 0 : urlInput.value) !== null && _a !== void 0 ? _a : '').trim().length > 0;
                var hasFiles = !!(fileInput && fileInput.files && fileInput.files.length > 0);
                var canInsert = (hasUrl && !hasFiles) || (!hasUrl && hasFiles);
                var insertBtn = getInsertButton();
                if (insertBtn) {
                    insertBtn.disabled = !canInsert;
                }
            };
            if (urlInput) {
                urlInput.oninput = updateInsertEnabled;
            }
            if (fileInput) {
                fileInput.onchange = function () {
                    var files = (fileInput.files ? Array.from(fileInput.files) : []);
                    if (filesDisplayEl) {
                        if (files.length === 1) {
                            filesDisplayEl.textContent = files[0].name;
                        }
                        else if (files.length > 1) {
                            var names = files.map(function (f) { return f.name; }).join(', ');
                            filesDisplayEl.textContent = "".concat(files.length, " files selected: ").concat(names);
                        }
                        else {
                            filesDisplayEl.textContent = '';
                        }
                    }
                    updateInsertEnabled();
                };
            }
            if (browseBtn && fileInput) {
                browseBtn.onclick = function () {
                    fileInput.value = '';
                    fileInput.click();
                    updateInsertEnabled();
                };
            }
            updateInsertEnabled();
        };
        if (imageInsertHost) {
            imageInsertDialog = new ej2_popups_1.Dialog({
                header: 'Insert Image',
                content: imageInsertDialogContent,
                width: '430px',
                isModal: true,
                showCloseIcon: true,
                closeOnEscape: true,
                visible: false,
                position: { X: 'center', Y: 'center' },
                target: document.body,
                open: function () {
                    initImageDialogFileUI();
                },
                buttons: [
                    {
                        click: function () {
                            var _a, _b;
                            var urlInput = document.getElementById('img-insert-url');
                            var altInput = document.getElementById('img-insert-alt');
                            var fileInput = document.getElementById('img-insert-file-input');
                            var alt = (_a = altInput === null || altInput === void 0 ? void 0 : altInput.value.trim()) !== null && _a !== void 0 ? _a : '';
                            var urlSrc = (_b = urlInput === null || urlInput === void 0 ? void 0 : urlInput.value.trim()) !== null && _b !== void 0 ? _b : '';
                            var hasUrl = urlSrc.length > 0;
                            var files = fileInput ? pickLocalImageFiles(fileInput) : [];
                            var hasFiles = files.length > 0;
                            if (!hasUrl && !hasFiles) {
                                return;
                            }
                            if (hasUrl && hasFiles) {
                                return;
                            }
                            if (hasUrl) {
                                headlessEditor.commands.insertImage([
                                    { src: urlSrc, alt: alt, display: 'block', align: 'none', wrap: 'none' }
                                ]);
                                imageInsertDialog.hide();
                                return;
                            }
                            Promise.all(files.map(buildLocalImagePayload)).then(function (payloads) {
                                headlessEditor.commands.insertImage(payloads);
                                imageInsertDialog.hide();
                            });
                        },
                        buttonModel: { content: 'Insert', isPrimary: true }
                    },
                    {
                        click: function () { imageInsertDialog.hide(); },
                        buttonModel: { content: 'Cancel' }
                    }
                ]
            });
            imageInsertDialog.appendTo(imageInsertHost);
        }
        var imageElement = document.getElementById('image-menu-items');
        if (imageElement) {
            imageMenu = new ej2_navigations_1.Menu({
                items: imageMenuItems,
                select: function (args) { onImageMenuSelect(args); }
            }, imageElement);
            imageMenu.setProperties({ disabled: true });
        }
        var onImageMenuSelect = function (args) {
            var _a;
            var itemId = (_a = args.item) === null || _a === void 0 ? void 0 : _a.id;
            switch (itemId) {
                case 'image-align-left':
                    headlessEditor.commands.setImageAlign({ align: 'left' });
                    break;
                case 'image-align-center':
                    headlessEditor.commands.setImageAlign({ align: 'center' });
                    break;
                case 'image-align-right':
                    headlessEditor.commands.setImageAlign({ align: 'right' });
                    break;
                case 'image-wrap-left':
                    headlessEditor.commands.setImageWrap({ wrap: 'left' });
                    break;
                case 'image-wrap-right':
                    headlessEditor.commands.setImageWrap({ wrap: 'right' });
                    break;
                case 'image-remove':
                    headlessEditor.commands.removeImage();
                    break;
            }
        };
        function downloadFile(content, filename, mimeType) {
            var blob = new Blob([content], { type: mimeType });
            var url = URL.createObjectURL(blob);
            var link = document.createElement('a');
            link.href = url;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }
        var exportMenuItems = [
            {
                iconCss: 'e-icons e-export',
                items: [
                    {
                        text: 'Export as HTML',
                        id: 'export-html'
                    },
                    {
                        text: 'Export as Text',
                        id: 'export-text'
                    },
                    {
                        text: 'Export as JSON',
                        id: 'export-json'
                    }
                ]
            }
        ];
        var onExportMenuSelect = function (args) {
            var _a;
            switch ((_a = args.item) === null || _a === void 0 ? void 0 : _a.id) {
                case 'export-html':
                    var html = headlessEditor.getHtml();
                    downloadFile(html, 'document.html', 'text/html');
                    break;
                case 'export-text':
                    var text = headlessEditor.getText();
                    downloadFile(text, 'document.txt', 'text/plain');
                    break;
                case 'export-json':
                    var doc = headlessEditor.getDocument();
                    var json = JSON.stringify(doc, null, 2);
                    downloadFile(json, 'document.json', 'application/json');
                    break;
            }
        };
        var exportElement = document.getElementById('export-menu-items');
        if (exportElement) {
            new ej2_navigations_1.Menu({
                items: exportMenuItems,
                select: function (args) { onExportMenuSelect(args); }
            }, exportElement);
        }
        var linkDialog = null;
        var getHeadlessEditorSelectedText = function () {
            try {
                var fn = headlessEditor.getSelectionText;
                if (typeof fn === 'function') {
                    var result = fn.call(headlessEditor);
                    if (typeof result === 'string') {
                        return result;
                    }
                }
            }
            catch (_e) { }
            return '';
        };
        var openLinkDialog = function () {
            var _a;
            var selectedText = getHeadlessEditorSelectedText().trim();
            var content = "\n        <div class=\"e-link-dialog-content\">\n            <div class=\"e-link-field\">\n                <label for=\"link-text\">Text to display</label>\n                <input id=\"link-text\" class=\"e-input\" type=\"text\" placeholder=\"Enter text\">\n            </div>\n            <div class=\"e-link-field\">\n                <label for=\"link-url\">URL</label>\n                <input id=\"link-url\" class=\"e-input\" type=\"text\" placeholder=\"https://example.com\">\n            </div>\n            <div class=\"e-link-field\">\n                <label for=\"link-title\">Title</label>\n                <input id=\"link-title\" class=\"e-input\" type=\"text\" placeholder=\"Enter title (optional)\">\n            </div>\n        </div>\n    ";
            if (!linkDialog) {
                linkDialog = new ej2_popups_1.Dialog({
                    header: 'Insert Link',
                    content: content,
                    width: '420px',
                    showCloseIcon: true,
                    isModal: true,
                    visible: false,
                    buttons: [
                        {
                            buttonModel: { content: 'Cancel' },
                            click: function () { linkDialog === null || linkDialog === void 0 ? void 0 : linkDialog.hide(); }
                        },
                        {
                            buttonModel: {
                                content: 'Insert',
                                isPrimary: true
                            },
                            click: function () {
                                var _a, _b, _c;
                                var textElement = document.getElementById('link-text');
                                var urlElement = document.getElementById('link-url');
                                var titleElement = document.getElementById('link-title');
                                var text = (_a = textElement === null || textElement === void 0 ? void 0 : textElement.value.trim()) !== null && _a !== void 0 ? _a : '';
                                var url = (_b = urlElement === null || urlElement === void 0 ? void 0 : urlElement.value.trim()) !== null && _b !== void 0 ? _b : '';
                                var title = (_c = titleElement === null || titleElement === void 0 ? void 0 : titleElement.value.trim()) !== null && _c !== void 0 ? _c : '';
                                if (!url) {
                                    return;
                                }
                                headlessEditor.commands.setLink({
                                    href: url,
                                    title: title || undefined,
                                    displayText: text || url
                                });
                                linkDialog === null || linkDialog === void 0 ? void 0 : linkDialog.hide();
                            }
                        }
                    ]
                });
                linkDialog.appendTo('#link-dialog');
                var textInput = document.getElementById('link-text');
                var urlInput_1 = document.getElementById('link-url');
                var updateInsertEnabled = function () {
                    var _a;
                    var urlVal = ((_a = urlInput_1 === null || urlInput_1 === void 0 ? void 0 : urlInput_1.value) !== null && _a !== void 0 ? _a : '').trim();
                    var enabled = urlVal.length > 0;
                    var insertBtn = document.querySelector('#link-dialog .e-primary');
                    if (insertBtn) {
                        insertBtn.disabled = !enabled;
                    }
                };
                if (textInput) {
                    textInput.oninput = updateInsertEnabled;
                }
                if (urlInput_1) {
                    urlInput_1.oninput = updateInsertEnabled;
                }
            }
            var textElement = document.getElementById('link-text');
            var urlElement = document.getElementById('link-url');
            var titleElement = document.getElementById('link-title');
            if (textElement) {
                textElement.value = selectedText;
            }
            if (urlElement) {
                urlElement.value = '';
            }
            if (titleElement) {
                titleElement.value = '';
            }
            var insertBtn = document.querySelector('#link-dialog .e-primary');
            if (insertBtn) {
                var urlVal = ((_a = urlElement === null || urlElement === void 0 ? void 0 : urlElement.value) !== null && _a !== void 0 ? _a : '').trim();
                insertBtn.disabled = urlVal.length === 0;
            }
            linkDialog.show();
        };
        if (container) {
            headlessEditor.mount(container);
            container.addEventListener('mouseup', refresh);
            container.addEventListener('keyup', refresh);
            container.addEventListener('click', refresh);
            headlessEditor.on("selectionChanged", refresh);
            headlessEditor.on("documentChanged", function (payload) {
                var _a;
                if (toolbar && toolbar.items) {
                    var cmds = (_a = headlessEditor === null || headlessEditor === void 0 ? void 0 : headlessEditor.can) === null || _a === void 0 ? void 0 : _a.call(headlessEditor);
                    if (cmds) {
                        var undoItem = toolbar.items.find(function (item) { return item.id === 'undo'; });
                        var redoItem = toolbar.items.find(function (item) { return item.id === 'redo'; });
                        if (undoItem) {
                            undoItem.disabled = !cmds.undo();
                        }
                        if (redoItem) {
                            redoItem.disabled = !cmds.redo();
                        }
                    }
                }
            });
            refresh();
        }
        function createDemoCodeBlockExtension() {
            var DEMO_LANGUAGES = [
                'plaintext',
                'typescript',
                'javascript',
                'html',
                'css',
                'json',
                'markdown',
                'python',
                'java',
                'c',
                'cpp',
                'csharp',
                'go',
                'rust',
                'sql',
                'shell',
                'yaml',
                'xml'
            ];
            return ej2_headless_editor_1.codeBlockExtension.configure({
                defaultLanguage: 'plaintext',
                enableTabIndentation: true,
                exitOnArrowDown: false,
                languageClassPrefix: 'language-',
                addNodeView: function () {
                    var _this = this;
                    return {
                        codeBlock: function (attrs) {
                            var currentLanguage = typeof attrs['language'] === 'string' &&
                                attrs['language'].length > 0
                                ? attrs['language']
                                : 'plaintext';
                            var select = document.createElement('input');
                            select.className = 'e-code-block-language';
                            var button = document.createElement('button');
                            button.type = 'button';
                            button.className = 'e-code-block-copy e-icons';
                            button.setAttribute('aria-label', 'Copy code');
                            button.addEventListener('click', function () { return __awaiter(_this, void 0, void 0, function () {
                                var text, _a;
                                return __generator(this, function (_b) {
                                    switch (_b.label) {
                                        case 0:
                                            text = headlessEditor.getCodeBlockContent();
                                            _b.label = 1;
                                        case 1:
                                            _b.trys.push([1, 3, , 4]);
                                            return [4, navigator.clipboard.writeText(text)];
                                        case 2:
                                            _b.sent();
                                            return [3, 4];
                                        case 3:
                                            _a = _b.sent();
                                            return [3, 4];
                                        case 4: return [2];
                                    }
                                });
                            }); });
                            window.setTimeout(function () {
                                try {
                                    new ej2_dropdowns_1.DropDownList({
                                        dataSource: DEMO_LANGUAGES.map(function (language) { return ({
                                            text: getLanguageDisplayName(language),
                                            value: language
                                        }); }),
                                        fields: {
                                            text: 'text',
                                            value: 'value'
                                        },
                                        value: currentLanguage,
                                        width: '260px',
                                        change: function (args) {
                                            var nextLanguage = typeof (args === null || args === void 0 ? void 0 : args.value) === 'string'
                                                ? args.value
                                                : currentLanguage;
                                            headlessEditor.commands
                                                .setCodeBlockLanguage({
                                                language: nextLanguage
                                            });
                                        }
                                    }).appendTo(select);
                                    new ej2_buttons_1.Button({ cssClass: 'e-icons e-copy e-flat', isPrimary: false }).appendTo(button);
                                }
                                catch (error) {
                                }
                            }, 0);
                            var header = document.createElement('div');
                            header.className = 'e-code-block-header';
                            header.appendChild(select);
                            header.appendChild(button);
                            return {
                                dom: header
                            };
                        }
                    };
                }
            });
            function getLanguageDisplayName(language) {
                var _a;
                var displayNames = {
                    plaintext: 'Plain Text',
                    typescript: 'TypeScript',
                    javascript: 'JavaScript',
                    html: 'HTML',
                    css: 'CSS',
                    json: 'JSON',
                    markdown: 'Markdown',
                    python: 'Python',
                    java: 'Java',
                    c: 'C',
                    cpp: 'C++',
                    csharp: 'C#',
                    go: 'Go',
                    rust: 'Rust',
                    sql: 'SQL',
                    shell: 'Shell',
                    yaml: 'YAML',
                    xml: 'XML'
                };
                return (_a = displayNames[language]) !== null && _a !== void 0 ? _a : language;
            }
        }
    };
});
