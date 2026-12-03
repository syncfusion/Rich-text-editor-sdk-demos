import { createRoot } from 'react-dom/client';
import * as React from 'react';

import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { CheckBoxComponent, ChangeEventArgs as CheckBoxChangeArgs } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import { TOOLBAR_CONTENT } from '../toolbar-content';

export class ToolbarConfiguration extends SampleBase<{},{}> {
    private rteObj: RichTextEditorUIComponent | null = null;

    private toolbarTypes: { text: string; value: string }[] = [
        { text: 'Expanded', value: 'Expanded' },
        { text: 'MultiRow', value: 'MultiRow' },
        { text: 'Scrollable', value: 'Scrollable' }
    ];

    private toolbarPositions: { text: string; value: string }[] = [
        { text: 'Top', value: 'Top' },
        { text: 'Bottom', value: 'Bottom' }
    ];

    private onToolbarTypeChange(args: ChangeEventArgs): void {
        if (this.rteObj) {
            this.rteObj.toolbarSettings = {
                ...this.rteObj.toolbarSettings,
                type: args.value as any
            };
        }
    }

    private onToolbarPositionChange(args: ChangeEventArgs): void {
        if (this.rteObj) {
            this.rteObj.toolbarSettings = {
                ...this.rteObj.toolbarSettings,
                position: args.value as any
            };
        }
    }

    private onFloatingChange(args: CheckBoxChangeArgs): void {
        if (this.rteObj) {
            this.rteObj.toolbarSettings = {
                ...this.rteObj.toolbarSettings,
                enableFloating: args.checked
            };
        }
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-8 control-section'>
                    <div className='control-wrapper'>
                        <div className='sample-container'>
                            <RichTextEditorUIComponent
                                ref={(scope) => (this.rteObj = scope)}
                                value={TOOLBAR_CONTENT}
                                toolbarSettings={{
                                    items: [
                                        'Undo', 'Redo', '|',
                                        'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                                        'FontColor', 'BackgroundColor', '|',
                                        'Formats', 'Alignment', '|',
                                        'Table', 'Image', 'Link', '|',
                                        'FontName', 'FontSize', '|',
                                        'NumberFormatList', 'BulletFormatList', '|',
                                        'Subscript', 'Superscript', '|',
                                        'ClearFormat'
                                    ],
                                    type: 'Expanded',
                                    position: 'Top'
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className='col-lg-4 property-section'>
                    <PropertyPane title='Toolbar Properties'>
                        <table id='property' title='Properties' style={{ width: '100%', margin: '10px' }}>
                            <tbody>
                                <tr>
                                    <td style={{ padding: '8px', width: '50%' }}>
                                        <div>Toolbar Type</div>
                                    </td>
                                    <td>
                                        <div style={{ paddingLeft: '10px' }}>
                                            <DropDownListComponent
                                                id='toolbarType'
                                                dataSource={this.toolbarTypes}
                                                fields={{ text: 'text', value: 'value' }}
                                                value='Expanded'
                                                popupHeight='200px'
                                                change={this.onToolbarTypeChange.bind(this)}
                                            />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '8px', width: '50%' }}>
                                        <div>Toolbar Position</div>
                                    </td>
                                    <td>
                                        <div style={{ paddingLeft: '10px' }}>
                                            <DropDownListComponent
                                                id='toolbarPosition'
                                                dataSource={this.toolbarPositions}
                                                fields={{ text: 'text', value: 'value' }}
                                                value='Top'
                                                popupHeight='150px'
                                                change={this.onToolbarPositionChange.bind(this)}
                                            />
                                        </div>
                                    </td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '8px', width: '50%' }}>
                                        <div>Enable Floating</div>
                                    </td>
                                    <td>
                                        <div style={{ paddingLeft: '10px' }}>
                                            <CheckBoxComponent
                                                id='enableFloating'
                                                checked={true}
                                                change={this.onFloatingChange.bind(this)}
                                            />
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
root.render(<ToolbarConfiguration />);