import React from 'react';

const Dashboard = () => {
  // const handleVerifyClick = () => {
  //   // You can replace this alert with any verification logic
  //   alert('Verification process initiated!');
  // };

  return (
    // The className "center-page-container" handles all the centering
    <div className="center-page-container">
      <button 
        className="verify-button"
        id="verifyBtn"
      >
        Connect Account
      </button>
      <div id="status">Press "Verify Account" to start.</div>
    </div>
  );
};

export default Dashboard;