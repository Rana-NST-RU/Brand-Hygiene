import React, { useState, useEffect } from 'react';
import { extractBrandData, onboardBrand } from '../api/brandApi';
import StatusMessage from './StatusMessage';

const ExtractedDataCard = ({ text }) => {
  const [data, setData] = useState(null);
  const [extracting, setExtracting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    setData(null);
    setStatus(null);
  }, [text]);

  const handleExtract = async () => {
    setExtracting(true);
    setStatus(null);
    try {
      const res = await extractBrandData({ text });
      setData(res.data.data);
      console.log(res.data)
      setStatus({ type: 'success', msg: 'Brand data extracted successfully!' });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Extraction failed';
      setStatus({ type: 'error', msg });
    } finally {
      setExtracting(false);
    }
  };

    const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    setStatus(null);
    try {
      await onboardBrand({
        name: data.brand_name || data.name || 'Unknown Brand',
        logo: data.logo || '',
        icon: data.icon || '',
        avatar: data.avatar || '',
        typography: Array.isArray(data.typography)
          ? data.typography.join(', ')
          : (typeof data.typography === 'object' && data.typography !== null)
            ? JSON.stringify(data.typography)
            : data.typography || '',
        colors: data.colors || data.brand_colors || null,
        about_brand: data.about || data.description || data.about_brand || '',
      });
      setStatus({ type: 'success', msg: 'Brand saved to platform!' });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Save failed';
      setStatus({ type: 'error', msg });
    } finally {
      setSaving(false);
    }
  };

  const renderField = (label, value) => {
    if (!value) return null;
    return (
      <div className="data-field">
        <div className="data-field-label">{label}</div>
        <div className="data-field-value">
          {Array.isArray(value) ? value.join(', ') : String(value)}
        </div>
      </div>
    );
  };

  const renderColors = (colors) => {
    if (!colors || !Array.isArray(colors) || colors.length === 0) return null;
    return (
      <div className="data-field">
        <div className="data-field-label">Brand Colors</div>
        <div className="color-swatches">
          {colors.map((c, i) => (
            <span
              key={i}
              className="color-swatch"
              style={{ backgroundColor: c }}
              title={c}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="glass-card fade-in">
      <h3 className="card-title">🤖 AI Brand Extraction</h3>
      <p className="card-description">
        {data
          ? 'Review the extracted brand data below. Click "Save Brand" to onboard.'
          : 'Document text extracted. Click below to run AI analysis.'}
      </p>

      {status && (
        <StatusMessage
          type={status.type}
          message={status.msg}
          onDismiss={() => setStatus(null)}
        />
      )}

      {!data && (
        <button
          className="btn btn-primary btn-full"
          onClick={handleExtract}
          disabled={extracting}
          id="extract-btn"
        >
          {extracting ? (
            <><span className="spinner" /> Analyzing with AI...</>
          ) : (
            '⚡ Extract Brand Data with AI'
          )}
        </button>
      )}

      {data && (
        <div className="extracted-data">
          <div className="data-grid">
            {renderField('Brand Name', data.brand_name || data.name)}
            {renderField('Tagline', data.tagline || data.slogan)}
            {renderField('Typography', data.typography || data.fonts)}
            {renderField('Logo', data.logo)}
            {renderColors(data.colors || data.brand_colors)}
            {renderField('Target Audience', data.target_audience)}
            {renderField('Tone of Voice', data.tone_of_voice || data.tone)}
            {renderField('About', data.about || data.description || data.about_brand)}
          </div>

          <button
            className="btn btn-success btn-full"
            style={{ marginTop: '1.25rem' }}
            onClick={handleSave}
            disabled={saving}
            id="save-brand-btn"
          >
            {saving ? (
              <><span className="spinner" /> Saving...</>
            ) : (
              '✓ Save Brand to Platform'
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default ExtractedDataCard;
