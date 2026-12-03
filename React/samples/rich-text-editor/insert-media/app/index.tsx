import { createRoot } from 'react-dom/client';
/*
* Rich Text Editor Insert Media sample
*/
import * as React from 'react';
import { RichTextEditorComponent, Toolbar, Inject, Image, Table, Link, HtmlEditor, QuickToolbar, ToolbarSettingsModel, Audio, Video, PasteCleanup, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';

// Rich Text Editor items list
export class InsertMedia extends SampleBase<{}, {}> {
    private rteObj: RichTextEditorComponent;
    private hostUrl: string = 'https://services.syncfusion.com/react/production/';
     // Rich Text Editor items list
    private items: string[] = ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignments', 'Blockquote', 'OrderedList', 'UnorderedList', '|', 'CreateLink', 'Image', 'Audio', 'Video', '|', 'SourceCode', 'Undo', 'Redo'];
      //Rich Text Editor ToolbarSettings
    private toolbarSettings: ToolbarSettingsModel = {
        items: this.items
    };
    private insertVideoSettings: any = {
        saveUrl: this.hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: this.hostUrl + 'api/RichTextEditor/DeleteFile',
        path: this.hostUrl + 'RichTextEditor/'
    };
    private insertAudioSettings: any = {
        saveUrl: this.hostUrl + 'api/RichTextEditor/SaveFile',
        removeUrl: this.hostUrl + 'api/RichTextEditor/DeleteFile',
        path: this.hostUrl + 'RichTextEditor/'
    };
    render() {
        return(
            <div className='control-pane'>
                <div className='control-section' id="insertMediaRTE">
                    <div className="content-wrapper">
                        <RichTextEditorComponent id="insertMedia" ref={(richtexteditor) => { this.rteObj = richtexteditor; }} toolbarSettings={this.toolbarSettings} insertAudioSettings={this.insertAudioSettings} insertVideoSettings={this.insertVideoSettings}>
                        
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
                            <Inject services={[Link, Image, HtmlEditor, Toolbar, QuickToolbar, Audio, Video, PasteCleanup, Table, ClipBoardCleanup, AutoFormat]}/>
                        </RichTextEditorComponent>
                    </div>
                </div> 
            </div>    
        ); 
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<InsertMedia />);