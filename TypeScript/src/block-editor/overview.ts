import { loadCultureFiles } from '../common/culture-loader';

import { BlockEditor } from "@syncfusion/ej2-blockeditor"
import * as data from './data/overview.json';

/**
 * Overview sample
 */
(window as any).default = (): void => {
    loadCultureFiles();
    const blocksFromJson = (data as any)["blockDataOverview"];
    const blockForUser = (data as any)["users"];

    let overviewBlockEditor: BlockEditor = new BlockEditor({
        blocks: blocksFromJson,
        users:blockForUser,
        imageBlockSettings: {
            saveUrl: 'https://ej2services.syncfusion.com/js/hotfix/api/RichTextEditor/SaveFile',
            path: 'https://ej2services.syncfusion.com/js/hotfix/RichTextEditor/'
        },
        inlineToolbarSettings: {
            items: [ 'Transform' ,'Bold', 'Italic', 'Underline', 'Strikethrough', 'Uppercase', 'Lowercase', 'Subscript', 'Superscript', 'InlineCode', 'Link', 'Color', 'Backgroundcolor' ]
        }
    });    
    overviewBlockEditor.appendTo('#block-editor');
};
