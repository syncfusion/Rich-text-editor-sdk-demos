import * as React from 'react';
 
import { RichTextEditorSampleOrder } from '../rich-text-editor/config';

import { RichTextEditorUISampleOrder} from '../rich-text-editor-ui/config';
 
import { MarkdownEditorSampleOrder } from '../markdown-editor/config';

import { BlockEditorSampleOrder } from '../block-editor/config';
 
export let samplesList: any = [
    {
        'name': 'Rich Text Editor', 'category': 'File Viewers & Editors', 'order': '04', 'path': 'rich-text-editor', 'samples': RichTextEditorSampleOrder
    },
    {
         'name': 'Modern Rich Text Editor', 'type':'preview', 'category': 'File Viewers & Editors', 'order': '05', 'path': 'rich-text-editor-ui', 'samples': RichTextEditorUISampleOrder   
    },
    {
        'name': 'Block Editor', 'category': 'File Viewers & Editors', 'order': '01', 'path': 'block-editor', 'samples': BlockEditorSampleOrder, 'ftName' :'block-editor', 'type':'update'
    },
    {
        'name': 'Markdown Editor', 'category': 'File Viewers & Editors', 'order': '06', 'path': 'markdown-editor', 'samples': MarkdownEditorSampleOrder
    }
     
];
