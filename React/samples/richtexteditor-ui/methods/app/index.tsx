import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';


interface MethodsState {
    output: string;
}

export class Methods extends SampleBase<{}, MethodsState> {
    private editorObj: RichTextEditorUIComponent | null = null;

    constructor(props: {}) {
        super(props);

        this.state = {
            output: ''
        };
    }

    private log(value: unknown): void {
        const text: string =
            value === undefined || value === null
                ? String(value)
                : typeof value === 'string'
                ? value
                : JSON.stringify(value, null, 2);

        this.setState({ output: text });
    }

    private getHtml = (): void => {
        this.log(this.editorObj?.getHtml());
    };

    private getText = (): void => {
        this.log(this.editorObj?.getText());
    };

    private getDocument = (): void => {
        this.log(this.editorObj?.getDocument());
    };

    private focusEditor = (): void => {
        this.editorObj?.focusIn();
        this.log('Editor focused');
    };

    private blurEditor = (): void => {
        this.editorObj?.focusOut();
        this.log('Editor blurred');
    };

    render() {
        return (
            <div>
                <div className="col-lg-8 control-section">
                    <div className="control-wrapper">
                        <div className="sample-container">
                            <RichTextEditorUIComponent
                                ref={(scope) => (this.editorObj = scope)}
                                placeholder="Type or paste content here to try the API methods..."
                                toolbarSettings={{
                                    items: [
                                        'Bold',
                                        'Italic',
                                        'Underline',
                                        '|',
                                        'FontColor',
                                        'BackgroundColor',
                                        '|',
                                        'Formats',
                                        '|',
                                        'NumberFormatList',
                                        'BulletFormatList',
                                        '|',
                                        'Undo',
                                        'Redo'
                                    ]
                                }}
                            />
                        </div>
                    </div>

                    <div id="methods-output-panel" className="e-rte-api-methods">
                        <h4>Method Result</h4>
                        <pre id="methods-output" aria-live="polite">{this.state.output}</pre>
                    </div>
                </div>

                <div className="col-lg-4 property-section">
                    <PropertyPane title="API Methods">
                        <div className="property-content method-property-content">

                            <div className="method-item">
                                <span className="method-name">getHtml</span>
                                <button id="btn-getHtml" className="e-btn e-primary method-btn" onClick={this.getHtml}>
                                    Invoke
                                </button>
                            </div>

                            <div className="method-item">
                                <span className="method-name">getText</span>
                                <button id="btn-getText" className="e-btn e-primary method-btn" onClick={this.getText}>
                                    Invoke
                                </button>
                            </div>

                            <div className="method-item">
                                <span className="method-name">getDocument</span>
                                <button id="btn-getDocument" className="e-btn e-primary method-btn" onClick={this.getDocument}>
                                    Invoke
                                </button>
                            </div>

                            <div className="method-item">
                                <span className="method-name">focus</span>
                                <button id="btn-focus" className="e-btn e-primary method-btn" onClick={this.focusEditor}>
                                    Invoke
                                </button>
                            </div>

                            <div className="method-item">
                                <span className="method-name">blur</span>
                                <button id="btn-blur" className="e-btn e-primary method-btn" onClick={this.blurEditor}>
                                    Invoke
                                </button>
                            </div>

                        </div>
                    </PropertyPane>
                </div>


            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Methods />);