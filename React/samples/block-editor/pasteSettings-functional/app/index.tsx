import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { BlockEditorComponent } from '@syncfusion/ej2-react-blockeditor';
import { DropDownListComponent } from '@syncfusion/ej2-react-dropdowns';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { updateSampleSection } from './sample-base';

import * as data from './data/paste-settings.json';

const PasteSettings = () => {
    const blockEditorRef = useRef(null);
    const formatOptionRef = useRef(null);
    const deniedTagsRef = useRef(null);
    

    const [pasteSettings, setPasteSettings] = useState({
        deniedTags: ['script', 'iframe'],
        plainText: false,
        keepFormat: true,
        allowedStyles: []
    });

    const formatData = [
        { Id: 'plainText', Format: 'Plain Text' },
        { Id: 'keepFormat', Format: 'Keep Format' }
    ];

    const fields = { text: 'Format', value: 'Id' };
    const height = '200px';
    const [value, setValue] = useState('keepFormat');

    useEffect(() => {
        updateSampleSection();
    }, []);

    const formatChange = () => {
        if (!blockEditorRef.current) {
            return;
        }
        const newPasteSettings = { ...pasteSettings };
        if (formatOptionRef.current.value === 'plainText') {
            newPasteSettings.plainText = true;
            newPasteSettings.keepFormat = false;
        } else if (formatOptionRef.current.value === 'keepFormat') {
            newPasteSettings.plainText = false;
            newPasteSettings.keepFormat = true;
        }
        setPasteSettings(newPasteSettings);
        blockEditorRef.current.dataBind();
    };

    const deniedTagChange = () => {
        if (!deniedTagsRef.current?.value) return;
        onPasteCleanupSettingsChange(deniedTagsRef.current.value);
    };

    

    const onPasteCleanupSettingsChange = (value) => {
        if (!blockEditorRef.current) {
            return;
        }
        if (value) {
            const arrayValue = value.split(',').map(item => item.trim().replace(/^['"]|['"]$/g, ''));
            const newPasteSettings = { 
                ...pasteSettings, 
                deniedTags: arrayValue.filter(prop => prop !== '')
            };
            setPasteSettings(newPasteSettings);
            blockEditorRef.current.dataBind();
        }
    };

    return (
        <div className='control-pane'>
            <div className="col-lg-8 control-section">
                <div className="blockeditor-paste">
                    <div id='paste-blockeditor'></div>
                    <BlockEditorComponent 
                        ref={blockEditorRef} 
                        id='block-editor' 
                        height="600px"
                        blocks={data["blockDataPaste"]} 
                        pasteCleanupSettings={pasteSettings}
                    />
                </div>
            </div>
            <div className="col-lg-4 property-section">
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
                                                ref={formatOptionRef}
                                                dataSource={formatData} 
                                                change={formatChange}
                                                value={value}
                                                fields={fields}
                                                popupHeight={height}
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
                                                ref={deniedTagsRef}
                                                cssClass="e-input"
                                                placeholder="'img[!href]', 'h1'"
                                                blur={deniedTagChange}
                                            />
                                        </div>
                                    </td>
                                </tr>
                                
                            </tbody>
                        </table>
                    </div>
            </div>


        </div>
    );
};

export default PasteSettings;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PasteSettings />);