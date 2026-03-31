import React, { useState } from 'react';
import useBrand from '../hooks/useBrand';

const DashboardPage = () => {
  const [brandName, setBrandName] = useState('');
  const { brand, loading, error, fetchBrand } = useBrand();

  const handleSearch = (e) => {
    e.preventDefault();
    if (brandName.trim()) fetchBrand(brandName.trim());
  };

  const renderField = (label, value) => {
    if (!value) return null;
    return (
      <div className="data-field">
        <div className="data-field-label">{label}</div>
        <div className="data-field-value">{value}</div>
      </div>
    );
  };

  const renderColors = (colors) => {
    let colorArr = colors;
    // Parsing logic if the database stores it as stringified JSON or plain string
    if (typeof colors === 'string') {
      try { colorArr = JSON.parse(colors); } catch { colorArr = [colors]; }
    } else if (colors && typeof colors === 'object' && !Array.isArray(colors)) {
      colorArr = Object.values(colors).filter(c => typeof c === 'string');
    }
    
    if (!colorArr || !Array.isArray(colorArr) || colorArr.length === 0) return null;
    return (
      <div className="data-field">
        <div className="data-field-label">Brand Colors</div>
        <div className="color-swatches" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
          {colorArr.map((c, i) => (
            <span
              key={i}
              className="color-swatch"
              style={{ backgroundColor: c, padding: '4px 12px', borderRadius: '16px', fontSize: '13px', color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}
              title={c}
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    );
  };

  const brandData = brand?.data || brand;

  return (
    <div className="fade-in">
      <div className="glass-card">
        <h3 className="card-title">🔍 Brand Lookup</h3>
        <p className="card-description">Enter a brand name to view its stored details.</p>

        <form onSubmit={handleSearch} className="dashboard-search">
          <input
            className="form-input"
            type="text"
            placeholder="Enter Brand Name (e.g. Zepto)"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            id="brand-search-input"
          />
          <button
            className="btn btn-primary"
            type="submit"
            disabled={loading || !brandName.trim()}
            id="brand-search-btn"
          >
            {loading ? <span className="spinner" /> : 'Search'}
          </button>
        </form>

        {error && (
          <div className="status-message error" role="alert">
            <span className="status-icon">✕</span>
            <span>{error}</span>
          </div>
        )}

        {brandData && !loading && !error && (
          <div className="extracted-data fade-in">
            <div className="brand-detail-grid">
              {renderField('Brand Name', brandData.name)}
              {renderField('Logo', brandData.logo)}
              {renderField('Icon', brandData.icon)}
              {renderField('Avatar', brandData.avatar)}
              {renderField('Typography', brandData.typography)}
              {renderField('About', brandData.about_brand)}
              {renderColors(brandData.colors)}
              {renderField('Created', brandData.created_at
                ? new Date(brandData.created_at).toLocaleDateString('en-US', {
                  year: 'numeric', month: 'short', day: 'numeric',
                })
                : null
              )}
            </div>
          </div>
        )}

        {!brandData && !loading && !error && (
          <div className="empty-state">
            <span className="empty-state-icon">📋</span>
            <p className="empty-state-text">Search for a brand to view its details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
