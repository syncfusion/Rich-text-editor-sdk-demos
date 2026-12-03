import { createRoot } from 'react-dom/client';
import { RichTextEditorComponent, HtmlEditor, Toolbar, FormatPainter, QuickToolbar, Link, Image, Table, Audio, Video, ToolbarSettingsModel, Inject, PasteCleanup, ClipBoardCleanup, AutoFormat } from "@syncfusion/ej2-react-richtexteditor";
import { TextBoxComponent, FocusOutEventArgs } from "@syncfusion/ej2-react-inputs";
import * as React from 'react';
import { PropertyPane } from './property-pane';
import { updateSampleSection } from './sample-base';

function FormatPainterRTE(){
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    let formatPainterRTE: RichTextEditorComponent;
    const toolbarSettings: ToolbarSettingsModel = {
        items: ['FormatPainter', 'Bold', 'Italic', 'Underline', 'StrikeThrough',
            'SuperScript', 'SubScript', '|', 'FontName', 'FontSize', 'FontColor', 'BackgroundColor', 'LowerCase', 'UpperCase', '|',
            'Formats', 'Alignments', 'Blockquote', 'OrderedList', 'UnorderedList', '|',
            'Outdent', 'Indent', '|', 'CreateLink', 'Image', 'Video', 'Audio', 'CreateTable', '|', 'SourceCode', 'Undo', 'Redo']
    }
    function setAllowedFormats (e: FocusOutEventArgs): void  {
        formatPainterRTE.formatPainterSettings.allowedFormats = e.value;
    }
    function setdeniedFormats (e: FocusOutEventArgs): void  {
        formatPainterRTE.formatPainterSettings.deniedFormats = e.value;
    }
    return (
        <div className='control-pane'>
            <div className='col-lg-8'>
                <div className='control-section' id="rteAPI">
                    <div className='rte-control-section'>
                        <RichTextEditorComponent id="formatPainterRTE" ref={(richtexteditor) => { formatPainterRTE = richtexteditor }}
                            toolbarSettings={toolbarSettings}>
                            <h3>Format Painter in Rich Text Editor</h3><p>The <strong data-start="50" data-end="68">Format Painter</strong> allows you to quickly copy and apply text formatting within the editor, saving time and ensuring consistency.</p><h5>How to Use Format Painter?</h5><ul><li><strong>Select the text</strong> with the formatting you want to copy.</li><li>Click the <strong>Format Painter</strong> button (paintbrush icon) in the toolbar.</li><li>The cursor changes to a <strong>paintbrush</strong> icon.</li><li><strong>Click and drag</strong> over the text where you want to apply the copied format.</li><li>Release the mouse button, and the formatting will be applied.</li></ul><h5>Why Use Format Painter?</h5><ul><li><strong>Saves time</strong> when formatting large documents.</li><li><strong>Ensures consistency</strong> in text styles. </li><li><strong>Easy to use</strong> for writers, editors, and content creators.</li></ul>
                            <Inject services={[HtmlEditor, Toolbar, FormatPainter, QuickToolbar, Image, Link, Table, PasteCleanup, Audio, Video, ClipBoardCleanup, AutoFormat]} />
                        </RichTextEditorComponent>
                    </div>
                </div>
            </div>
            <div className='col-lg-4 property-section' id="rteAPIProperty">
                <PropertyPane title='Properties'>
                    <table id="property" title="Properties" className="pasteStyle" style={{ width: '100%', margin: '10px' }}>
                        <tbody>
                            <tr>
                                <td style={{ padding: '8px', width: '50%' }}>
                                    <div>Allowed Formats</div>
                                    <div style={{ paddingLeft: '10px' }}>
                                        <TextBoxComponent id="allowedFormatInput" cssClass="e-outline" floatLabelType= 'Never'  
                                        placeholder= 'span; strong; em; sup, sub; code;'
                                        blur={setAllowedFormats}>
                                        </TextBoxComponent>
                                    </div>
                                </td>
                            </tr>
                            <tr>
                                <td style={{ padding: '8px', width: '50%' }}>
                                    <div>Denied Formats</div>
                                    <div style={{ paddingLeft: '10px' }}>
                                        <TextBoxComponent id="deniedFormatInput" cssClass="e-outline" floatLabelType= 'Never'  
                                        placeholder= "span(important)[title]{background-color,color};"
                                        blur={setdeniedFormats}>
                                        </TextBoxComponent>                                
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </PropertyPane>
            </div>
        </div>
    )
}

export default FormatPainterRTE;
	
const root = createRoot(document.getElementById('sample') as Element);
root.render(<FormatPainterRTE />);