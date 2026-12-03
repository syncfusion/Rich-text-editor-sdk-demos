import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor image sample
 */
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RichTextEditorComponent, HtmlEditor, Inject, Toolbar, QuickToolbar, Image, Link, IToolbarItems, QuickToolbarSettingsModel, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';
import { NodeSelection } from '@syncfusion/ej2-react-richtexteditor';

import { PropertyPane } from './property-pane';
import { ChangeArgs } from '@syncfusion/ej2-buttons';
import { DropDownListComponent, FieldSettingsModel } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { isNullOrUndefined } from '@syncfusion/ej2-base';
export class ImageSample extends SampleBase<{}, {}> {

    private rteObj: RichTextEditorComponent;
    private formatdrop: DropDownListComponent;
    private readonly: CheckBoxComponent;

    private value: string = "Blob";
    private fields: FieldSettingsModel = { text: "text", value: "value" };
    private formatData: { [key: string]: Object }[] = [
        { text: 'Blob', value: 'Blob' },
        { text: 'Base64', value: 'Base64' }
    ];

    private image: (string | IToolbarItems)[] = ['Replace', 'Align', 'Caption', 'Remove', 'WrapText', 'InsertLink', 'OpenImageLink', '|',
        'EditImageLink', 'RemoveImageLink', 'Display', 'AltText', 'Dimension',
        {
            tooltipText: 'Rotate Left',
            template: '<button class="e-tbar-btn e-btn" id="roatateLeft"><span class="e-btn-icon e-icons e-rotate-left"></span>'
        },
        {
            tooltipText: 'Rotate Right',
            template: '<button class="e-tbar-btn e-btn" id="roatateRight"><span class="e-btn-icon e-icons e-rotate-right"></span>'
        }];

    private quickToolbarSettings: QuickToolbarSettingsModel = {
        image: this.image
    }

    public onToolbarClick(e: any): void {
        let nodeObj: NodeSelection = new NodeSelection();
        let range: Range = nodeObj.getRange(this.rteObj.contentModule.getDocument());
        let imgEle: HTMLElement = nodeObj.getNodeCollection(range)[0] as HTMLElement;
        if (!isNullOrUndefined(e.item)) {
            if (e.item.tooltipText === 'Rotate Right') {
                let transform: number = (imgEle.style.transform === '') ? 0 :
                    parseInt(imgEle.style.transform.split('(')[1].split(')')[0], 10);
                imgEle.style.transform = 'rotate(' + (transform + 90) + 'deg)';
                this.rteObj.formatter.saveData();
                this.rteObj.formatter.enableUndo(this.rteObj);
            } else if (e.item.tooltipText === 'Rotate Left') {
                let transform: number = (imgEle.style.transform === '') ? 0 :
                    Math.abs(parseInt(imgEle.style.transform.split('(')[1].split(')')[0], 10));
                imgEle.style.transform = 'rotate(-' + (transform + 90) + 'deg)';
                this.rteObj.formatter.saveData();
                this.rteObj.formatter.enableUndo(this.rteObj);
            }
        }
    }

    private onCheckChange = (args: ChangeArgs): void => {
        this.rteObj.enableAutoUrl = (args as any).checked;
    }

    private ondropChange = (): void => { 
        if (this.formatdrop.value === 'Base64') {
            this.rteObj.insertImageSettings.saveFormat = 'Base64';
          } else {
            this.rteObj.insertImageSettings.saveFormat = 'Blob';
          }
    }

    render() {
        return (

            <div className='control-pane'>
                <div className='col-lg-8'>
                    <div className='control-section' id="rteAPI">
                        <div className='rte-control-section'>
                            <RichTextEditorComponent id="imageRTE" ref={(richtexteditor) => { this.rteObj = richtexteditor }}
                                toolbarClick={this.onToolbarClick.bind(this)} quickToolbarSettings={this.quickToolbarSettings}>
                                    <h2>Insert Image in Rich Text Editor!<br /></h2><p>You can insert and edit images within this editor. Click inside the editor and use the <strong>image tool</strong> to add an image.</p><h5>What You Can Do</h5><ul><li><strong>Insert Images:</strong> Upload images from local storage or provide an image URL.</li><li><strong>Resize &amp; Drag:</strong> Easily adjust image dimensions and reposition them within the content.</li><li><strong>Align Images:</strong> Set images to align <strong>left, center, or right</strong>.</li><li><strong>Caption Support:</strong> Add captions to describe your images.</li><li><strong>Replace &amp; Remove:</strong> Change or delete images as needed.</li></ul><h5>Try It Out!</h5><p><img id="rteImageID" style={{width: '300px', height: '300px',transform: 'rotate(0deg)'}} alt="Editor Features Overview" src="https://cdn.syncfusion.com/ej2/richtexteditor-resources/RTE-Portrait.png" className="e-rte-image e-imginline" /></p>
                                <Inject services={[HtmlEditor, Toolbar, Image, Link, QuickToolbar, PasteCleanup, Table, Video, Audio, ClipBoardCleanup, AutoFormat]} />
                            </RichTextEditorComponent>
                        </div>
                    </div>
                </div>
                <div className='col-lg-4 property-section' id="rteAPIProperty">
                    <PropertyPane title='Properties'>
                        <table id="property" title="Properties" style={{ width: '100%', margin: '10px' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '8px', width: '50%' }}><div>EnableAutoUrl</div></td>
                                    <td style={{ paddingTop: '0px' }}>
                                        <div style={{ paddingLeft: '0px', paddingTop: '0px' }}>
                                            <CheckBoxComponent checked={false}  ref={(scope) => { this.readonly = scope; }} change={ this.onCheckChange.bind(this) } ></CheckBoxComponent>
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                <td style={{ padding: '8px', width: '50%' }}><div>Save Format </div></td>
                                    <td>
                                        <div style={{ paddingLeft: '10px', paddingTop: '0px' }}>
                                        <DropDownListComponent id="formattingOption" dataSource={this.formatData} ref={(dropdownlist) => { this.formatdrop = dropdownlist }} fields={this.fields} change={this.ondropChange.bind(this)} value={this.value} popupHeight="200px" />
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                    </div>


                </div>
                );
            }
        }

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ImageSample />);