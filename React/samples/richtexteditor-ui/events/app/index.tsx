import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { ToolbarItemClickedEventArgs } from '@syncfusion/ej2-richtexteditor-ui/src/richtexteditor-ui/model/toolbar-settings';

import {
    RichTextEditorUIComponent,
    Inject,
    SlashCommand,
    BeforeDialogCloseEventArgs,
    BeforeDialogOpenEventArgs,
    BeforeFileDropEventArgs,
    BeforeFileUploadEventArgs,
    BeforePopupCloseEventArgs,
    BeforePopupOpenEventArgs,
    BlurEventArgs,
    ChangeEventArgs,
    FocusEventArgs,
    SlashCommandItemSelectArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

interface ActionBeginEventArgs {
    action?: string;
    cancel?: boolean;
    [key: string]: unknown;
}

interface ActionCompleteEventArgs {
    action?: string;
    [key: string]: unknown;
}

export class Events extends SampleBase<{}, {}> {
    private rteObj: RichTextEditorUIComponent | null = null;

    private setRteObj = (obj: RichTextEditorUIComponent | null): void => {
        this.rteObj = obj;
    };

    private appendElement = (html: string): void => {
        if (typeof document === 'undefined') { return; }
        const log = document.getElementById('EventLog');
        if (!log) { return; }
        const span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        log.insertBefore(span, log.firstChild);
    };

    private onCreated = (): void => {
        this.appendElement('Rich Text Editor UI <b>create</b> event called<hr>');
    };
    private onDestroyed = (): void => {
        this.appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>');
    };
    private onFocus = (_args: FocusEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>focus</b> event called<hr>');
    };
    private onBlur = (_args: BlurEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>blur</b> event called<hr>');
    };
    private onActionBegin = (args: ActionBeginEventArgs): void => {
        this.appendElement('<b>' + (args.action || '') + '</b> action is called<hr>');
    };
    private onActionComplete = (args: ActionCompleteEventArgs): void => {
        this.appendElement('<b>' + (args.action || '') + '</b> action is completed<hr>');
    };
    private onChange = (_args: ChangeEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>change</b> event called<hr>');
    };
    private onItemClick = (args: ToolbarItemClickedEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + (args.item?.id || '') + ')<hr>');
    };
    private onBeforeDialogOpen = (_args: BeforeDialogOpenEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called <hr>');
    };
    private onBeforeDialogClose = (_args: BeforeDialogCloseEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called <hr>');
    };
    private onBeforePopupOpen = (_args: BeforePopupOpenEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforePopupOpen</b> event called <hr>');
    };
    private onBeforePopupClose = (_args: BeforePopupCloseEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforePopupClose</b> event called <hr>');
    };
    private onBeforeFileUpload = (_args: BeforeFileUploadEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>');
    };
    private onBeforeFileDrop = (_args: BeforeFileDropEventArgs): void => {
        this.appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>');
    };
    private onSlashCommandItemSelect = (_args: SlashCommandItemSelectArgs): void => {
        this.appendElement('Rich Text Editor UI <b>slashCommanditemSelect</b> event called<hr>');
    };

    private onClearClick = (): void => {
        const log = document.getElementById('EventLog');
        if (log) { log.innerHTML = ''; }
    };

    render() {
        return (
            <div className="control-pane">
                <div className="control-section">
                    <div className="col-lg-9">
                        <RichTextEditorUIComponent
                            id="defaultRTE"
                            ref={this.setRteObj}
                            toolbarSettings={{
                                items: [
                                    'Bold', 'Italic', 'Underline', '|',
                                    'FontColor', 'BackgroundColor', '|',
                                    'FontName', 'FontSize', '|',
                                    'Table', 'Image', 'Link', '|',
                                    'Formats', 'Alignment',
                                    'NumberFormatList', 'BulletFormatList', '|',
                                    'Undo', 'Redo'
                                ],
                                itemClicked: this.onItemClick as any
                            }}
                            slashCommandSettings={{ enable: true, itemSelect: this.onSlashCommandItemSelect as any }}
                            created={this.onCreated}
                            destroyed={this.onDestroyed}
                            focus={this.onFocus}
                            blur={this.onBlur}
                            actionBegin={this.onActionBegin as any}
                            actionComplete={this.onActionComplete as any}
                            change={this.onChange}
                            beforeDialogOpen={this.onBeforeDialogOpen}
                            beforeDialogClose={this.onBeforeDialogClose}
                            beforePopupOpen={this.onBeforePopupOpen}
                            beforePopupClose={this.onBeforePopupClose}
                            beforeFileUpload={this.onBeforeFileUpload}
                            beforeFileDrop={this.onBeforeFileDrop}
                        >
                            <Inject services={[SlashCommand]} />
                        </RichTextEditorUIComponent>
                    </div>
                </div>

                <div className="col-lg-3 property-section">
                    <PropertyPane title="Event Trace">
                        <table
                            id="property"
                            title="Event Trace"
                            style={{
                                width: '100%',
                                margin: '10px'
                            }}
                        >
                            <tbody>
                                <tr>
                                    <td>
                                        <div
                                            className="eventarea"
                                            style={{
                                                height: '245px',
                                                overflow: 'auto'
                                            }}
                                        >
                                            <span
                                                className="EventLog"
                                                id="EventLog"
                                                style={{
                                                    wordBreak: 'normal'
                                                }}
                                            ></span>
                                        </div>
                                    </td>
                                </tr>

                                <tr>
                                    <td>
                                        <div className="evtbtn">
                                            <ButtonComponent
                                                id="clear"
                                                cssClass="e-primary"
                                                onClick={this.onClearClick}
                                            >
                                                Clear
                                            </ButtonComponent>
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
root.render(<Events />);