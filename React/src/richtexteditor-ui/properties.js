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
exports.Properties = void 0;
var React = require("react");
require("./properties.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
var Properties = /** @class */ (function (_super) {
    __extends(Properties, _super);
    function Properties() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.editorObj = null;
        _this.valueFormatData = [
            { text: 'HTML', value: 'html' },
            { text: 'JSON', value: 'json' }
        ];
        _this.log = function (value) {
            if (typeof document === 'undefined') {
                return;
            }
            var output = document.getElementById('value-format-output');
            if (!output) {
                return;
            }
            var text = value === undefined || value === null
                ? String(value)
                : typeof value === 'string'
                    ? value
                    : JSON.stringify(value, null, 2);
            output.textContent = text;
        };
        _this.onEditorCreated = function () {
            _this.log(_this.editorObj ? _this.editorObj.value : '');
        };
        return _this;
    }
    Properties.prototype.valueFormatChange = function (args) {
        if (this.editorObj) {
            var currentValue = this.editorObj.value;
            this.editorObj.valueFormat = args.value;
            this.editorObj.value = currentValue;
            this.editorObj.dataBind();
            this.log(this.editorObj.value);
        }
    };
    Properties.prototype.enableChange = function (args) {
        if (this.editorObj) {
            this.editorObj.enable = args.checked;
        }
    };
    Properties.prototype.readonlyChange = function (args) {
        if (this.editorObj) {
            this.editorObj.readonly = args.checked;
        }
    };
    Properties.prototype.rtlChange = function (args) {
        if (this.editorObj) {
            this.editorObj.enableRtl = args.checked;
        }
    };
    Properties.prototype.persistenceChange = function (args) {
        if (this.editorObj) {
            this.editorObj.enablePersistence = args.checked;
            this.editorObj.dataBind();
        }
    };
    Properties.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: "properties-control-pane" },
            React.createElement("div", { className: "col-lg-8" },
                React.createElement("div", { className: "control-section" },
                    React.createElement("div", { className: "rte-control-section" },
                        React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: function (scope) { return (_this.editorObj = scope); }, value: "<p>Welcome to Rich Text Editor</p>", valueFormat: "html", enablePersistence: true, saveInterval: 100, change: function () { return _this.log(_this.editorObj ? _this.editorObj.value : ''); }, created: this.onEditorCreated })),
                    React.createElement("div", { id: "value-format-output-panel", className: "e-rte-api-methods" },
                        React.createElement("h4", null, "Value Format Result"),
                        React.createElement("pre", { id: "value-format-output", "aria-live": "polite" })))),
            React.createElement("div", { className: "col-lg-4 property-section" },
                React.createElement(property_pane_1.PropertyPane, { title: "Properties" },
                    React.createElement("table", { id: "property", title: "Properties", style: { width: '100%', margin: '10px' } },
                        React.createElement("tbody", null,
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Value Format")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "valueFormat", dataSource: this.valueFormatData, fields: { text: 'text', value: 'value' }, value: "html", popupHeight: "150px", change: this.valueFormatChange.bind(this) })))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Enable")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enable", checked: true, change: this.enableChange.bind(this) })))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Readonly")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "readonly", checked: false, change: this.readonlyChange.bind(this) })))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Enable RTL")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enableRtl", checked: false, change: this.rtlChange.bind(this) })))),
                            React.createElement("tr", null,
                                React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                    React.createElement("div", null, "Enable Persistence")),
                                React.createElement("td", null,
                                    React.createElement("div", { style: { paddingLeft: '10px' } },
                                        React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enablePersistence", checked: true, change: this.persistenceChange.bind(this) })))))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This sample demonstrates the properties of the Rich Text Editor UI component.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Rich Text Editor UI component demonstrates value format, enabled state, read-only mode, RTL support, and persistence options."))));
    };
    return Properties;
}(sample_base_1.SampleBase));
exports.Properties = Properties;
