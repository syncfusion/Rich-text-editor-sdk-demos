"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.EditingInDialog = void 0;
var React = require("react");
require("./editing-in-dialog.css");
var ej2_popups_1 = require("@syncfusion/ej2-popups");
var ej2_buttons_1 = require("@syncfusion/ej2-buttons");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var sample_base_1 = require("../common/sample-base");
var EditingInDialog = /** @class */ (function (_super) {
    __extends(EditingInDialog, _super);
    function EditingInDialog() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.openBtnRef = null;
        _this.dialogHostRef = null;
        _this.sampleContainerRef = null;
        _this.dialogObj = null;
        _this.buttonObj = null;
        _this.editorObj = null;
        _this.setOpenBtnRef = function (el) {
            _this.openBtnRef = el;
        };
        _this.setDialogHostRef = function (el) {
            _this.dialogHostRef = el;
        };
        _this.setSampleContainerRef = function (el) {
            _this.sampleContainerRef = el;
        };
        _this.initializeEditor = function () {
            if (!_this.editorObj) {
                var contentDiv = document.createElement('div');
                contentDiv.id = 'dialogEditorContent';
                var dialogContent = document.querySelector('#editorDialog .e-dlg-content');
                if (dialogContent) {
                    dialogContent.appendChild(contentDiv);
                    _this.editorObj = new ej2_react_richtexteditor_ui_1.RichTextEditorUI({
                        placeholder: 'Write your message...',
                        toolbarSettings: {
                            items: [
                                'Bold', 'Italic', 'Underline', '|',
                                'Formats', 'BulletFormatList', 'NumberFormatList', '|',
                                'Link', 'Undo', 'Redo'
                            ]
                        }
                    });
                    _this.editorObj.appendTo('#dialogEditorContent');
                }
            }
        };
        _this.dlgButtonClick = function () {
            if (!_this.editorObj) {
                return;
            }
            var content = _this.editorObj.getHtml();
            if (content && content.replace(/<[^>]*>/g, '').trim()) {
                alert('Message sent:\n\n' + content.replace(/<[^>]*>/g, ''));
                _this.editorObj.value = '';
                _this.editorObj.dataBind();
            }
            if (_this.dialogObj) {
                _this.dialogObj.hide();
            }
        };
        _this.dlgCancel = function () {
            if (_this.editorObj) {
                _this.editorObj.value = '';
                _this.editorObj.dataBind();
            }
            if (_this.dialogObj) {
                _this.dialogObj.hide();
            }
        };
        _this.dialogClose = function () {
            if (_this.openBtnRef) {
                _this.openBtnRef.style.display = 'block';
            }
        };
        _this.dialogOpen = function () {
            if (_this.openBtnRef) {
                _this.openBtnRef.style.display = 'none';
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
            _this.initializeEditor();
            if (_this.editorObj) {
                _this.editorObj.focusIn();
            }
        };
        return _this;
    }
    EditingInDialog.prototype.componentDidMount = function () {
        var _this = this;
        _super.prototype.componentDidMount && _super.prototype.componentDidMount.call(this);
        if (!this.dialogHostRef) {
            return;
        }
        this.dialogObj = new ej2_popups_1.Dialog({
            header: 'Compose Message',
            target: this.sampleContainerRef,
            animationSettings: { effect: 'None' },
            showCloseIcon: true,
            width: '600px',
            height: '300px',
            buttons: [
                { click: function () { _this.dlgButtonClick(); }, buttonModel: { content: 'Send', isPrimary: true } },
                { click: function () { _this.dlgCancel(); }, buttonModel: { content: 'Cancel' } }
            ],
            open: function () { _this.dialogOpen(); },
            close: function () { _this.dialogClose(); }
        });
        this.dialogObj.appendTo(this.dialogHostRef);
        if (this.openBtnRef) {
            this.buttonObj = new ej2_buttons_1.Button({});
            this.buttonObj.appendTo(this.openBtnRef);
            this.openBtnRef.onclick = function () {
                if (_this.dialogObj) {
                    _this.dialogObj.show();
                }
            };
        }
    };
    EditingInDialog.prototype.componentWillUnmount = function () {
        if (this.editorObj) {
            try {
                this.editorObj.destroy();
            }
            catch ( /* noop */_a) { /* noop */ }
            this.editorObj = null;
        }
        if (this.dialogObj) {
            try {
                this.dialogObj.destroy();
            }
            catch ( /* noop */_b) { /* noop */ }
            this.dialogObj = null;
        }
        if (this.buttonObj) {
            try {
                this.buttonObj.destroy();
            }
            catch ( /* noop */_c) { /* noop */ }
            this.buttonObj = null;
        }
    };
    EditingInDialog.prototype.render = function () {
        return (React.createElement("div", { className: "editing-in-dialog-sample" },
            React.createElement("div", { className: "control-pane" },
                React.createElement("div", { className: "control-section" },
                    React.createElement("div", { className: "sample-container", ref: this.setSampleContainerRef },
                        React.createElement("button", { id: "dialogBtn", ref: this.setOpenBtnRef, className: "e-btn e-primary" }, "Open Editor"),
                        React.createElement("div", { id: "editorDialog", ref: this.setDialogHostRef }))),
                React.createElement("div", { id: "action-description" },
                    React.createElement("p", null, "This sample demonstrates how to render the Rich Text Editor UI component inside a Dialog component for composing messages or content.")),
                React.createElement("div", { id: "description" },
                    React.createElement("p", null,
                        "The Rich Text Editor UI is integrated with the Syncfusion Dialog component to create a message composer. Click the ",
                        React.createElement("strong", null, "Open Editor"),
                        ' ',
                        "button to launch the dialog with the RTE. Users can compose formatted content using the toolbar and send or cancel their message. The editor automatically initializes when the dialog opens and clears when closed.")))));
    };
    return EditingInDialog;
}(sample_base_1.SampleBase));
exports.EditingInDialog = EditingInDialog;
