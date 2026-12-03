import { loadCultureFiles } from '../common/culture-loader';
import { Toolbar, Menu } from '@syncfusion/ej2-navigations';
import { Dialog, Tooltip } from '@syncfusion/ej2-popups';
import { DropDownList } from '@syncfusion/ej2-dropdowns';
import { DropDownButton, SplitButton } from '@syncfusion/ej2-splitbuttons';
import { ColorPicker, PaletteTileEventArgs } from '@syncfusion/ej2-inputs';
import { Button } from '@syncfusion/ej2-buttons';
import {
    HeadlessEditor, boldExtension, italicExtension, underlineExtension, strikethroughExtension, inlineCodeExtension, clearFormattingExtension,
    paragraphExtension, headingExtension, superscriptExtension, subscriptExtension, toUpperCaseExtension, toLowerCaseExtension,
    fontColorExtension, backgroundColorExtension, listExtension, taskListExtension, undoRedoExtension, linkExtension, blockquoteExtension, calloutExtension, collapsibleExtension,
    horizontalRuleExtension, tableExtension, fontSizeExtension, fontFamilyExtension, placeholderExtension, textAlignExtension,
    imageExtension, hardBreakExtension, codeBlockExtension, indentOutdentExtension,
} from '@syncfusion/ej2-headless-editor';
import * as data from './data/overview.json';

(window as any).default = (): void => {
    loadCultureFiles();
    const headlessFromJson = (data as any)["headlessDataOverview"][0];
    const headlessEditor = HeadlessEditor.create({
        enableTabKey: true,
        enableInputRules: true,
        document: headlessFromJson,
        autofocus: 'start',
        extensions: [
            boldExtension, italicExtension, underlineExtension, strikethroughExtension, inlineCodeExtension, clearFormattingExtension,
            paragraphExtension, headingExtension, superscriptExtension, subscriptExtension, toUpperCaseExtension, toLowerCaseExtension,
            fontColorExtension, backgroundColorExtension, listExtension, taskListExtension, undoRedoExtension, linkExtension, blockquoteExtension, calloutExtension, collapsibleExtension,
            horizontalRuleExtension, tableExtension, fontSizeExtension, fontFamilyExtension, placeholderExtension, textAlignExtension,
            imageExtension, hardBreakExtension, createDemoCodeBlockExtension(), indentOutdentExtension
        ] as any
    });
    const container = document.getElementById('headless-editor');
    const toolbarItems = [
        /* History */
        { id: 'undo', prefixIcon: 'e-icons e-undo', disabled: true, tooltipText: 'Undo', align: 'Left' },
        { id: 'redo', prefixIcon: 'e-icons e-redo', disabled: true, tooltipText: 'Redo', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Basic formatting */
        { id: 'bold', prefixIcon: 'e-icons e-bold', tooltipText: 'Bold (Ctrl+B)', align: 'Left' },
        { id: 'italic', prefixIcon: 'e-icons e-italic', tooltipText: 'Italic (Ctrl+I)', align: 'Left' },
        { id: 'underline', prefixIcon: 'e-icons e-underline', tooltipText: 'Underline (Ctrl+U)', align: 'Left' },
        { id: 'strikethrough', prefixIcon: 'e-icons e-strikethrough', tooltipText: 'Strike Through', align: 'Left' },
        { id: 'inlineCode', prefixIcon: 'e-icons e-insert-code', tooltipText: 'Inline Code', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Advanced formatting */
        { id: 'superscript', prefixIcon: 'e-icons e-superscript', tooltipText: 'Superscript', align: 'Left' },
        { id: 'subscript', prefixIcon: 'e-icons e-subscript', tooltipText: 'Subscript', align: 'Left' },
        { id: 'uppercase', prefixIcon: 'e-icons e-upper-case', tooltipText: 'Uppercase', align: 'Left' },
        { id: 'lowercase', prefixIcon: 'e-icons e-lower-case', tooltipText: 'Lowercase', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Style */
        { id: 'paragraph', template: '<button id="format-dropdown" type="button"></button>', tooltipText: 'Formats', align: 'Left' },
        { id: 'fontFamily', template: '<button id="font-family-select" type="button"></button>', tooltipText: 'Font Family', align: 'Left' },
        { id: 'fontSize', template: '<button id="font-size-select" type="button"></button>', tooltipText: 'Font Size', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Colors */
        { id: 'fontColor', template: '<span id="font-color-picker"></span>', tooltipText: 'Font Color', align: 'Left' },
        { id: 'backgroundColor', template: '<span id="background-color-picker"></span>', tooltipText: 'Background Color', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Alignment & Indentation */
        { id: 'align', template: '<button id="alignment-dropdown" type="button"></button>', tooltipText: 'Alignments', align: 'Left' },
        { id: 'indent', prefixIcon: 'e-icons e-increase-indent', tooltipText: 'Indent (Tab)', align: 'Left' },
        { id: 'outdent', prefixIcon: 'e-icons e-decrease-indent', tooltipText: 'Outdent (Shift+Tab)', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Lists */
        { id: 'orderedList', template: '<button id="ordered-list-split-btn" type="button"></button>', tooltipText: 'Numbered List', align: 'Left' },
        { id: 'bulletList', template: '<button id="bullet-list-split-btn" type="button"></button>', tooltipText: 'Bulleted List', align: 'Left' },
        { id: 'taskList', prefixIcon: 'e-icons e-checklist', tooltipText: 'Task List', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Links & Media */
        { id: 'link', prefixIcon: 'e-icons e-link', align: 'Left', tooltipText: 'Link' },
        { id: 'unlink', prefixIcon: 'e-icons e-link-remove', tooltipText: 'Remove Link', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        { id: 'insertImage', prefixIcon: 'e-icons e-image', align: 'Left', tooltipText: 'Insert Image' },
        { id: 'image', template: '<ul id="image-menu-items"></ul>', tooltipText: 'Edit Image', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Tables */
        { id: 'insertTable', prefixIcon: 'e-icons e-table', align: 'Left', tooltipText: 'Insert Table' },
        { id: 'table', template: '<ul id="table-menu-items"></ul>', align: 'Left', tooltipText: 'Table Options' },
        { type: 'Separator', align: 'Left' },
        /* Blocks */
        { id: 'horizontalRule', prefixIcon: 'e-icons e-horizontal-line', tooltipText: 'Horizontal Line', align: 'Left' },
        { id: 'blockquote', prefixIcon: 'e-icons e-blockquote', tooltipText: 'Blockquote', align: 'Left' },
        { id: 'callout', template: '<button id="callout-dropdown" type="button"></button>', tooltipText: 'Callout', align: 'Left' },
        { id: 'codeBlock', prefixIcon: 'e-icons e-preformat-code', tooltipText: 'Code Block', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Special structures */
        { id: 'collapsible', template: '<button id="collapsible-heading-dropdown" type="button"></button>', tooltipText: 'Collapsible Heading', align: 'Left' },
        { type: 'Separator', align: 'Left' },
        /* Cleanup & Export */
        { id: 'clearFormat', prefixIcon: 'e-icons e-clear-format', tooltipText: 'Clear Format', align: 'Left' },
        { id: 'export', template: '<ul id="export-menu-items"></ul>', align: 'Left', tooltipText: 'Export' }
    ] as any;
    //Toolbar
    const toolbar = new Toolbar({
        items: toolbarItems,
        width: '100%',
        overflowMode: 'MultiRow',
        clicked: (args: any): void => {
            switch (args.item.id) {
                case 'undo':
                    headlessEditor.commands.undo();
                    break;
                case 'redo':
                    headlessEditor.commands.redo();
                    break;
                case 'bold':
                    if (headlessEditor.can().toggleBold()) { headlessEditor.commands.toggleBold(); }
                    break;
                case 'italic':
                    if (headlessEditor.can().toggleItalic()) { headlessEditor.commands.toggleItalic(); }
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
                    imageInsertDialog?.show();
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
    new Tooltip({ target: '.e-toolbar-item', position: 'BottomCenter', showTipPointer: true }).appendTo('#toolbar');
    // Menu component instances for image and table controls
    let tableMenu: Menu | null = null;
    let imageMenu: Menu | null = null;

    // Bullet / Ordered List split-buttons
    // Single source of truth arrays for each list type. Used both by the SplitButton
    // dropdown and as the value-id single source of truth.
    const bulletListTypeItems: { id: string; text: string; value: string }[] = [
        { id: 'bullet-list-disc', text: 'Disc', value: 'disc' },
        { id: 'bullet-list-circle', text: 'Circle', value: 'circle' },
        { id: 'bullet-list-square', text: 'Square', value: 'square' }
    ];
    const orderedListTypeItems: { id: string; text: string; value: string }[] = [
        { id: 'ordered-list-decimal', text: 'Decimal', value: 'decimal' },
        { id: 'ordered-list-lower-alpha', text: 'Lower Alpha', value: 'lower-alpha' },
        { id: 'ordered-list-upper-alpha', text: 'Upper Alpha', value: 'upper-alpha' },
        { id: 'ordered-list-lower-roman', text: 'Lower Roman', value: 'lower-roman' },
        { id: 'ordered-list-upper-roman', text: 'Upper Roman', value: 'upper-roman' },
        { id: 'ordered-list-lower-greek', text: 'Lower Greek', value: 'lower-greek' }
    ];
    const bulletListSplit: SplitButton = new SplitButton({
        iconCss: 'e-icons e-list-unordered',
        items: bulletListTypeItems.map((item): { id: string; text: string } => ({ id: item.id, text: item.text })),
        click: (): void => {
            if (headlessEditor.can().toggleBulletList()) {
                headlessEditor.commands.toggleBulletList();
            }
            refresh();
        },
        select: (args: any): void => {
            const id: string = args.item?.id;
            const value: string | undefined = bulletListTypeItems.find((i): boolean => i.id === id)?.value;
            if (value) {
                headlessEditor.commands.setBulletListType({ listStyleType: value });
            }
            refresh();
        }
    }, '#bullet-list-split-btn');

    const orderedListSplit: SplitButton = new SplitButton({
        iconCss: 'e-icons e-list-ordered',
        items: orderedListTypeItems.map((item): { id: string; text: string } => ({ id: item.id, text: item.text })),
        click: (): void => {
            if (headlessEditor.can().toggleOrderedList()) {
                headlessEditor.commands.toggleOrderedList();
            }
            refresh();
        },
        select: (args: any): void => {
            const id: string = args.item?.id;
            const value: string | undefined = orderedListTypeItems.find((i): boolean => i.id === id)?.value;
            if (value) {
                headlessEditor.commands.setOrderedListType({ listStyleType: value });
            }
            refresh();
        }
    }, '#ordered-list-split-btn');

    //REFRESH TOOLBAR STATE
    function refresh(): void {
        if (!headlessEditor) {
            return;
        }
        const activeMarks: Set<string> = headlessEditor.getActiveMarks();
        const markButtonMap: Record<string, string> = {
            'bold': 'bold',
            'italic': 'italic',
            'underline': 'underline',
            'strikethrough': 'strikethrough',
            'inlineCode': 'code',
            'link': 'link',
            'superscript': 'superscript',
            'subscript': 'subscript'
        };
        const blockButtonMap: Record<string, string> = {
            'blockquote': 'blockquote',
            'callout': 'callout',
            'collapsible': 'collapsible',
            'codeBlock': 'codeBlock'
        };
        const updateButtonState: (itemId: string, isActive: boolean) => void =
            (itemId: string, isActive: boolean): void => {
                const btn: Element | null = document.querySelector(`.e-toolbar button[id="${itemId}"]`);
                if (!btn) {
                    return;
                }
                const toolbarItem: HTMLElement | null = btn.closest('.e-toolbar-item') as HTMLElement | null;
                if (!toolbarItem) {
                    return;
                }
                toolbarItem.classList.toggle('e-active', isActive);
            };
        for (const itemId of Object.keys(markButtonMap)) {
            const markName: string = markButtonMap[itemId];
            const isActive: boolean = activeMarks.has(markName);
            updateButtonState(itemId, isActive);
        }
        // Context-gated toolbar items: indent/outdent/unlink
        if (toolbar && toolbar.items && headlessEditor) {
            const cmds: any = headlessEditor.can();
            // Helper: resolve the rendered .e-toolbar-item wrapper for a given inner element
            const setToolbarItemEnabled: (element: Element | null, enabled: boolean) => void =
                (element: Element | null, enabled: boolean): void => {
                    const toolbarItem: HTMLElement | null =
                        element?.closest('.e-toolbar-item') as HTMLElement | null;
                    if (toolbarItem) {
                        toolbar.enableItems(toolbarItem, enabled);
                    }
                };

            if (cmds) {
                // Indent: enabled based on editor capability (uses existing enableItems pattern)
                const indentEl: HTMLElement | null = document.querySelector('.e-toolbar #indent') as HTMLElement | null;
                if (indentEl) { toolbar.enableItems(indentEl, cmds.indent()); }
                // Outdent: enabled based on editor capability (uses helper for .e-toolbar-item)
                const outdentButton: Element | null = document.querySelector('.e-toolbar button[id="outdent"]');
                setToolbarItemEnabled(outdentButton, !!cmds.outdent());
            }
            // Unlink: enabled only when link mark is active (existing working behavior, unchanged)
            const hasLinkMark: boolean = activeMarks.has('link');
            const unlinkEl: HTMLElement | null = document.querySelector('.e-toolbar #unlink') as HTMLElement | null;
            if (unlinkEl) { toolbar.enableItems(unlinkEl, hasLinkMark); }
            // Table (Edit Table): enabled only when cursor/selection is inside a table.
            const inTable: boolean = !!(cmds && cmds.insertRowBefore && cmds.insertRowBefore());
            const tableHost: HTMLElement | null = document.getElementById('table-menu-items') as HTMLElement | null;
            setToolbarItemEnabled(tableHost, inTable);
            // Image (Edit Image): enabled only when an image is selected.
            const img: any = headlessEditor.getSelectedImage?.() ?? headlessEditor.getSelectedNode?.();
            const isImage: boolean = !!(img && img.node && (img.node as any).type === 'image');
            const imageHost: HTMLElement | null = document.getElementById('image-menu-items') as HTMLElement | null;
            setToolbarItemEnabled(imageHost, isImage);
        }
    }
    const formatDropdown = new DropDownButton({
        content: 'Formats',
        items: [
            { id: 'format-paragraph', text: 'Paragraph' },
            { id: 'format-h1', text: 'Heading 1' },
            { id: 'format-h2', text: 'Heading 2' },
            { id: 'format-h3', text: 'Heading 3' },
            { id: 'format-h4', text: 'Heading 4' },
        ],
        select: (args: any): void => {
            switch (args.item.id) {
                case 'format-paragraph':
                    headlessEditor.commands.setParagraph();
                    break;
                default: {
                    const level = Number(args.item.id.replace('format-h', ''));
                    headlessEditor.commands.setHeading({ level });
                    break;
                }
            }
            refresh();
        }
    });
    formatDropdown.appendTo('#format-dropdown');
    // Single source of truth for Font Family and Font Size dropdowns.
    // Each item carries id, text (display), and value (CSS value passed to HeadlessEditor).
    const fontFamilyItems: { id: string; text: string; value: string }[] = [
        { id: 'font-family-default', text: 'Font Family', value: '' },
        { id: 'font-family-arial', text: 'Arial', value: 'Arial, sans-serif' },
        { id: 'font-family-calibri', text: 'Calibri', value: 'Calibri, sans-serif' },
        { id: 'font-family-georgia', text: 'Georgia', value: 'Georgia, serif' },
        { id: 'font-family-courier-new', text: 'Courier New', value: 'Courier New, monospace' },
        { id: 'font-family-times-new-roman', text: 'Times New Roman', value: 'Times New Roman, serif' },
        { id: 'font-family-verdana', text: 'Verdana', value: 'Verdana, sans-serif' }
    ];
    const fontSizeItems: { id: string; text: string; value: string }[] = [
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

    const fontFamilyDropdown: DropDownButton = new DropDownButton({
        content: 'Font Family',
        items: fontFamilyItems,
        select: (args: any): void => {
            if (args.item?.id === 'font-family-default') {
                headlessEditor.commands.unsetFontFamily();
            } else {
                headlessEditor.commands.setFontFamily({ family: args.item.value });
            }
            refresh();
        }
    });
    fontFamilyDropdown.appendTo('#font-family-select');
    const fontSizeDropdown: DropDownButton = new DropDownButton({
        content: 'Font Size',
        items: fontSizeItems,
        select: (args: any): void => {
            if (args.item?.id === 'font-size-default') {
                headlessEditor.commands.unsetFontSize();
            } else {
                headlessEditor.commands.setFontSize({ size: args.item.value });
            }
            refresh();
        }
    });
    fontSizeDropdown.appendTo('#font-size-select');
    const collapsibleHeadingDropdown = new DropDownButton({
        content: 'Collapsible',
        items: [
            { id: 'collapsible-paragraph', text: 'Collapsible Paragraph', iconCss: 'e-icons e-paragraph' },
            { id: 'collapsible-h1', text: 'Collapsible Heading 1', iconCss: 'e-icons e-collapsible-heading-1' },
            { id: 'collapsible-h2', text: 'Collapsible Heading 2', iconCss: 'e-icons e-collapsible-heading-2' },
            { id: 'collapsible-h3', text: 'Collapsible Heading 3', iconCss: 'e-icons e-collapsible-heading-3' },
            { id: 'collapsible-h4', text: 'Collapsible Heading 4', iconCss: 'e-icons e-collapsible-heading-4' }
        ],
        select: (args: any): void => {
            const level: number = Number(args.item.id.replace('collapsible-h', ''));
            headlessEditor.commands.toggleCollapsible({ triggerType: 'heading', level });
            refresh();
        }
    });
    collapsibleHeadingDropdown.appendTo('#collapsible-heading-dropdown');
    const calloutDropdown = new DropDownButton({
        content: '',
        iconCss: 'e-icons e-callout',
        items: [
            { id: 'info', text: 'Info', iconCss: 'e-icons e-objects' },
            { id: 'warning', text: 'Warning', iconCss: 'e-icons e-warning' },
            { id: 'error', text: 'Error', iconCss: 'e-icons e-circle-close' },
            { id: 'success', text: 'Success', iconCss: 'e-icons e-circle-check' },
            { id: 'note', text: 'Note', iconCss: 'e-icons e-notes' }
        ],
        select: (args: any): void => {
            headlessEditor.commands.toggleCallout({
                variant: args.item.id
            });
            refresh();
        }
    });
    calloutDropdown.appendTo('#callout-dropdown');
    //    FONT / BACKGROUND COLOR PICKERS
    const editorPaletteColors: string[] = [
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
    const createEditorColorPicker = (element: string, value: string, onColorChange: (color: string) => void): ColorPicker => {
        const colorPicker: ColorPicker = new ColorPicker({
            value,
            mode: 'Palette',
            showButtons: true,
            columns: 5,
            presetColors: {
                EditorPalette: editorPaletteColors
            },
            beforeTileRender: (args: PaletteTileEventArgs): void => {
                const tile: HTMLElement = args.element;
                tile.style.width = '28px';
                tile.style.height = '28px';
                tile.style.margin = '4px';
                tile.style.borderRadius = '50%';
                tile.style.overflow = 'hidden';
                tile.style.boxSizing = 'border-box';
            },
            change: (args: any): void => {
                if (args.value !== undefined && args.value !== null) {
                    onColorChange(args.value);
                    refresh();
                }
            }
        });
        colorPicker.appendTo(element);
        return colorPicker;
    };
    const fontColorPicker: ColorPicker = createEditorColorPicker(
        '#font-color-picker',
        '#dc2626',
        (color: string): void => {
            headlessEditor.commands.setColor({ color });
        }
    );
    const backgroundColorPicker: ColorPicker = createEditorColorPicker(
        '#background-color-picker',
        '#ffff00',
        (color: string): void => {
            headlessEditor.commands.setHighlight({ color });
        }
    );
    //    ALIGNMENT DROPDOWN
    const alignmentDropdown = new DropDownButton({
        iconCss: 'e-icons e-align-left',
        items: [
            { id: 'left', text: 'Align Left', iconCss: 'e-icons e-align-left' },
            { id: 'center', text: 'Align Center', iconCss: 'e-icons e-align-center' },
            { id: 'right', text: 'Align Right', iconCss: 'e-icons e-align-right' },
            { id: 'justify', text: 'Justify', iconCss: 'e-icons e-justify' }
        ],
        select: (args: any): void => {
            const align = args.item.id;
            headlessEditor.commands.setTextAlign({ align });
            refresh();
        }
    });
    alignmentDropdown.appendTo('#alignment-dropdown');
    const cellColorPalette: Array<{ name: string; value: string }> = [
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
    const cellColorValueBySlug: Record<string, string> = cellColorPalette.reduce(
        (map: Record<string, string>, c: { name: string; value: string }): Record<string, string> => {
            const slug: string = c.value ? c.name.replace(/\s+/g, '-').toLowerCase() : 'none';
            map[slug] = c.value;
            return map;
        },
        {} as Record<string, string>
    );
    const buildColorSubmenu = (attribute: 'backgroundColor' | 'color' | 'borderColor'): any[] => cellColorPalette.map((c): any => {
        const slug: string = c.value ? c.name.replace(/\s+/g, '-').toLowerCase() : 'none';
        return {
            id: `cell-color-${attribute}-${slug}`,
            text: c.name,
            iconCss: c.value ? `e-cell-color-swatch e-cell-color-swatch-${slug}` : 'e-icons e-close'
        };
    });
    const tableMenuItems: any[] = [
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
    //    TABLE OPTIONS MENU  (triggered by the e-table-edit toolbar item)
    const tableElement = document.getElementById('table-menu-items') as HTMLUListElement | null;
    const onTableMenuSelect = (args: any): void => {
        const itemId: string = args.item?.id;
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
                    const parts: string[] = itemId.split('-');
                    // ['cell', 'color', 'backgroundColor', '...slug...']
                    const attribute: string = parts[2];
                    const slug: string = parts.slice(3).join('-');
                    const value: string = cellColorValueBySlug[slug] ?? '';
                    headlessEditor.commands.setCellAttribute({ attribute, value });
                }
                break;
            }
        }
    };
    if (tableElement) {
        tableMenu = new Menu({
            items: tableMenuItems,
            select: (args: any): void => {
                onTableMenuSelect(args);
            }
        }, tableElement);
        tableMenu.setProperties({ disabled: true });
    }
    //    CELL COLOR SWATCH STYLES  (inline so the demo is self-contained)
    const cellColorStyleSheet: string = cellColorPalette
        .filter((c): boolean => !!c.value)
        .map((c): string => `.e-cell-color-swatch-${c.name.replace(/\s+/g, '-').toLowerCase()}::before{background:${c.value};}`)
        .join('');
    if (cellColorStyleSheet) {
        const styleEl: HTMLStyleElement = document.createElement('style');
        styleEl.id = 'cell-color-swatch-styles';
        styleEl.textContent = cellColorStyleSheet;
        if (!document.getElementById(styleEl.id)) {
            document.head.appendChild(styleEl);
        }
    }
    //    IMAGE DROPDOWN
    const imageMenuItems: any[] = [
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
    const imageInsertHost: HTMLElement | null = document.getElementById('image-insert-dialog');
    let imageInsertDialog: any = null;
    const imageInsertDialogContent: string = `
    <div class="image-dialog-content">
        <div class="form-group">
            <label>Image URL</label>
            <input id="img-insert-url" class="e-input" type="text" placeholder="Enter image URL"/>
        </div>
        <div class="form-group">
            <label>Alt Text</label>
            <input id="img-insert-alt" class="e-input" type="text" placeholder="Enter alternative text"/>
        </div>
        <div class="form-group">
            <label>Browse from Local Device (multiple allowed)</label>
            <button id="img-insert-browse" type="button" class="e-btn e-outline img-file-trigger">Choose Files...</button>
            <input id="img-insert-file-input" type="file" accept="image/*" multiple style="display:none"/>
            <div id="img-insert-files-display" class="image-dialog-file-info"></div>
        </div>
    </div>`;
    // ---- Local-image ---- reference-style helpers ----
    const getImageSaveFormat: () => 'base64' | 'blob' = (): 'base64' | 'blob' => {
        try {
            // imageExtension is imported at the top of this file.
            const ext: any = (imageExtension as any);
            const cfg: any = ext && ext.prototype ? null : ext;
            const saveFormat: string | undefined =
                cfg?.saveFormat ?? cfg?.saveformat ?? cfg?.defaultSaveFormat ?? cfg?.defaultSaveformat;
            if (typeof saveFormat === 'string' && saveFormat.toLowerCase() === 'blob') {
                return 'blob';
            }
        } catch (_e) { /* fall through */ }
        return 'base64';
    };

    // Read a File as a data: URL using FileReader.readAsDataURL.
    const readFileAsDataURL: (file: File) => Promise<string> =
        (file: File): Promise<string> =>
            new Promise<string>((resolve: (value: string) => void, reject: (reason: unknown) => void): void => {
                const reader: FileReader = new FileReader();
                reader.onload = (): void => { resolve(reader.result as string); };
                reader.onerror = (): void => { reject(reader.error); };
                reader.readAsDataURL(file);
            });
    // Resolve the final image src string for a local file.
    // base64 → FileReader.readAsDataURL ; otherwise → URL.createObjectURL.
    const resolveImageFileSource: (file: File) => Promise<string> =
        async (file: File): Promise<string> => {
            if (getImageSaveFormat() === 'base64') {
                return readFileAsDataURL(file);
            }
            return URL.createObjectURL(file);
        };
    // Build one Insert-Image payload from a local File.
    const buildLocalImagePayload: (file: File) => Promise<{ src: string; alt: string; display: 'block'; align: 'none'; wrap: 'none'; }> = async (file: File):
        Promise<{
            src: string; alt: string; display: 'block';
            align: 'none';
            wrap: 'none';
        }> => {
        const src: string = await resolveImageFileSource(file);
        return { src, alt: '', display: 'block', align: 'none', wrap: 'none' };
    };

    // Resolve the currently-selected local files from the visible native file input.
    // Returns ALL selected files. Returns an empty array on cancel.
    const pickLocalImageFiles: (fileInput: HTMLInputElement) => File[] =
        (fileInput: HTMLInputElement): File[] =>
            fileInput.files ? Array.from(fileInput.files) : [];

    const initImageDialogFileUI = (): void => {
        // Reset URL / alt / file fields when the dialog opens.
        const urlInput: HTMLInputElement | null = document.getElementById('img-insert-url') as HTMLInputElement | null;
        const altInput: HTMLInputElement | null = document.getElementById('img-insert-alt') as HTMLInputElement | null;
        const fileInput: HTMLInputElement | null = document.getElementById('img-insert-file-input') as HTMLInputElement | null;
        const browseBtn: HTMLButtonElement | null = document.getElementById('img-insert-browse') as HTMLButtonElement | null;
        const filesDisplayEl: HTMLElement | null = document.getElementById('img-insert-files-display') as HTMLElement | null;
        if (urlInput) { urlInput.value = ''; }
        if (altInput) { altInput.value = ''; }
        if (fileInput) { fileInput.value = ''; }
        if (filesDisplayEl) { filesDisplayEl.textContent = ''; }
        let updateInsertEnabled: () => void = (): void => undefined;
        // Query the rendered primary (Insert) button in the dialog footer.
        const getInsertButton: () => HTMLButtonElement | null = (): HTMLButtonElement | null =>
            (document.querySelector('#image-insert-dialog .e-primary') as HTMLButtonElement | null);
        updateInsertEnabled = (): void => {
            const hasUrl: boolean = (urlInput?.value ?? '').trim().length > 0;
            const hasFiles: boolean = !!(fileInput && fileInput.files && fileInput.files.length > 0);
            const canInsert: boolean =
                (hasUrl && !hasFiles) || (!hasUrl && hasFiles);
            const insertBtn: HTMLButtonElement | null = getInsertButton();
            if (insertBtn) { insertBtn.disabled = !canInsert; }
        };
        if (urlInput) { urlInput.oninput = updateInsertEnabled; }
        if (fileInput) {
            fileInput.onchange = (): void => {
                // 1) Read selected files.
                // 2) Update the file-name display element.
                // 3) Recompute Insert-button state.
                const files: File[] = (fileInput.files ? Array.from(fileInput.files) : []);
                if (filesDisplayEl) {
                    if (files.length === 1) {
                        filesDisplayEl.textContent = files[0].name;
                    } else if (files.length > 1) {
                        const names: string = files.map((f: File): string => f.name).join(', ');
                        filesDisplayEl.textContent = `${files.length} files selected: ${names}`;
                    } else {
                        filesDisplayEl.textContent = '';
                    }
                }
                updateInsertEnabled();
            };
        }
        if (browseBtn && fileInput) {
            browseBtn.onclick = (): void => {
                // Clear before opening so selecting the same file again still fires `change`.
                fileInput.value = '';
                fileInput.click();
                // After the picker returns (whether files picked or cancelled),
                // recompute the button state. Note: `change` does NOT fire on cancel,
                // so we must refresh here as well.
                updateInsertEnabled();
            };
        }
        updateInsertEnabled();
    };
    if (imageInsertHost) {
        imageInsertDialog = new Dialog({
            header: 'Insert Image',
            content: imageInsertDialogContent,
            width: '430px',
            isModal: true,
            showCloseIcon: true,
            closeOnEscape: true,
            visible: false,
            position: { X: 'center', Y: 'center' },
            target: document.body,
            open: (): void => {
                initImageDialogFileUI();
            },
            buttons: [
                {
                    click: (): void => {
                        const urlInput: HTMLInputElement | null =
                            document.getElementById('img-insert-url') as HTMLInputElement | null;
                        const altInput: HTMLInputElement | null =
                            document.getElementById('img-insert-alt') as HTMLInputElement | null;
                        const fileInput: HTMLInputElement | null =
                            document.getElementById('img-insert-file-input') as HTMLInputElement | null;
                        const alt: string = altInput?.value.trim() ?? '';
                        const urlSrc: string = urlInput?.value.trim() ?? '';
                        const hasUrl: boolean = urlSrc.length > 0;
                        const files: File[] = fileInput ? pickLocalImageFiles(fileInput) : [];
                        const hasFiles: boolean = files.length > 0;
                        if (!hasUrl && !hasFiles) { return; }
                        if (hasUrl && hasFiles) { return; }
                        if (hasUrl) {
                            headlessEditor.commands.insertImage([
                                { src: urlSrc, alt, display: 'block', align: 'none', wrap: 'none' }
                            ]);
                            imageInsertDialog.hide();
                            return;
                        }
                        Promise.all(files.map(buildLocalImagePayload)).then((payloads): void => {
                            headlessEditor.commands.insertImage(payloads);
                            imageInsertDialog.hide();
                        });
                    },
                    buttonModel: { content: 'Insert', isPrimary: true }
                },
                {
                    click: (): void => { imageInsertDialog.hide(); },
                    buttonModel: { content: 'Cancel' }
                }
            ]
        });
        imageInsertDialog.appendTo(imageInsertHost);
    }
    const imageElement: HTMLUListElement | null = document.getElementById('image-menu-items') as HTMLUListElement | null;
    if (imageElement) {
        imageMenu = new Menu({
            items: imageMenuItems,
            select: (args: any): void => { onImageMenuSelect(args); }
        }, imageElement);
        // Disable Edit Image by default (context-sensitive)
        imageMenu.setProperties({ disabled: true });
    }
    const onImageMenuSelect = (args: any): void => {
        const itemId: string = args.item?.id;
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
    function downloadFile(content: string, filename: string, mimeType: string): void {
        const blob: Blob = new Blob([content], { type: mimeType });
        const url: string = URL.createObjectURL(blob);
        const link: HTMLAnchorElement = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
    const exportMenuItems: any[] = [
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
    const onExportMenuSelect = (args: any): void => {
        switch (args.item?.id) {
            case 'export-html':
                const html: string = headlessEditor.getHtml();
                downloadFile(html, 'document.html', 'text/html');
                break;
            case 'export-text':
                const text: string = headlessEditor.getText();
                downloadFile(text, 'document.txt', 'text/plain');
                break;
            case 'export-json':
                const doc: unknown = headlessEditor.getDocument();
                const json: string = JSON.stringify(doc, null, 2);
                downloadFile(json, 'document.json', 'application/json');
                break;
        }
    };
    const exportElement: HTMLUListElement | null = document.getElementById('export-menu-items') as HTMLUListElement | null;
    if (exportElement) {
        new Menu({
            items: exportMenuItems,
            select: (args: any): void => { onExportMenuSelect(args); }
        }, exportElement);
    }
    let linkDialog: Dialog | null = null;
    const getHeadlessEditorSelectedText: () => string = (): string => {
        try {
            const fn: ((...args: unknown[]) => unknown) | undefined =
                (headlessEditor as any).getSelectionText;
            if (typeof fn === 'function') {
                const result: unknown = fn.call(headlessEditor);
                if (typeof result === 'string') { return result; }
            }
        } catch (_e) { /* ignore */ }
        return '';
    };

    const openLinkDialog = (): void => {
        // Capture the editor's selected text BEFORE focus moves to the dialog.
        const selectedText: string = getHeadlessEditorSelectedText().trim();

        const content: string = `
        <div class="e-link-dialog-content">
            <div class="e-link-field">
                <label for="link-text">Text to display</label>
                <input id="link-text" class="e-input" type="text" placeholder="Enter text">
            </div>
            <div class="e-link-field">
                <label for="link-url">URL</label>
                <input id="link-url" class="e-input" type="text" placeholder="https://example.com">
            </div>
            <div class="e-link-field">
                <label for="link-title">Title</label>
                <input id="link-title" class="e-input" type="text" placeholder="Enter title (optional)">
            </div>
        </div>
    `;
        if (!linkDialog) {
            linkDialog = new Dialog({
                header: 'Insert Link',
                content,
                width: '420px',
                showCloseIcon: true,
                isModal: true,
                visible: false,
                buttons: [
                    {
                        buttonModel: { content: 'Cancel' },
                        click: (): void => { linkDialog?.hide(); }
                    },
                    {
                        buttonModel: {
                            content: 'Insert',
                            isPrimary: true
                        },
                        click: (): void => {
                            const textElement: HTMLInputElement | null = document.getElementById('link-text') as HTMLInputElement | null;
                            const urlElement: HTMLInputElement | null = document.getElementById('link-url') as HTMLInputElement | null;
                            const titleElement: HTMLInputElement | null = document.getElementById('link-title') as HTMLInputElement | null;
                            const text: string = textElement?.value.trim() ?? '';
                            const url: string = urlElement?.value.trim() ?? '';
                            const title: string = titleElement?.value.trim() ?? '';
                            if (!url) {
                                return;
                            }
                            headlessEditor.commands.setLink({
                                href: url,
                                title: title || undefined,
                                displayText: text || url
                            });
                            linkDialog?.hide();
                        }
                    }
                ]
            });
            linkDialog.appendTo('#link-dialog');

            // Wire up live validation exactly once. The inner-input DOM persists
            // across dialog opens, and using `oninput = ...` overwrites any prior
            // binding, so this never duplicates listeners.
            const textInput: HTMLInputElement | null = document.getElementById('link-text') as HTMLInputElement | null;
            const urlInput: HTMLInputElement | null = document.getElementById('link-url') as HTMLInputElement | null;
            const updateInsertEnabled: () => void = (): void => {
                const urlVal: string = (urlInput?.value ?? '').trim();
                // Insert is enabled iff the URL is non-empty (whitespace-only counts as empty).
                const enabled: boolean = urlVal.length > 0;
                // Toggle the rendered primary button's disabled property.
                const insertBtn: HTMLButtonElement | null =
                    document.querySelector('#link-dialog .e-primary') as HTMLButtonElement | null;
                if (insertBtn) { insertBtn.disabled = !enabled; }
            };
            if (textInput) { textInput.oninput = updateInsertEnabled; }
            if (urlInput) { urlInput.oninput = updateInsertEnabled; }
        }

        // Reset fields before every show. Pre-fill text from the captured selection,
        // clear URL/title so each Insert Link session starts fresh.
        const textElement: HTMLInputElement | null = document.getElementById('link-text') as HTMLInputElement | null;
        const urlElement: HTMLInputElement | null = document.getElementById('link-url') as HTMLInputElement | null;
        const titleElement: HTMLInputElement | null = document.getElementById('link-title') as HTMLInputElement | null;
        if (textElement) { textElement.value = selectedText; }
        if (urlElement) { urlElement.value = ''; }
        if (titleElement) { titleElement.value = ''; }

        // Apply the initial enabled state for Insert (URL starts empty → disabled).
        const insertBtn: HTMLButtonElement | null =
            document.querySelector('#link-dialog .e-primary') as HTMLButtonElement | null;
        if (insertBtn) {
            const urlVal: string = (urlElement?.value ?? '').trim();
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
        // DOCUMENT_CHANGED: undo/redo are history-driven, so they livein the document-changed callback with its payload. Selection-
        headlessEditor.on(
            "documentChanged",
            (payload: { action: string; affectedNodeIds: any[] }): void => {
                if (toolbar && toolbar.items) {
                    const cmds: any = headlessEditor?.can?.();
                    if (cmds) {
                        const undoItem: any = toolbar.items.find((item: any) => item.id === 'undo');
                        const redoItem: any = toolbar.items.find((item: any) => item.id === 'redo');
                        if (undoItem) { undoItem.disabled = !cmds.undo(); }
                        if (redoItem) { redoItem.disabled = !cmds.redo(); }
                    }
                }
            }
        );
        // Initial refresh to apply context-gated item states (outdent, etc.)
        refresh();
    }
    function createDemoCodeBlockExtension(): typeof codeBlockExtension {
        const DEMO_LANGUAGES: readonly string[] = [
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
        return codeBlockExtension.configure({
            defaultLanguage: 'plaintext',
            enableTabIndentation: true,
            exitOnArrowDown: false,
            languageClassPrefix: 'language-',
            addNodeView: function () {
                return {
                    codeBlock: (attrs: Record<string, unknown>) => {
                        const currentLanguage: string =
                            typeof attrs['language'] === 'string' &&
                                (attrs['language'] as string).length > 0
                                ? (attrs['language'] as string)
                                : 'plaintext';
                        // Language selector host
                        const select: HTMLInputElement = document.createElement('input');
                        select.className = 'e-code-block-language';
                        // Copy button
                        const button: HTMLButtonElement = document.createElement('button');
                        button.type = 'button';
                        button.className = 'e-code-block-copy e-icons';
                        button.setAttribute('aria-label', 'Copy code');
                        button.addEventListener('click', async (): Promise<void> => {
                            const text: string = headlessEditor.getCodeBlockContent();
                            try {
                                await navigator.clipboard.writeText(text);
                            } catch {
                                // Ignore clipboard errors
                            }
                        }
                        );
                        window.setTimeout((): void => {
                            try {
                                new DropDownList({
                                    dataSource: DEMO_LANGUAGES.map(
                                        (language: string) => ({
                                            text: getLanguageDisplayName(language),
                                            value: language
                                        })
                                    ),
                                    fields: {
                                        text: 'text',
                                        value: 'value'
                                    },
                                    value: currentLanguage,
                                    width: '260px',
                                    change: (args: any): void => {
                                        const nextLanguage: string =
                                            typeof args?.value === 'string'
                                                ? args.value
                                                : currentLanguage;
                                        headlessEditor.commands
                                            .setCodeBlockLanguage({
                                                language: nextLanguage
                                            });
                                    }
                                }).appendTo(select);
                                new Button({ cssClass: 'e-icons e-copy e-flat', isPrimary: false }).appendTo(button);
                            } catch (error) {
                            }
                        }, 0);
                        // Header
                        const header = document.createElement('div');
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
        function getLanguageDisplayName(language: string): string {
            const displayNames: Record<string, string> = {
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
            return displayNames[language] ?? language;
        }
    }
};