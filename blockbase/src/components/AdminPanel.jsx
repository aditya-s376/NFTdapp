import { useState } from 'react';

export default function AdminPanel({ contract }) {
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('');

  async function withdrawETH() {
    try {
      setStatus('Confirming…');
      setStatusType('');
      const tx = await contract.withdraw();
      await tx.wait(1);
      setStatus('✓ Withdrawn.');
      setStatusType('ok');
    } catch (err) {
      setStatus(err.reason || 'Withdrawal failed.');
      setStatusType('err');
    }
  }

  return (
    <div className="admin-banner">
      <div className="admin-badge">
        <div className="admin-dot" />
        <span className="admin-label">Contract owner</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {status && (
          <p className={`status ${statusType}`} style={{ margin: 0 }}>
            {status}
          </p>
        )}
        <button className="btn btn-danger" onClick={withdrawETH}>
          Withdraw balance
        </button>
      </div>
    </div>
  );
}
