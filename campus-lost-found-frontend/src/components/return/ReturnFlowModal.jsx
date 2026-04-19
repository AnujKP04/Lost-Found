import { useState } from 'react';
import { checkUserEmail, initiateReturn, returnWithoutAccount } from '../../api/returnApi';
import Modal from '../common/Modal';
import Button from '../common/Button';
import ImageUpload from '../common/ImageUpload';
import './ReturnFlowModal.css';

export default function ReturnFlowModal({ isOpen, onClose, ticket, onComplete }) {
  const [step, setStep] = useState('email'); // email | scenarioA | scenarioB
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Scenario B fields
  const [receiverName, setReceiverName] = useState('');
  const [proofImage, setProofImage] = useState(null);
  const [imageError, setImageError] = useState('');

  const handleCheckEmail = async () => {
    if (!email.trim()) { setError('Please enter an email'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await checkUserEmail(email);
      if (res.data.exists) {
        setStep('scenarioA');
      } else {
        setStep('scenarioB');
      }
    } catch (err) {
      setError('Failed to check email. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioA = async () => {
    setLoading(true);
    setError('');
    try {
      await initiateReturn({ ticketId: ticket.id, ownerEmail: email });
      onComplete?.();
      handleClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to initiate return');
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioB = async () => {
    if (!receiverName.trim()) { setError('Receiver name is required'); return; }
    if (!proofImage) { setImageError('Proof photo is required'); return; }
    setLoading(true);
    setError('');
    try {
      await returnWithoutAccount(ticket.id, receiverName, proofImage);
      onComplete?.();
      handleClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to complete return');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setStep('email');
    setEmail('');
    setError('');
    setReceiverName('');
    setProofImage(null);
    setImageError('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Mark as Returned" size="md">
      <div className="return-flow">
        {step === 'email' && (
          <div className="return-step">
            <p className="step-desc">Enter the email of the person who received this item:</p>
            <div className="form-group">
              <label>Receiver's Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@gmail.com"
                onKeyDown={(e) => e.key === 'Enter' && handleCheckEmail()}
              />
            </div>
            {error && <p className="return-error">{error}</p>}
            <Button onClick={handleCheckEmail} loading={loading} fullWidth>
              Check & Continue
            </Button>
          </div>
        )}

        {step === 'scenarioA' && (
          <div className="return-step">
            <div className="scenario-info scenario-a">
              <span className="scenario-icon">✅</span>
              <div>
                <h4>Account Found</h4>
                <p>The owner <strong>{email}</strong> has an account. They will be notified to confirm receipt.</p>
              </div>
            </div>
            <div className="scenario-summary">
              <p><strong>Item:</strong> {ticket?.title}</p>
              <p><strong>Owner Email:</strong> {email}</p>
            </div>
            {error && <p className="return-error">{error}</p>}
            <div className="return-actions">
              <Button variant="secondary" onClick={() => setStep('email')}>Back</Button>
              <Button onClick={handleScenarioA} loading={loading}>Confirm Return</Button>
            </div>
          </div>
        )}

        {step === 'scenarioB' && (
          <div className="return-step">
            <div className="scenario-info scenario-b">
              <span className="scenario-icon">ℹ️</span>
              <div>
                <h4>No Account Found</h4>
                <p><strong>{email}</strong> does not have an account. Please provide the receiver's name and a proof photo.</p>
              </div>
            </div>
            <div className="form-group">
              <label>Receiver's Full Name *</label>
              <input
                type="text"
                value={receiverName}
                onChange={(e) => setReceiverName(e.target.value)}
                placeholder="Full name of the person who received the item"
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
            <div className="return-actions">
              <Button variant="secondary" onClick={() => setStep('email')}>Back</Button>
              <Button onClick={handleScenarioB} loading={loading} disabled={!proofImage}>
                Submit with Proof
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
