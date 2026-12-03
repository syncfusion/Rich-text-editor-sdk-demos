import { createRoot } from 'react-dom/client';
import * as React from 'react';
import {
    RichTextEditorUIComponent,
    Inject,
    SlashCommand
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { updateSampleSection } from './sample-base';
import { FULL_FEATURED_CONTENT } from '../full-featured-editing-content';

function FullFeaturedEditing() {
    React.useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='sample-container'>
                    <RichTextEditorUIComponent
                        value={FULL_FEATURED_CONTENT}
                        placeholder='Type something...'
                        slashCommandSettings={{
                            enable: true
                        }}
                        toolbarSettings={{
                            items: [
                                'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|', 'Link', 'Image', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|', 'Formats', 'Alignment', 'Callout', '|', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|', 'Outdent', 'Indent', '|', 'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'LowerCase', 'UpperCase', '|', 'Superscript', 'Subscript', '|', 'ClearFormat'
                            ]
                        }}
                        quickToolbarSettings={{
                            text: ['Bold', 'Italic', 'Underline', 'Strikethrough', 'BackgroundColor', 'FontColor', '|', 'Formats', '|', 'Link', 'Table', 'Image', 'ClearFormat']
                        }}
                    >
                        <Inject services={[SlashCommand]} />
                    </RichTextEditorUIComponent>
                </div>
            </div>


        </div>
    );
}

export default FullFeaturedEditing;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<FullFeaturedEditing />);