"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
require("./properties.css");
var ej2_react_richtexteditor_ui_1 = require("@syncfusion/ej2-react-richtexteditor-ui");
var ej2_react_dropdowns_1 = require("@syncfusion/ej2-react-dropdowns");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var property_pane_1 = require("../common/property-pane");
function Properties() {
    var editorRef = React.useRef(null);
    React.useEffect(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var valueFormatData = [
        { text: 'HTML', value: 'html' },
        { text: 'JSON', value: 'json' }
    ];
    var log = function (value) {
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
    var onEditorCreated = function () {
        log(editorRef.current ? editorRef.current.value : '');
    };
    var valueFormatChange = function (args) {
        if (editorRef.current) {
            var currentValue = editorRef.current.value;
            editorRef.current.valueFormat = args.value;
            editorRef.current.value = currentValue;
            editorRef.current.dataBind();
            log(editorRef.current.value);
        }
    };
    var enableChange = function (args) {
        if (editorRef.current) {
            editorRef.current.enable = args.checked;
        }
    };
    var readonlyChange = function (args) {
        if (editorRef.current) {
            editorRef.current.readonly = args.checked;
        }
    };
    var rtlChange = function (args) {
        if (editorRef.current) {
            editorRef.current.enableRtl = args.checked;
        }
    };
    var persistenceChange = function (args) {
        if (editorRef.current) {
            editorRef.current.enablePersistence = args.checked;
            editorRef.current.dataBind();
        }
    };
    return (React.createElement("div", { className: "Properties-control-pane" },
        React.createElement("div", { className: "col-lg-8" },
            React.createElement("div", { className: "control-section" },
                React.createElement("div", { className: "rte-control-section" },
                    React.createElement(ej2_react_richtexteditor_ui_1.RichTextEditorUIComponent, { ref: editorRef, value: "<p>Welcome to Rich Text Editor</p>", valueFormat: "html", enablePersistence: true, saveInterval: 100, change: function () { return log(editorRef.current ? editorRef.current.value : ''); }, created: onEditorCreated })),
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
                                    React.createElement(ej2_react_dropdowns_1.DropDownListComponent, { id: "valueFormat", dataSource: valueFormatData, fields: { text: 'text', value: 'value' }, value: "html", popupHeight: "150px", change: valueFormatChange })))),
                        React.createElement("tr", null,
                            React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                React.createElement("div", null, "Enable")),
                            React.createElement("td", null,
                                React.createElement("div", { style: { paddingLeft: '10px' } },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enable", checked: true, change: enableChange })))),
                        React.createElement("tr", null,
                            React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                React.createElement("div", null, "Readonly")),
                            React.createElement("td", null,
                                React.createElement("div", { style: { paddingLeft: '10px' } },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "readonly", checked: false, change: readonlyChange })))),
                        React.createElement("tr", null,
                            React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                React.createElement("div", null, "Enable RTL")),
                            React.createElement("td", null,
                                React.createElement("div", { style: { paddingLeft: '10px' } },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enableRtl", checked: false, change: rtlChange })))),
                        React.createElement("tr", null,
                            React.createElement("td", { style: { padding: '8px', width: '50%' } },
                                React.createElement("div", null, "Enable Persistence")),
                            React.createElement("td", null,
                                React.createElement("div", { style: { paddingLeft: '10px' } },
                                    React.createElement(ej2_react_buttons_1.CheckBoxComponent, { id: "enablePersistence", checked: true, change: persistenceChange })))))))),
        React.createElement("div", { id: "action-description" },
            React.createElement("p", null, "This sample demonstrates the properties of the Rich Text Editor UI component.")),
        React.createElement("div", { id: "description" },
            React.createElement("p", null, "The Rich Text Editor UI component demonstrates value format, enabled state, read-only mode, RTL support, and persistence options."))));
}
exports.default = Properties;
