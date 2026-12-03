import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from './sample-base';
import { INLINE_EDITING_CONTENT } from '../inline-editing-content';

export class InlineEditing extends SampleBase<{},{}> {
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <RichTextEditorUIComponent
                        value={INLINE_EDITING_CONTENT}
                        placeholder='Type something ...'
                        toolbarSettings={{
                            enable: false
                        }}
                        quickToolbarSettings={{
                            text: [
                                'Undo', 'Redo', '|',
                                'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                'FontColor', 'BackgroundColor', '|',
                                'Formats', 'Alignment', '|',
                                'Table', 'Image', 'Link', '|',
                                'FontName', 'FontSize', '|',
                                'NumberFormatList', 'BulletFormatList', '|',
                                'Subscript', 'Superscript'
                            ]
                        }}
                    />
                </div>


            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<InlineEditing />);