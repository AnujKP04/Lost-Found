import { confirmReturn, rejectReturn } from '../../api/returnApi';
import Button from '../common/Button';
import { useState } from 'react';

export default function ScenarioA({ returnId, ticketTitle, finderName, onComplete }) {
  const [loading, setLoading] = useState(false);
  const [action, setAction] = useState(null);

  const handleConfirm = async () => {
    setLoading(true);
    setAction('confirm');
    try {
      await confirmReturn(returnId);
      onComplete?.('confirmed');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    setLoading(true);
    setAction('reject');
    try {
      await rejectReturn(returnId);
      onComplete?.('rejected');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="scenario-a-confirm">
      <div className="scenario-info scenario-a" style={{ marginBottom: 16 }}>
        <span className="scenario-icon">📦</span>
        <div>
          <h4>Return Claim</h4>
          <p><strong>{finderName}</strong> says they have returned your item: <strong>"{ticketTitle}"</strong>. Did you receive it?</p>
        </div>
      </div>
      <div className="return-actions">
        <Button variant="danger" onClick={handleReject} loading={loading && action === 'reject'} disabled={loading}>
          ❌ Reject
        </Button>
        <Button variant="success" onClick={handleConfirm} loading={loading && action === 'confirm'} disabled={loading}>
          ✅ Confirm Received
        </Button>
      </div>
    </div>
  );
}
