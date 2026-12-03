import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor File Browser sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RichTextEditorComponent, HtmlEditor, Inject, Toolbar, QuickToolbar, Image, Link, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { ToolbarSettingsModel, FileManager, FileManagerSettingsModel } from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';

export class FileBrowser extends SampleBase<{}, {}> {
    private hostUrl: string = 'https://services.syncfusion.com/react/production/';

    private toolbarSettings: ToolbarSettingsModel = {
        items: ['FileManager', 'Image']
    }

    private fileManagerSettings: FileManagerSettingsModel = {
        enable: true,
        ajaxSettings: {
            url: this.hostUrl + 'api/RichTextEditor/FileOperations',
            getImageUrl: this.hostUrl + 'api/RichTextEditor/GetImage',
            uploadUrl: this.hostUrl + 'api/RichTextEditor/Upload',
            downloadUrl: this.hostUrl + 'api/RichTextEditor/Download'
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div>
                    <div className='control-section' id="rteAPI">
                        <div className='rte-control-section'>
                            <RichTextEditorComponent toolbarSettings={this.toolbarSettings}
                                fileManagerSettings={this.fileManagerSettings}>
                                    <p>Rich Text Editor allows inserting images from online sources as well as the local computers where you want to insert the image in your content.</p>
                                    <p><b>Get started Quick Toolbar to click on the image</b></p>
                                    <p>It is possible to add custom style on the selected image inside the RichTextEditor through the quick toolbar.</p>
                                    <img id='rteImageID' style={{ width: '300px', height: '300px', transform: 'rotate(0deg)'}} alt="Logo" src="https://ej2.syncfusion.com/react/demos/src/rich-text-editor/images/RTEImage-Feather.png" />
                                <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar, FileManager, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
                            </RichTextEditorComponent>
                        </div>
                    </div>
                </div>


            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<FileBrowser />);