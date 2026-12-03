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
exports.FormValidation = void 0;
var React = require("react");
var ej2_react_richtexteditor_1 = require("@syncfusion/ej2-react-richtexteditor");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
require("./form-validation.css");
var FormValidation = /** @class */ (function (_super) {
    __extends(FormValidation, _super);
    function FormValidation(props) {
        var _this = _super.call(this, props) || this;
        _this.minCharacters = 20;
        _this.toolbarSettings = {
            items: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignments', '|', 'BlockQuote', 'OrderedList', 'UnorderedList', '|', 'CreateLink', 'Image', 'SourceCode', '|', 'Undo', 'Redo']
        };
        _this.onSubmit = function () {
            var editPanel = _this.rteObj.contentModule.getEditPanel();
            var plainText = editPanel.innerText.trim();
            if (plainText.length < _this.minCharacters) {
                _this.setState({
                    validationMessage: 'Please enter at least 20 characters'
                });
            }
            else {
                _this.setState({
                    validationMessage: ''
                });
                alert('Form submitted successfully');
            }
        };
        _this.onReset = function () {
            _this.rteObj.value = '';
            _this.setState({
                validationMessage: ''
            });
            _this.rteObj.dataBind();
        };
        _this.state = {
            validationMessage: ''
        };
        _this.validationRef = function (element) {
            _this.validationEle = element;
        };
        return _this;
    }
    FormValidation.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section', id: "rteFormValidation" },
                React.createElement("div", { className: 'content-wrapper' },
                    React.createElement("div", { className: 'rte-control-section' },
                        React.createElement(ej2_react_richtexteditor_1.RichTextEditorComponent, { id: "formValidationRTE", ref: function (richtexteditor) { _this.rteObj = richtexteditor; }, showCharCount: true, toolbarSettings: this.toolbarSettings, placeholder: "Type something", maxLength: 100 },
                            React.createElement(ej2_react_richtexteditor_1.Inject, { services: [ej2_react_richtexteditor_1.HtmlEditor, ej2_react_richtexteditor_1.Toolbar, ej2_react_richtexteditor_1.Count, ej2_react_richtexteditor_1.Image, ej2_react_richtexteditor_1.Link, ej2_react_richtexteditor_1.QuickToolbar, ej2_react_richtexteditor_1.PasteCleanup, ej2_react_richtexteditor_1.Table, ej2_react_richtexteditor_1.Video, ej2_react_richtexteditor_1.Audio, ej2_react_richtexteditor_1.ClipBoardCleanup, ej2_react_richtexteditor_1.AutoFormat] })),
                        React.createElement("div", { className: 'validation-message', ref: this.validationRef }, this.state.validationMessage),
                        React.createElement("div", { className: 'button-container' },
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: this.onSubmit, cssClass: 'e-primary' }, "Submit"),
                            React.createElement(ej2_react_buttons_1.ButtonComponent, { onClick: this.onReset }, "Reset"))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates form validation with the Rich Text Editor. The editor validates that the content has at least 20 characters before allowing form submission.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Rich Text Editor validates the minimum length of content before submission. The validation message appears below the editor if the content length is less than 20 characters. The Reset button clears both the editor content and validation state."))));
    };
    return FormValidation;
}(sample_base_1.SampleBase));
exports.FormValidation = FormValidation;
