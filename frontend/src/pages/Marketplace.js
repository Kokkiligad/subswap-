import React, { useEffect, useState } from 'react';
import axios from '../api/api';
import SubscriptionCard from '../components/SubscriptionCard';

function Marketplace() {
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    axios.get('/subscriptions')
      .then(res => setSubscriptions(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1>Marketplace</h1>
      <div className="subscriptions">
        {subscriptions.map(sub => (
          <SubscriptionCard key={sub.id} subscription={sub} />
        ))}
      </div>
    </div>
  );
}

export default Marketplace;
