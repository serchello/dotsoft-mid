import { useEffect, useRef } from 'react';
import ContentBlocks, { cleanBodyHtml } from './ContentBlocks.jsx';

export default function ContentSection({ blocks, bodyHtml, onImagesExtracted, postId }) {
  const hasBlocks = blocks && blocks.length > 0;
  const cleanedBody = !hasBlocks ? cleanBodyHtml(bodyHtml || '', postId) : '';

  // Το callback σε ref: αν ο γονέας περνά νέα συνάρτηση σε κάθε render,
  // δεν ξαναπυροδοτεί το effect και δεν δημιουργεί ατέρμονο βρόχο
  const callbackRef = useRef(onImagesExtracted);
  callbackRef.current = onImagesExtracted;

  useEffect(() => {
    if (!callbackRef.current) return;

    let extracted = [];

    if (hasBlocks) {
      extracted = blocks
        .filter((block) => block.type === 'image')
        .map((img) => ({
          src: img.src,
          alt: img.alt || 'Image',
          caption: img.caption || '',
        }));
    } else if (cleanedBody) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(cleanedBody, 'text/html');
      extracted = Array.from(doc.querySelectorAll('img')).map((img) => ({
        src: img.getAttribute('src'),
        alt: img.getAttribute('alt') || 'Image',
        caption: '',
      }));
    }

    callbackRef.current(extracted);
  }, [blocks, cleanedBody, hasBlocks]);

  return (
    <section className="py-1 bg-white">
      {hasBlocks ? (
        <ContentBlocks blocks={blocks} postId={postId} />
      ) : (
        <div className="container mx-auto w-full px-4">
          <div
            className="prose prose-lg max-w-none w-full text-gray-700"
            dangerouslySetInnerHTML={{ __html: cleanedBody }}
          />
        </div>
      )}
    </section>
  );
}