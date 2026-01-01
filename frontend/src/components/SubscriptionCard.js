function SubscriptionCard({ subscription }) {
  return (
    <div style={{
      border: '1px solid #ccc',
      padding: '12px',
      margin: '12px',
      borderRadius: '8px'
    }}>
      <h3>{subscription.platform}</h3>

      <p><strong>Duration:</strong> {subscription.duration}</p>
      <p><strong>Price:</strong> ₹{subscription.price}</p>

      <p>
        <strong>Owner:</strong> {subscription.owner.name} <br />
        <small>{subscription.owner.email}</small>
      </p>

      <button>Buy</button>
      <button>Request</button>
    </div>
  );
}

export default SubscriptionCard;

