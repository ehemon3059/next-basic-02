// import UserAnalytics from "./@users/page";
// import RevenueMetrics from "./@revenue/page";
// import Notifications from "./@notifications/page";


import React from 'react';




export default function ComplexDashboardLayout({
  children,
  notifications,
  users,
  revenue,
  login

}: {
  children: React.ReactNode;
  notifications: React.ReactNode;
  users: React.ReactNode;
  revenue: React.ReactNode;
  login: React.ReactNode;
  
}) {


  const isLoggedIn = true;


  return isLoggedIn ?   (
    <div className='bg-gray-600 text-white p-4'>
    <div>{children}</div>
      <div style={{display: "flex"}}>
        <div style={{display: "flex", flexDirection: "column"}}>
          <div>{revenue}</div>
          <div>{users}</div>
        </div>
        <div style={{display: "flex",}}>{notifications}</div>
      </div>
    
    </div>
  ) :(
    login
  );
}