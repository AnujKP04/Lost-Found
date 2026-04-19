import { useState } from 'react';
import { returnWithoutAccount } from '../../api/returnApi';
import Button from '../common/Button';
import ImageUpload from '../common/ImageUpload';

export default function ScenarioB({ ticketId, onComplete }) {
  const [receiverName, setReceiverName] = useState('');
  const [proofImage, setProofImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState('');

  const handleSubmit = async () => {
    if (!receiverName.trim()) { setError('Receiver name is required'); return; }
    if (!proofImage) { setImageError('Proof photo is required'); return; }
    setLoading(true);
    setError('');
    try {
      await returnWithoutAccount(ticketId, receiverName, proofImage);
      onComplete?.();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="return-step">
      <div className="form-group">
        <label>Receiver's Full Name *</label>
        <input
          type="text"
          value={receiverName}
          onChange={(e) => setReceiverName(e.target.value)}
          placeholder="Full name"
        />
      </div>
      <div className="form-group">
        <label>Proof Photo *</label>
        <ImageUpload
          onImageSelect={(file) => { setProofImage(file); setImageError(''); }}
          required
          error={imageError}
        />
      </div>
      {error && <p className="return-error">{error}</p>}
      <Button onClick={handleSubmit} loading={loading} disabled={!proofImage} fullWidth>
        Submit with Proof
      </Button>
    </div>
  );
}
