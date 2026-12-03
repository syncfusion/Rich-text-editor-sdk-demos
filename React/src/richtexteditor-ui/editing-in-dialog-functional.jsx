import * as React from 'react';
import './editing-in-dialog.css';
import { Dialog } from '@syncfusion/ej2-popups';
import { Button } from '@syncfusion/ej2-buttons';
import { RichTextEditorUI } from '@syncfusion/ej2-react-richtexteditor-ui';
import { updateSampleSection } from '../common/sample-base';
function EditingInDialog() {
    const openBtnRef = React.useRef(null);
    const dialogHostRef = React.useRef(null);
    const sampleContainerRef = React.useRef(null);
    const dialogObjRef = React.useRef(null);
    const buttonObjRef = React.useRef(null);
    const editorObjRef = React.useRef(null);
    React.useEffect(() => {
        updateSampleSection();
        if (!dialogHostRef.current) {
            return;
        }
        const dialogObj = new Dialog({
            header: 'Compose Message',
            target: sampleContainerRef.current,
            animationSettings: { effect: 'None' },
            showCloseIcon: true,
            width: '600px',
            height: '300px',
            buttons: [
                { click: dlgButtonClick, buttonModel: { content: 'Send', isPrimary: true } },
                { click: dlgCancel, buttonModel: { content: 'Cancel' } }
            ],
            open: dialogOpen,
            close: dialogClose
        });
        dialogObj.appendTo(dialogHostRef.current);
        dialogObjRef.current = dialogObj;
        const buttonObj = new Button({});
        if (openBtnRef.current) {
            buttonObj.appendTo(openBtnRef.current);
            buttonObjRef.current = buttonObj;
            openBtnRef.current.onclick = () => {
                dialogObj.show();
            };
        }
        function initializeEditor() {
            if (!editorObjRef.current) {
                const contentDiv = document.createElement('div');
                contentDiv.id = 'dialogEditorContent';
                const dialogContent = document.querySelector('#editorDialog .e-dlg-content');
                if (dialogContent) {
                    dialogContent.appendChild(contentDiv);
                    const editor = new RichTextEditorUI({
                        placeholder: 'Write your message...',
                        toolbarSettings: {
                            items: [
                                'Bold', 'Italic', 'Underline', '|',
                                'Formats', 'BulletFormatList', 'NumberFormatList', '|',
                                'Link', 'Undo', 'Redo'
                            ]
                        }
                    });
                    editor.appendTo('#dialogEditorContent');
                    editorObjRef.current = editor;
                }
            }
        }
        function dlgButtonClick() {
            if (!editorObjRef.current) {
                return;
            }
            const content = editorObjRef.current.getHtml();
            if (content && content.replace(/<[^>]*>/g, '').trim()) {
                // eslint-disable-next-line no-alert
                alert('Message sent:\n\n' + content.replace(/<[^>]*>/g, ''));
                editorObjRef.current.value = '';
                editorObjRef.current.dataBind();
            }
            if (dialogObjRef.current) {
                dialogObjRef.current.hide();
            }
        }
        function dlgCancel() {
            if (editorObjRef.current) {
                editorObjRef.current.value = '';
                editorObjRef.current.dataBind();
            }
            if (dialogObjRef.current) {
                dialogObjRef.current.hide();
            }
        }
        function dialogClose() {
            if (openBtnRef.current) {
                openBtnRef.current.style.display = 'block';
            }
        }
        function dialogOpen() {
            if (openBtnRef.current) {
                openBtnRef.current.style.display = 'none';
            }
            setTimeout(() => {
                const dialogElement = document.querySelector('#editorDialog .e-dialog');
                if (dialogElement && !dialogElement.id) {
                    dialogElement.id = 'mainDialog';
                }
                const dialogHeader = document.querySelector('#editorDialog .e-dlg-header');
                if (dialogHeader && !dialogHeader.id) {
                    dialogHeader.id = 'dialogHeader';
                }
                const dialogContentEl = document.querySelector('#editorDialog .e-dlg-content');
                if (dialogContentEl && !dialogContentEl.id) {
                    dialogContentEl.id = 'dialogContent';
                }
                const dialogFooter = document.querySelector('#editorDialog .e-footer-content');
                if (dialogFooter && !dialogFooter.id) {
                    dialogFooter.id = 'dialogFooter';
                }
            }, 0);
            initializeEditor();
            if (editorObjRef.current) {
                editorObjRef.current.focusIn();
            }
        }
        return () => {
            if (editorObjRef.current) {
                try {
                    editorObjRef.current.destroy();
                }
                catch { /* noop */ }
                editorObjRef.current = null;
            }
            if (dialogObjRef.current) {
                try {
                    dialogObjRef.current.destroy();
                }
                catch { /* noop */ }
                dialogObjRef.current = null;
            }
            if (buttonObjRef.current) {
                try {
                    buttonObjRef.current.destroy();
                }
                catch { /* noop */ }
                buttonObjRef.current = null;
            }
        };
    }, []);
    return (<div className="editing-in-dialog-sample">
            <div className="control-pane">
                <div className="control-section">
                    <div className="sample-container" ref={sampleContainerRef}>
                        <button id="dialogBtn" ref={openBtnRef} className="e-btn e-primary">
                            Open Editor
                        </button>
                        <div id="editorDialog" ref={dialogHostRef}></div>
                    </div>
                </div>

                <div id="action-description">
                    <p>
                        This sample demonstrates how to render the Rich Text
                        Editor UI component inside a Dialog component for
                        composing messages or content.
                    </p>
                </div>

                <div id="description">
                    <p>
                        The Rich Text Editor UI is integrated with the
                        Syncfusion Dialog component to create a message
                        composer. Click the <strong>Open Editor</strong>{' '}
                        button to launch the dialog with the RTE. Users can
                        compose formatted content using the toolbar and send
                        or cancel their message. The editor automatically
                        initializes when the dialog opens and clears when
                        closed.
                    </p>
                </div>
            </div>
        </div>);
}
export default EditingInDialog;
