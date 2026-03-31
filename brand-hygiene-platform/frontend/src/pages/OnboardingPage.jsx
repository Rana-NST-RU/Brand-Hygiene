import React, { useState } from 'react';
import DocumentUpload from '../components/DocumentUpload';
import ExtractedDataCard from '../components/ExtractedDataCard';

const OnboardingPage = () => {
  const [extractedText, setExtractedText] = useState(null);

  return (
    <div className="fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <DocumentUpload onTextExtracted={(text) => setExtractedText(text)} />

      {extractedText && (
        <div style={{ marginTop: '1.5rem' }}>
          <ExtractedDataCard text={extractedText} />
        </div>
      )}
    </div>
  );
};

export default OnboardingPage;
