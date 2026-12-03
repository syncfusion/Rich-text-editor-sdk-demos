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
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

// ActionBegin and ActionComplete event args are internal to the controller layer
// and not part of the public typings, so we declare them locally.
interface ActionBeginEventArgs {
    action?: string;
    cancel?: boolean;
    [key: string]: unknown;
}

interface ActionCompleteEventArgs {
    action?: string;
    [key: string]: unknown;
}

function Events() {
    const rteRef = React.useRef<RichTextEditorUIComponent | null>(null);

    React.useEffect(() => {
        updateSampleSection();
    }, []);

    const appendElement = (html: string): void => {
        if (typeof document === 'undefined') { return; }
        const log = document.getElementById('EventLog');
        if (!log) { return; }
        const span: HTMLElement = document.createElement('span');
        span.innerHTML = html;
        log.insertBefore(span, log.firstChild);
    };

    const onCreated = (): void => {
        appendElement('Rich Text Editor UI <b>create</b> event called<hr>');
    };
    const onDestroyed = (): void => {
        appendElement('Rich Text Editor UI <b>destroyed</b> event called<hr>');
    };
    const onFocus = (_args: FocusEventArgs): void => {
        appendElement('Rich Text Editor UI <b>focus</b> event called<hr>');
    };
    const onBlur = (_args: BlurEventArgs): void => {
        appendElement('Rich Text Editor UI <b>blur</b> event called<hr>');
    };
    const onActionBegin = (args: ActionBeginEventArgs): void => {
        appendElement('<b>' + (args.action || '') + '</b> action is called<hr>');
    };
    const onActionComplete = (args: ActionCompleteEventArgs): void => {
        appendElement('<b>' + (args.action || '') + '</b> action is completed<hr>');
    };
    const onChange = (_args: ChangeEventArgs): void => {
        appendElement('Rich Text Editor UI <b>change</b> event called<hr>');
    };
    const onItemClick = (args:ToolbarItemClickedEventArgs): void => {
        appendElement('Rich Text Editor UI <b>toolbar click</b> event called (itemId: ' + (args.item?.id || '') + ')<hr>');
    };
    const onBeforeDialogOpen = (_args: BeforeDialogOpenEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeDialogOpen</b> event called <hr>');
    };
    const onBeforeDialogClose = (_args: BeforeDialogCloseEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeDialogClose</b> event called <hr>');
    };
    const onBeforePopupOpen = (_args: BeforePopupOpenEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforePopupOpen</b> event called <hr>');
    };
    const onBeforePopupClose = (_args: BeforePopupCloseEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforePopupClose</b> event called <hr>');
    };
    const onBeforeFileUpload = (_args: BeforeFileUploadEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeFileUpload</b> event called<hr>');
    };
    const onBeforeFileDrop = (_args: BeforeFileDropEventArgs): void => {
        appendElement('Rich Text Editor UI <b>beforeFileDrop</b> event called<hr>');
    };
    const onSlashCommandItemSelect = (_args: SlashCommandItemSelectArgs): void => {
        appendElement('Rich Text Editor UI <b>slashCommanditemSelect</b> event called<hr>');
    };

    const onClearClick = (): void => {
        const log = document.getElementById('EventLog');
        if (log) { log.innerHTML = ''; }
    };

    return (
        <div className="control-pane">
            <div className="control-section">
                <div className="col-lg-9">
                   <RichTextEditorUIComponent
                       id="defaultRTE"
                       ref={rteRef}
                       toolbarSettings={{
                           items: ['Bold', 'Italic', 'Underline', '|', 'FontColor', 'BackgroundColor', '|', 'FontName', 'FontSize', '|', 'Table', 'Image', 'Link', '|', 'Formats', 'Alignment', 'NumberFormatList', 'BulletFormatList', '|', 'Undo', 'Redo'
                           ],
                           itemClicked: onItemClick as any
                       }}
                       slashCommandSettings={{ enable: true, itemSelect: onSlashCommandItemSelect as any }}
                       created={onCreated}
                       destroyed={onDestroyed}
                       focus={onFocus}
                       blur={onBlur}
                       actionBegin={onActionBegin as any}
                       actionComplete={onActionComplete as any}
                       change={onChange}
                       beforeDialogOpen={onBeforeDialogOpen}
                       beforeDialogClose={onBeforeDialogClose}
                       beforePopupOpen={onBeforePopupOpen}
                       beforePopupClose={onBeforePopupClose}
                       beforeFileUpload={onBeforeFileUpload}
                       beforeFileDrop={onBeforeFileDrop}
                   >
                       <Inject services={[SlashCommand]} />
                   </RichTextEditorUIComponent>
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
                                        <div
                                            className="evtbtn"
                                            style={{
                                                paddingBottom: '10px'
                                            }}
                                        >
                                            <ButtonComponent
                                                id="clear"
                                                cssClass="e-primary"
                                                onClick={onClearClick}
                                                style={{ marginTop: '10px' }}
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
        </div>
    );
}

export default Events;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Events />);