"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
require("./editing-in-dialog.css");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var ej2_buttons_1 = require("@syncfusion/ej2-buttons");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
function EditingInDialog() {
    var openBtnRef = React.useRef(null);
    var dialogHostRef = React.useRef(null);
    var sampleContainerRef = React.useRef(null);
    var dialogObjRef = React.useRef(null);
    var buttonObjRef = React.useRef(null);
    var editorObjRef = React.useRef(null);
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
        if (!dialogHostRef.current) {
            return;
        }
        var dialogObj = new ej2_popups_1.Dialog({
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
        var buttonObj = new ej2_buttons_1.Button({});
        if (openBtnRef.current) {
            buttonObj.appendTo(openBtnRef.current);
            buttonObjRef.current = buttonObj;
            openBtnRef.current.onclick = function () {
                dialogObj.show();
            };
        }
        function initializeEditor() {
            if (!editorObjRef.current) {
                var contentDiv = document.createElement('div');
                contentDiv.id = 'dialogEditorContent';
                var dialogContent = document.querySelector('#editorDialog .e-dlg-content');
                if (dialogContent) {
                    dialogContent.appendChild(contentDiv);
                    var editor = new ej2_react_richtexteditor_ui_1.RichTextEditorUI({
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
            var content = editorObjRef.current.getHtml();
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
            setTimeout(function () {
                var dialogElement = document.querySelector('#editorDialog .e-dialog');
                if (dialogElement && !dialogElement.id) {
                    dialogElement.id = 'mainDialog';
                }
                var dialogHeader = document.querySelector('#editorDialog .e-dlg-header');
                if (dialogHeader && !dialogHeader.id) {
                    dialogHeader.id = 'dialogHeader';
                }
                var dialogContentEl = document.querySelector('#editorDialog .e-dlg-content');
                if (dialogContentEl && !dialogContentEl.id) {
                    dialogContentEl.id = 'dialogContent';
                }
                var dialogFooter = document.querySelector('#editorDialog .e-footer-content');
                if (dialogFooter && !dialogFooter.id) {
                    dialogFooter.id = 'dialogFooter';
                }
            }, 0);
            initializeEditor();
            if (editorObjRef.current) {
                editorObjRef.current.focusIn();
            }
        }
        return function () {
            if (editorObjRef.current) {
                try {
                    editorObjRef.current.destroy();
                }
                catch ( /* noop */_a) { /* noop */ }
                editorObjRef.current = null;
            }
            if (dialogObjRef.current) {
                try {
                    dialogObjRef.current.destroy();
                }
                catch ( /* noop */_b) { /* noop */ }
                dialogObjRef.current = null;
            }
            if (buttonObjRef.current) {
                try {
                    buttonObjRef.current.destroy();
                }
                catch ( /* noop */_c) { /* noop */ }
                buttonObjRef.current = null;
            }
        };
    }, []);
    return (React.createElement("div", { className: "editing-in-dialog-sample" },
        React.createElement("div", { className: "control-pane" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "sample-container", ref: sampleContainerRef },
                    React.createElement("button", { id: "dialogBtn", ref: openBtnRef, className: "e-btn e-primary" }, "Open Editor"),
                    React.createElement("div", { id: "editorDialog", ref: dialogHostRef }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates how to render the Rich Text Editor UI component inside a Dialog component for composing messages or content.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The Rich Text Editor UI is integrated with the Syncfusion Dialog component to create a message composer. Click the ",
                    React.createElement("strong", null, "Open Editor"),
                    ' ',
                    "button to launch the dialog with the RTE. Users can compose formatted content using the toolbar and send or cancel their message. The editor automatically initializes when the dialog opens and clears when closed.")))));
}
exports.default = EditingInDialog;
