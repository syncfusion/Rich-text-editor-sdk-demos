import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor File Browser sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RichTextEditorComponent, HtmlEditor, Inject, Toolbar, QuickToolbar, Image, Link, Table, Video, Audio, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { ToolbarSettingsModel, FileManager, FileManagerSettingsModel } from '@syncfusion/ej2-react-richtexteditor';
import { updateSampleSection } from './sample-base';
function FileBrowser() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const hostUrl: string = 'https://services.syncfusion.com/react/production/';
    const toolbarSettings: ToolbarSettingsModel = {
        items: ['FileManager', 'Image']
    }
    const fileManagerSettings: FileManagerSettingsModel = {
        enable: true,
        ajaxSettings: {
            url: hostUrl + 'api/RichTextEditor/FileOperations',
            getImageUrl: hostUrl + 'api/RichTextEditor/GetImage',
            uploadUrl: hostUrl + 'api/RichTextEditor/Upload',
            downloadUrl: hostUrl + 'api/RichTextEditor/Download'
        }
    }
    return (
        <div className='control-pane'>
            <div>
                <div className='control-section' id="rteAPI">
                    <div className='rte-control-section'>
                        <RichTextEditorComponent toolbarSettings={toolbarSettings}
                            fileManagerSettings={fileManagerSettings}>
                            <p>Rich Text Editor allows inserting images from online sources as well as the local computers where you want to insert the image in your content.</p>
                            <p><b>Get started Quick Toolbar to click on the image</b></p>
                            <p>It is possible to add custom style on the selected image inside the RichTextEditor through the quick toolbar.</p>
                            <img id='rteImageID' style={{ width: '300px', height: '300px', transform: 'rotate(0deg)' }} alt="Logo" src="https://ej2.syncfusion.com/react/demos/src/rich-text-editor/images/RTEImage-Feather.png" />
                            <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar, FileManager, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
                        </RichTextEditorComponent>
                    </div>
                </div>
            </div>


        </div>
    );
}
export default FileBrowser;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<FileBrowser />);