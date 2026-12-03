import { enableRipple } from '@syncfusion/ej2-base';
enableRipple((window as any).ripple);

import { RichTextEditorUI, SlashCommand} from '@syncfusion/ej2-richtexteditor-ui';

RichTextEditorUI.Inject(SlashCommand);


    
    const formatRTE: RichTextEditorUI = new RichTextEditorUI({
        slashCommandSettings: {
            enable: true,
        },
        placeholder: 'Type "/" and choose format.'
    });
    formatRTE.appendTo('#editor');

