import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useRef, useState, useCallback } from 'react';
import { BlockEditorComponent } from '@syncfusion/ej2-react-blockeditor';

import * as data from './data/template-gallery.json';
import { updateSampleSection } from './sample-base';

const TemplateGallery = () => {

  const editorRef = useRef<BlockEditorComponent | null>(null);

  const cards = data["blockTemplate"][0].page;

  const [selectedCardName, setSelectedCardName] = useState<string | null>(null);
  const [selectedCardIcon, setSelectedCardIcon] = useState<string | null>(null);

  const onEditorCreated = useCallback(() => {
      (editorRef.current as any).focusIn();
  }, []);

  const loadPage = (pageData: any) => {
    setSelectedCardName(pageData.name);
    setSelectedCardIcon(pageData.icon);

    if (editorRef.current && typeof (editorRef.current as any).renderBlocksFromJson === 'function') {
      (editorRef.current as any).renderBlocksFromJson(pageData.blocks, true);
    }
  };

  const handleCardClick = (page: any) => {
    (editorRef.current as any).focusIn();
    loadPage(page);
  };

  useEffect(() => {
    updateSampleSection();
    loadPage(cards[1]);
  }, []);

  return (
    <div className="control-pane">
      <div className="control-section blockeditor-template">

        <div className="cards-wrapper">
          <div className="fade left" />
          <div className="cards-container">
            {cards.map((card: any) => (
              <div
                key={card?.name}
                className={`template-card ${selectedCardName === card?.name ? 'active' : ''}`}
                onClick={() => handleCardClick(card)}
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
          ref={editorRef}
          id="template-gallery-blockeditor"
          created={onEditorCreated}
        />

      </div>

    </div>
  );
};

export default TemplateGallery;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TemplateGallery />);