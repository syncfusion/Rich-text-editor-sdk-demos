import { enableRipple } from '@syncfusion/ej2-base';
enableRipple((window as any).ripple);

import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';
import { EDITOR_CONTENT } from './basic-editing-content';


    
    const editor: RichTextEditorUI = new RichTextEditorUI({
        toolbarSettings: {
            items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', '|', 'Quote', 'ClearFormat']
        },
        value: EDITOR_CONTENT,
        placeholder: 'Type something.'
    });
    editor.appendTo('#editor');
