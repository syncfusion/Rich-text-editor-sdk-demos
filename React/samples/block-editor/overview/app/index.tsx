import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { BlockEditorComponent, InlineToolbarSettingsModel } from '@syncfusion/ej2-react-blockeditor';

import * as data from './data/overview.json';
import { SampleBase } from './sample-base';

export class Overview extends SampleBase<{}, {}> {
  private customToolbarItems: string[] = [
      'Transform' ,'Bold', 'Italic', 'Underline', 'Strikethrough', 'Uppercase', 'Lowercase', 'Subscript', 'Superscript', 'InlineCode', 'Link', 'Color', 'Backgroundcolor'
    ];
    private inlineToolbar: InlineToolbarSettingsModel = {
      items: this.customToolbarItems,
    };
    private imageBlockSettings: any = {
        saveUrl: 'https://services.syncfusion.com/react/production/api/RichTextEditor/SaveFile',
        path: 'https://services.syncfusion.com/react/production/RichTextEditor/'
    };
  render() {
    return (
      <div className='control-pane'>
        <div className="control-section overview-blockeditor">
          <BlockEditorComponent id='block-editor' blocks={data["blockDataOverview"]} users={data["users"]} inlineToolbarSettings={this.inlineToolbar} imageBlockSettings={this.imageBlockSettings}></BlockEditorComponent>
        </div>

      </div>
      )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Overview />);