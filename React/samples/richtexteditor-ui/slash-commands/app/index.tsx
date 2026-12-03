import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { RichTextEditorUIComponent, Inject, SlashCommand } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from './sample-base';

export class SlashCommandSample extends SampleBase<{},{}> {
    
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <RichTextEditorUIComponent
                        placeholder='Type "/" and choose format.'
                        slashCommandSettings={{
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
                        }}
                    >
                        <Inject services={[SlashCommand]} />
                    </RichTextEditorUIComponent>
                </div>


            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<SlashCommandSample />);