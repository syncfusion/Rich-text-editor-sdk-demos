import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor insert emoticons sample
 */
import { HtmlEditor, Image, Inject, IToolbarItems, Link, NodeSelection, QuickToolbar, RichTextEditorComponent, Toolbar, ToolbarSettingsModel, EmojiPicker, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { updateSampleSection } from './sample-base';

function InsertEmoticons() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let rteObj: RichTextEditorComponent;
    let rteSectionEle: HTMLDivElement = null;
    let rteSectionRef: React.Ref<HTMLDivElement> = (element) => {
        rteSectionEle = element;
    }
    
    // Rich Text Editor items list
    const items: (string | IToolbarItems)[] = ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignments', 'Blockquote', 'OrderedList',
        'UnorderedList', '|', 'CreateLink', 'Image', '|', 'SourceCode', 'EmojiPicker', '|', 'Undo', 'Redo'
    ];

    //Rich Text Editor ToolbarSettings
    const toolbarSettings: ToolbarSettingsModel = {
        items: items
    };

    return (
        <div className='control-pane'>
            <div className='control-section e-rte-custom-tbar-section' id="rteCustomTool">
                <div className='rte-control-section' ref={rteSectionRef} id='rteSection'>
                    <RichTextEditorComponent id="EmotionIconstRTE" ref={(scope) => { rteObj = scope }}
                        toolbarSettings={toolbarSettings}>
                            <div style={{display: 'block' }}><p style={{ marginRight: '10px' }}>An emoji picker in a Rich Text Editor is a tool that allows users to easily add emojis or emoticons to their text. Typically, it is a small window or panel that displays a variety of emojis, arranged in different categories, such as smileys, animals, food, and so on. Users can select the desired emoji by clicking on it or by typing its name in a search bar. </p></div>  
                        <Inject services={[HtmlEditor, Toolbar, Link, Image, QuickToolbar, EmojiPicker, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
                    </RichTextEditorComponent>
                </div>
            </div>
        </div>
    );
}
export default InsertEmoticons;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<InsertEmoticons />);