import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { BlockEditorComponent } from '@syncfusion/ej2-react-blockeditor';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from './sample-base';

import * as data from './data/paste-settings.json';

export class PasteSettings extends SampleBase<{}, {}> {
    private blockEditorRef = React.createRef<BlockEditorComponent>();
    private formatOptionRef = React.createRef<DropDownListComponent>();
    private deniedTagsRef = React.createRef<TextBoxComponent>();
    

    private pasteSettings = {
        deniedTags: ['script', 'iframe'],
        plainText: false,
        keepFormat: true,
        allowedStyles: []
    };

    private formatData = [
        { Id: 'plainText', Format: 'Plain Text' },
        { Id: 'keepFormat', Format: 'Keep Format' }
    ];

    private fields = { text: 'Format', value: 'Id' };
    private height = '200px';
    private value = 'keepFormat';

    private formatChange = () => {
        if (!this.blockEditorRef.current) {
            return;
        }
        const newPasteSettings = { ...this.pasteSettings };
        if (this.formatOptionRef.current?.value === 'plainText') {
            newPasteSettings.plainText = true;
            newPasteSettings.keepFormat = false;
        } else if (this.formatOptionRef.current?.value === 'keepFormat') {
            newPasteSettings.plainText = false;
            newPasteSettings.keepFormat = true;
        }
        this.pasteSettings = newPasteSettings;
        this.blockEditorRef.current.dataBind();
    };

    private deniedTagChange = () => {
        if (!this.deniedTagsRef.current?.value) return;
        this.onPasteCleanupSettingsChange(this.deniedTagsRef.current.value);
    };

    
    private onPasteCleanupSettingsChange = (value: string) => {
        if (!this.blockEditorRef.current) {
            return;
        }
        if (value) {
            const arrayValue = value.split(',').map(item => item.trim().replace(/^['"]|['"]$/g, ''));
            this.pasteSettings.deniedTags = arrayValue.filter(prop => prop !== '');
            this.blockEditorRef.current.dataBind();
        }
    };

    render() {
        return (
            <div className='control-pane'>
                <div className="col-lg-8 control-section">
                    <div className="blockeditor-paste">
                        <BlockEditorComponent 
                            ref={this.blockEditorRef} 
                            id='block-editor' 
                            height="600px"
                            blocks={data["blockDataPaste"]} 
                            pasteCleanupSettings={this.pasteSettings}
                        />
                    </div>
                </div>
                <div className="col-lg-4 property-section">
                    <div className="property-panel-header">
                        <div id="property" title="Properties" className="property-panel-table">
                            <table id="property" title="Properties">
                                <tbody>
                                    <tr>
                                        <td>
                                            <div>Format Option</div>
                                        </td>
                                        <td>
                                            <div>
                                                <DropDownListComponent 
                                                    id='formatOption' 
                                                    ref={this.formatOptionRef}
                                                    dataSource={this.formatData} 
                                                    change={this.formatChange}
                                                    value={this.value}
                                                    fields={this.fields}
                                                    popupHeight={this.height}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>
                                            <div>Denied Tags</div>
                                        </td>
                                        <td>
                                            <div>
                                                <TextBoxComponent 
                                                    ref={this.deniedTagsRef}
                                                    cssClass="e-input"
                                                    placeholder="'img[!href]', 'h1'"
                                                    blur={this.deniedTagChange}
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                    
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>


            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PasteSettings />);