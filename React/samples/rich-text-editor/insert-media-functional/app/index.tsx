import { createRoot } from 'react-dom/client';
/*
* Rich Text Editor Insert Media sample
*/
import * as React from 'react';
import { RichTextEditorComponent, Toolbar, Inject, Image, Table, Link, HtmlEditor, QuickToolbar, ToolbarSettingsModel, Audio, Video, PasteCleanup, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { updateSampleSection } from './sample-base';

// Rich Text Editor items list
function InsertMedia() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let rteObj: RichTextEditorComponent;
    const hostUrl: string = 'https://services.syncfusion.com/react/production/';
    // Rich Text Editor items list
    const items: string[] = ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignments', 'Blockquote', 'OrderedList', 'UnorderedList', '|', 'CreateLink', 'Image', 'Audio', 'Video', '|', 'SourceCode', 'Undo', 'Redo'];
    //Rich Text Editor ToolbarSettings
    const toolbarSettings: ToolbarSettingsModel = {
        items: items
    };
    const insertVideoSettings: any = {
        saveUrl: hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
        path: hostUrl + 'RichTextEditor/'
    }
    const insertAudioSettings: any = {
        saveUrl: hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
        path: hostUrl + 'RichTextEditor/'
    }
    return (
        <div className='control-pane'>
            <div className='control-section' id="insertMediaRTE">
                <div className="content-wrapper">
                    <RichTextEditorComponent id="insertMedia" ref={(richtexteditor) => { rteObj = richtexteditor; }} toolbarSettings={toolbarSettings} insertAudioSettings={insertAudioSettings} insertVideoSettings={insertVideoSettings}>

                        <p>Rich Text Editor allows inserting video and audio from online sources and the local computers where you want to insert a video and audio into your content.</p>
                        <p><b>Get started with Quick Toolbar to click on a video</b></p>
                        <p>Using the quick toolbar, users can replace, align, display, dimension, and delete the selected video.</p>
                        <p><video style={{ width: '30%' }} controls>
                            <source
                                src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Ocean-Waves.mp4"
                                type="video/mp4" />
                        </video></p>
                        <p><b>Get started with Quick Toolbar to click on an audio</b></p>
                        <p>Using the quick toolbar, users can replace, display, and delete the selected audio.</p>
                        <p><audio controls><source src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Audio.wav" type="audio/mp3" /></audio></p>
                        <Inject services={[Link, Image, HtmlEditor, Toolbar, QuickToolbar, Audio, Video, PasteCleanup, Table, ClipBoardCleanup, AutoFormat]} />
                    </RichTextEditorComponent>
                </div>
            </div>
        </div>
    );
}
export default InsertMedia;



const root = createRoot(document.getElementById('sample') as Element);
root.render(<InsertMedia />);