import { createRoot } from 'react-dom/client';
import * as React from 'react';

import { TabComponent, TabItemsDirective, TabItemDirective } from '@syncfusion/ej2-react-navigations';
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';
import { SampleBase } from './sample-base';

export class Tab extends SampleBase<{}, {}> {
    private rteObj: RichTextEditorUI | null = null;
    private onTabCreated = (): void => {
        if (this.rteObj) {
            this.rteObj.destroy();
            this.rteObj = null;
        }
        this.rteObj = new RichTextEditorUI({ placeholder: 'Type something' });
        this.rteObj.appendTo('#rte-container');
    };
    private onTabSelecting = (): void => {
        setTimeout(() => {
            if (this.rteObj) {
                (this.rteObj as any).refresh?.();
            }
        }, 100);
    };

    public componentWillUnmount(): void {
        if (this.rteObj) {
            this.rteObj.destroy();
            this.rteObj = null;
        }
    }

    public render(): JSX.Element {
        return (
            <div className="tab-sample control-pane">
                <div className="control-section tab-control-section">
                    <div className="sample-container">
                        <div id="tab-default">
                            <TabComponent
                                selectedItem={0}
                                created={this.onTabCreated as any}
                                selecting={this.onTabSelecting as any}
                            >
                                <TabItemsDirective>
                                    <TabItemDirective
                                        header={{ text: 'Summary', iconCss: 'e-icons e-description' } as any}
                                        content={'<div id="rte-container"></div>' as any}
                                    />
                                    <TabItemDirective
                                        header={{ text: 'Remedies', iconCss: 'e-icons e-description' } as any}
                                        content={'<div style="padding:16px">Remedies Content</div>' as any}
                                    />
                                    <TabItemDirective
                                        header={{ text: 'Notes', iconCss: 'e-icons e-description' } as any}
                                        content={'<div style="padding:16px">Notes Content</div>' as any}
                                    />
                                </TabItemsDirective>
                            </TabComponent>
                        </div>
                    </div>
                </div>


            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Tab />);