import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor Ajax content sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RichTextEditorComponent, HtmlEditor, Inject, Image, Link, Toolbar, QuickToolbar, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { updateSampleSection } from './sample-base';
import { Fetch } from '@syncfusion/ej2-base';

function AjaxContent() {
    React.useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])
    let rteObj: RichTextEditorComponent;
    function rendereComplete(): void {
        let fetch: Fetch = new Fetch('./src/rich-text-editor/ajax-content.html', 'GET');
        fetch.send().then(
            (result: any) => {
                rteObj.value = result;
            });
    }
    return (
        <div className='control-pane'>
            <div className='control-section' id="rteAjax">
                <div className="content-wrapper">
                    <RichTextEditorComponent id="ajaxloadRTE" ref={(richtexteditor) => { rteObj = richtexteditor }}>
                        <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
                    </RichTextEditorComponent>
                </div>
            </div>
        </div>
    );
}
export default AjaxContent;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<AjaxContent />);