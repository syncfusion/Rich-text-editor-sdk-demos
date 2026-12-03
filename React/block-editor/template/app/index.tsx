import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { BlockEditorComponent } from '@syncfusion/ej2-react-blockeditor';

import { SampleBase } from './sample-base';
import * as data from './data/template-gallery.json';

export class TemplateGallery extends SampleBase<{}, {}> {
  state = {
    selectedCardName: null as string | null,
    selectedCardIcon: null as string | null
  } as any;

  private editorRef: BlockEditorComponent | null = null;
  private cards = data["blockTemplate"][0].page;

  componentDidMount(): void {
     this.loadPage(this.cards[1]);
  }

  private loadPage = (pageData: any) => {
    this.setState({
      selectedCardName: pageData.name,
      selectedCardIcon: pageData.icon
    } as any);

    if (this.editorRef && typeof (this.editorRef as any).renderBlocksFromJson === 'function') {
      (this.editorRef as any).renderBlocksFromJson(pageData.blocks, true);
    }
  };

  private onCardClick = (pageData: any) => {
    (this.editorRef as any).focusIn();
    this.loadPage(pageData);
  };

  private onEditorCreated = () => {
    (this.editorRef as any).focusIn();
};

  render(): React.ReactNode {
    const { selectedCardName, selectedCardIcon } = this.state as any;

    return (
      <div className="control-pane">
        <div className="control-section blockeditor-template">

          <div className="cards-wrapper">
            <div className="fade left" />
            <div className="cards-container">
              {this.cards.map((card: any) => (
                <div
                  key={card?.name}
                  className={`template-card ${selectedCardName === card?.name ? 'active' : ''}`}
                  onClick={() => this.onCardClick(card)}
                  title={card?.name}
                >
                  <div className="card-icon-left"><span className="icon">{card?.icon}</span></div>
                  <div className="card-content">
                    <div className="card-title">{card?.name}</div>
                    <div className="card-subtitle">{card?.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="fade right" />
          </div>

           <div className="header-label" contentEditable={true} suppressContentEditableWarning>
            <span className="selectedTitle" aria-placeholder="Untitle">
              {selectedCardIcon || ''}{selectedCardName || ''}
            </span>
          </div>

          <BlockEditorComponent
            height="500px"
            ref={(be) => (this.editorRef = be)}
            id="template-gallery-blockeditor"
            created={this.onEditorCreated}
          />

        </div>

      </div>
    );
  }
}

export default TemplateGallery;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TemplateGallery />);