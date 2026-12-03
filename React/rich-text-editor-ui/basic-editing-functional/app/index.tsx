import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { updateSampleSection } from './sample-base';
import { EDITOR_CONTENT } from '../basic-editing-content';

function BasicEditing() {
    React.useEffect(() => {
        updateSampleSection();
    }, []);

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <RichTextEditorUIComponent
                    value={EDITOR_CONTENT}
                    placeholder='Type something.'
                    toolbarSettings={{
                        items: [
                            'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|', 'FontColor', 'BackgroundColor',  '|', 'Formats', 'Alignment', '|', 'Link', 'Image', 'Table' , '|', 'NumberedList', 'BulletList', '|', 'Quote', 'ClearFormat'
                        ]
                    }}
                />
            </div>

        </div>
    );
}

export default BasicEditing;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<BasicEditing />);