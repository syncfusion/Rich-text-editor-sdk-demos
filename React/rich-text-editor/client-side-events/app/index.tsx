import { createRoot } from 'react-dom/client';
/**
 * Rich Text Editor events sample
 */
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { addClass, removeClass, Browser } from '@syncfusion/ej2-base';
import { RichTextEditorComponent, HtmlEditor, Table, Inject, Toolbar, Link, Image, QuickToolbar, EmojiPicker, PasteCleanup, Audio, Video, FormatPainter, FileManager, FileManagerSettingsModel, ClipBoardCleanup, AutoFormat } from '@syncfusion/ej2-react-richtexteditor';
import { SampleBase } from './sample-base';
import { ActionBeginEventArgs, ActionCompleteEventArgs, ToolbarSettingsModel } from '@syncfusion/ej2-richtexteditor';
import { PropertyPane } from './property-pane';


export class RTEEvents extends SampleBase<{}, {}> {

    private rteObj: RichTextEditorComponent;
    private clear: ButtonComponent;
    private EventLogEle: HTMLSpanElement;
    private EventLogRef: React.Ref<HTMLSpanElement>;

    constructor(props) {
        super(props);
        this.EventLogRef = element => {
            this.EventLogEle = element;
        };
    }

    // Rich Text Editor items list
    private items: string[] = ['Bold', 'Italic', 'Underline', 'StrikeThrough', 'SuperScript', 'SubScript', '|',
        'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
        'LowerCase', 'UpperCase', '|',
        'Formats', 'Alignments', 'Blockquote', '|', 'NumberFormatList', 'BulletFormatList', '|',
        'Outdent', 'Indent', '|', 'CreateLink', 'Image', 'FileManager', 'Video', 'Audio', 'CreateTable', '|', 'FormatPainter', 'ClearFormat',
        '|', 'EmojiPicker', 'Print', '|',
        'SourceCode', 'FullScreen', '|', 'Undo', 'Redo'];

    //Rich Text Editor ToolbarSettings
    private toolbarSettings: ToolbarSettingsModel = {
        items: this.items
    };
    private fileManagerSettings: FileManagerSettingsModel = {
        enable: true,
        ajaxSettings: {
            url: 'https://services.syncfusion.com/react/production/api/RichTextEditor/FileOperations',
            getImageUrl: 'https://services.syncfusion.com/react/production/api/RichTextEditor/GetImage',
            uploadUrl: 'https://services.syncfusion.com/react/production/api/RichTextEditor/Upload',
            downloadUrl: 'https://services.syncfusion.com/react/production/api/RichTextEditor/Download'
        }
    }
    public ClearClick(): void {
        this.EventLogEle.innerHTML = '';
    }
    private create(): void {
        this.appendElement('Rich Text Editor <b>create</b> event called<hr>');
    }
    private actionBegin(args: ActionBeginEventArgs): void {
        this.appendElement('<b>' + args.requestType + '</b> action is called<hr>');
        this.handleFullScreen(args);
    }
    private actionComplete(args: ActionCompleteEventArgs): void {
        this.appendElement('<b>' + args.requestType + '</b> action is completed<hr>');
        this.actionCompleteHandler();
    }
    private focus(): void {
        this.appendElement('Rich Text Editor <b>focus</b> event called<hr>');
    }
    private blur(): void {
        this.appendElement('Rich Text Editor <b>blur</b> event called<hr>');
    }
    private change(): void {
        this.appendElement('Rich Text Editor <b>change</b> event called<hr>');
    }
    private toolbarClick(): void {
        this.appendElement('Rich Text Editor <b>toolbar click</b> event called<hr>');
    }
    private beforeDialogOpen(): void {
        this.appendElement('Rich Text Editor <b>beforeDialogOpen</b> event called<hr>');
    }

    private dialogOpen(): void {
        this.appendElement('Rich Text Editor <b>dialogOpen</b> event called<hr>');
    }

    private dialogClose(): void {
        this.appendElement('Rich Text Editor <b>dialogClose</b> event called<hr>');
    }

    private beforeQuickToolbarOpen(): void {
        this.appendElement('Rich Text Editor <b>beforeQuickToolbarOpen</b> event called<hr>');
    }

    private quickToolbarOpen(): void {
        this.appendElement('Rich Text Editor <b>quickToolbarOpen</b> event called<hr>');
    }

    private quickToolbarClose(): void {
        this.appendElement('Rich Text Editor <b>quickToolbarClose</b> event called<hr>');
    }

    private imageSelected(): void {
        this.appendElement('Rich Text Editor <b>imageSelected</b> event called<hr>');
    }

    private imageUploading(): void {
        this.appendElement('Rich Text Editor <b>imageUploading</b> event called<hr>');
    }

    private imageUploadSuccess(): void {
        this.appendElement('Rich Text Editor <b>imageUploadSuccess</b> event called<hr>');
    }

    private imageUploadFailed(): void {
        this.appendElement('Rich Text Editor <b>imageUploadFailed</b> event called<hr>');
    }

    private imageRemoving(): void {
        this.appendElement('Rich Text Editor <b>imageRemoving</b> event called<hr>');
    }

    private destroyed(): void {
        this.appendElement('Rich Text Editor <b>destroyed</b> event called<hr>');
    }

    private beforeSanitizeHtml(): void {
        this.appendElement('Rich Text Editor <b>beforeSanitizeHtml</b> event called<hr>');
    }

    private resizing(): void {
        this.appendElement('Rich Text Editor <b>resizing</b> event called<hr>');
    }

    private resizeStart(): void {
        this.appendElement('Rich Text Editor <b>resizeStart</b> event called<hr>');
    }

    private resizeStop(): void {
        this.appendElement('Rich Text Editor <b>resizeStop</b> event called<hr>');
    }
    private appendElement(html: string): void {
        if (this.EventLogEle) {
            let span: HTMLElement = document.createElement('span');
            span.innerHTML = html;
            this.EventLogEle.insertBefore(span, this.EventLogEle.firstChild);
        }
    }
    public handleFullScreen(e: any): void {
        let sbCntEle: HTMLElement = document.querySelector('.sb-content.e-view');
        let sbHdrEle: HTMLElement = document.querySelector('.sb-header.e-view');
        let leftBar: HTMLElement;
        let transformElement: HTMLElement;
        if (Browser.isDevice) {
            leftBar = document.querySelector('#right-sidebar');
            transformElement = document.querySelector('.sample-browser.e-view.e-content-animation');
        } else {
            leftBar = document.querySelector('#left-sidebar');
            transformElement = document.querySelector('#right-pane');
        }
        if (e.targetItem === 'Maximize') {
            if (Browser.isDevice && Browser.isIos) {
                addClass([sbCntEle, sbHdrEle], ['hide-header']);
            }
            addClass([leftBar], ['e-close']);
            removeClass([leftBar], ['e-open']);
            if (!Browser.isDevice) { transformElement.style.marginLeft = '0px'; }
            transformElement.style.transform = 'inherit';
        } else if (e.targetItem === 'Minimize') {
            if (Browser.isDevice && Browser.isIos) {
                removeClass([sbCntEle, sbHdrEle], ['hide-header']);
            }
            removeClass([leftBar], ['e-close']);
            if (!Browser.isDevice) {
                addClass([leftBar], ['e-open']);
                transformElement.style.marginLeft = leftBar.offsetWidth + 'px';
            }
            transformElement.style.transform = 'translateX(0px)';
        }
    }
    public actionCompleteHandler(): void {
        setTimeout(() => {
            this.rteObj.toolbarModule.refreshToolbarOverflow();
        }, 400);
    }
    private selectionChanged(): void {
        this.appendElement('Rich Text Editor <b>selectionChanged</b> event called<hr>');
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='col-lg-8 control-section' id='rteEvent'>
                    <div className='rte-control-section'>
                        <RichTextEditorComponent id="clientsideRTE" ref={(richtexteditor) => { this.rteObj = richtexteditor }}
                            toolbarSettings={this.toolbarSettings}
                            created={this.create.bind(this)}
                            actionBegin={this.actionBegin.bind(this)}
                            actionComplete={this.actionComplete.bind(this)}
                            focus={this.focus.bind(this)}
                            blur={this.blur.bind(this)}
                            change={this.change.bind(this)}
                            toolbarClick={this.toolbarClick.bind(this)}
                            fileManagerSettings={this.fileManagerSettings}
                            beforeDialogOpen={this.beforeDialogOpen.bind(this)}
                            dialogOpen={this.dialogOpen.bind(this)}
                            dialogClose={this.dialogClose.bind(this)}
                            beforeQuickToolbarOpen={this.beforeQuickToolbarOpen.bind(this)}
                            quickToolbarOpen={this.quickToolbarOpen.bind(this)}
                            quickToolbarClose={this.quickToolbarClose.bind(this)}
                            imageSelected={this.imageSelected.bind(this)}
                            imageUploading={this.imageUploading.bind(this)}
                            imageUploadSuccess={this.imageUploadSuccess.bind(this)}
                            imageUploadFailed={this.imageUploadFailed.bind(this)}
                            imageRemoving={this.imageRemoving.bind(this)}
                            destroyed={this.destroyed.bind(this)}
                            beforeSanitizeHtml={this.beforeSanitizeHtml.bind(this)}
                            resizing={this.resizing.bind(this)}
                            resizeStart={this.resizeStart.bind(this)}
                            resizeStop={this.resizeStop.bind(this)}
                            selectionChanged={this.selectionChanged.bind(this)}>
                            <p>The Rich Text Editor component is a WYSIWYG ("what you see is what you get") editor that provides the best user experience to create and update the content.
  Users can format their content using standard toolbar commands.</p>
                            <p><b>Key features:</b></p>
                            <ul>
                                <li>
                                    <p>Provides &lt;IFRAME&gt; and &lt;DIV&gt; modes</p>
                                </li>
                                <li>
                                    <p>Capable of handling markdown editing.</p>
                                </li>
                                <li>
                                    <p>Contains a modular library to load the necessary functionality on demand.</p>
                                </li>
                                <li>
                                    <p>Provides a fully customizable toolbar.</p>
                                </li>
                                <li>
                                    <p>Provides HTML view to edit the source directly for developers.</p>
                                </li>
                                <li>
                                    <p>Supports third-party library integration.</p>
                                </li>
                                <li>
                                    <p>Allows a preview of modified content before saving it.</p>
                                </li>
                                <li>
                                    <p>Handles images, hyperlinks, video, hyperlinks, uploads, etc.</p>
                                </li>
                                <li>
                                    <p>Contains undo/redo manager.</p>
                                </li>
                                <li>
                                    <p>Creates bulleted and numbered lists.</p>
                                </li>
                            </ul>
                            <Inject services={[HtmlEditor, Toolbar, Link, Table, Image, QuickToolbar, EmojiPicker, PasteCleanup, Audio, Video, FormatPainter, FileManager, ClipBoardCleanup, AutoFormat]} />
                        </RichTextEditorComponent>
                    </div>
                </div>
                <div className='col-lg-4 property-section' id="rteEventProperty">
                    <PropertyPane title='Properties'>
                        <table id="property" title="Event Trace" className='property-panel-table rte-event-panel'>
                            <tbody><tr>
                                <td>
                                    <div className="eventarea" style={{ height: '245px', overflow: 'auto' }}>
                                        <span className="EventLog" ref={this.EventLogRef} id="EventLog" style={{ wordBreak: 'normal' }}></span>
                                    </div>
                                </td>
                            </tr>
                                <tr>
                                    <td>
                                        <div className="evtbtn" style={{ paddingBottom: '10px' }}>
                                            <ButtonComponent id="clear" ref={(btn) => { this.clear = btn }} onClick={this.ClearClick.bind(this)} >Clear</ButtonComponent>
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
root.render(<RTEEvents />);