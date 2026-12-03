"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var ej2_react_richtexteditor_1 = require("@syncfusion/ej2-react-richtexteditor");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
require("./form-validation.css");
function FormValidationFunctional() {
    var rteRef = React.useRef(null);
    var _a = React.useState(''), validationMessage = _a[0], setValidationMessage = _a[1];
    var minCharacters = 20;
    var toolbarSettings = {
        items: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignments', '|', 'BlockQuote', 'OrderedList', 'UnorderedList', '|', 'CreateLink', 'Image', 'SourceCode', '|', 'Undo', 'Redo']
    };
    var onSubmit = function () {
        var _a;
        var editPanel = (_a = rteRef.current) === null || _a === void 0 ? void 0 : _a.contentModule.getEditPanel();
        var plainText = (editPanel === null || editPanel === void 0 ? void 0 : editPanel.innerText.trim()) || '';
        if (plainText.length < minCharacters) {
            setValidationMessage('Please enter at least 20 characters');
        }
        else {
            setValidationMessage('');
            alert('Form submitted successfully');
        }
    };
    var onReset = function () {
        if (rteRef.current) {
            rteRef.current.value = '';
            rteRef.current.dataBind();
        }
        setValidationMessage('');
    };
    return (React.createElement("div", { className: 'control-pane' },
        React.createElement("div", { className: 'control-section', id: "rteFormValidation" },
            React.createElement("div", { className: 'content-wrapper' },
                React.createElement("div", { className: 'rte-control-section' },
                    React.createElement(ej2_react_richtexteditor_1.RichTextEditorComponent, { id: "formValidationRTE", ref: rteRef, showCharCount: true, toolbarSettings: toolbarSettings, placeholder: "Type something", maxLength: 100 },
                        React.createElement(ej2_react_richtexteditor_1.Inject, { services: [ej2_react_richtexteditor_1.HtmlEditor, ej2_react_richtexteditor_1.Toolbar, ej2_react_richtexteditor_1.Count, ej2_react_richtexteditor_1.Image, ej2_react_richtexteditor_1.Link, ej2_react_richtexteditor_1.QuickToolbar, ej2_react_richtexteditor_1.PasteCleanup, ej2_react_richtexteditor_1.Table, ej2_react_richtexteditor_1.Video, ej2_react_richtexteditor_1.Audio, ej2_react_richtexteditor_1.ClipBoardCleanup, ej2_react_richtexteditor_1.AutoFormat] })),
                    React.createElement("div", { className: 'validation-message' }, validationMessage),
                    React.createElement("div", { className: 'button-container' },
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: onSubmit, cssClass: 'e-primary' }, "Submit"),
                        React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: onReset }, "Reset"))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates form validation with the Rich Text Editor. The editor validates that the content has at least 20 characters before allowing form submission.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "The Rich Text Editor validates the minimum length of content before submission. The validation message appears below the editor if the content length is less than 20 characters. The Reset button clears both the editor content and validation state."))));
}
exports.default = FormValidationFunctional;
