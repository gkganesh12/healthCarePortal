import React, { useState, useEffect } from 'react';
import { resourcesAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newResource, setNewResource] = useState({
    title: '',
    description: '',
    link: ''
  });
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      const response = await resourcesAPI.getAll();
      setResources(response.data.resources || []);
    } catch (error) {
      console.error('Resources fetch error:', error);
      // Set default resources if API fails
      setResources([
        {
          id: 1,
          title: 'Mental Health Resources',
          description: 'Comprehensive guide to mental health support and counseling services',
          link: 'https://arxiv.org/pdf/2502.00451',
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          title: 'Nutrition Guidelines',
          description: 'Evidence-based nutrition recommendations for healthy living',
          link: 'https://www.who.int/en/news-room/fact-sheets/detail/healthy-diet',
          created_at: new Date().toISOString()
        },
        {
          id: 3,
          title: 'Exercise Programs',
          description: 'Structured fitness programs for different age groups and fitness levels',
          link: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11309647/',
          created_at: new Date().toISOString()
        },
        {
          id: 4,
          title: 'Preventive Care',
          description: 'Information about regular health screenings and preventive measures',
          link: 'https://bmcmedicine.biomedcentral.com/articles/10.1186/s12916-024-03588-5/metrics',
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    try {
      await resourcesAPI.create(newResource);
      setNewResource({ title: '', description: '', link: '' });
      setShowAddForm(false);
      fetchResources();
    } catch (error) {
      setError('Failed to add resource');
    }
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--gray-50)' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="loading" style={{ width: '60px', height: '60px', margin: '0 auto 1rem' }}></div>
          <p style={{ color: 'var(--text-light)' }}>Loading resources...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--gray-50)', padding: '2rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: 'var(--text-dark)' }}>
            <i className="fas fa-book-medical" style={{ marginRight: '1rem', color: 'var(--primary-color)' }}></i>
            Health Resources
          </h1>
          {isAuthenticated && (
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="btn btn-primary"
            >
              <i className="fas fa-plus"></i>
              Add Resource
            </button>
          )}
        </div>

        {error && (
          <div className="alert alert-error">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        {showAddForm && (
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header">
              <h2 className="card-title">
                <i className="fas fa-plus-circle"></i>
                Add New Resource
              </h2>
            </div>
            <form onSubmit={handleAddResource}>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-heading"></i>
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={newResource.title}
                  onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                  className="form-control"
                  placeholder="Enter resource title"
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-align-left"></i>
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  value={newResource.description}
                  onChange={(e) => setNewResource({ ...newResource, description: e.target.value })}
                  className="form-control"
                  placeholder="Enter resource description"
                  style={{ resize: 'vertical' }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  <i className="fas fa-link"></i>
                  Link (optional)
                </label>
                <input
                  type="url"
                  value={newResource.link}
                  onChange={(e) => setNewResource({ ...newResource, link: e.target.value })}
                  className="form-control"
                  placeholder="https://example.com"
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" className="btn btn-success">
                  <i className="fas fa-save"></i>
                  Add Resource
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="btn btn-secondary"
                >
                  <i className="fas fa-times"></i>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
          {resources.map((resource) => (
            <div key={resource.id} className="card">
              <div className="card-header">
                <h3 className="card-title">
                  <i className="fas fa-file-medical"></i>
                  {resource.title}
                </h3>
              </div>
              <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                {resource.description}
              </p>
              {resource.link && (
                <a
                  href={resource.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ marginBottom: '1rem', display: 'inline-flex' }}
                >
                  <i className="fas fa-external-link-alt"></i>
                  Learn More
                </a>
              )}
              <div style={{ fontSize: '0.875rem', color: 'var(--text-light)', borderTop: '1px solid var(--gray-200)', paddingTop: '1rem' }}>
                <i className="fas fa-calendar"></i>
                Added: {new Date(resource.created_at).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>

        {resources.length === 0 && !loading && (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <div style={{ 
              width: '80px', 
              height: '80px', 
              background: 'var(--gray-200)',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
              fontSize: '2rem',
              color: 'var(--text-light)'
            }}>
              <i className="fas fa-book-open"></i>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--text-dark)' }}>
              No resources available
            </h3>
            <p style={{ color: 'var(--text-light)', fontSize: '1.125rem' }}>
              Check back later for health resources and information.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Resources;
